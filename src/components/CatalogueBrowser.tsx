"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Filter, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import type { Category, Product } from "@/types/furnico";
import { ProductCard } from "./ProductCard";

interface CatalogueBrowserProps {
  products: Product[];
  categories: Category[];
  lockedCategory?: Category;
  initialQuery?: string;
  initialCollection?: string;
  whatsappNumber: string;
}

const PAGE_SIZE = 12;

export function CatalogueBrowser({
  products,
  categories,
  lockedCategory,
  initialQuery = "",
  initialCollection = "",
  whatsappNumber,
}: CatalogueBrowserProps) {
  const [search, setSearch] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(lockedCategory?.slug || "all");
  const [selectedCollection, setSelectedCollection] = useState(initialCollection || "all");
  const [selectedAvailability, setSelectedAvailability] = useState("all");
  const [selectedMaterial, setSelectedMaterial] = useState("all");
  const [selectedColor, setSelectedColor] = useState("all");
  const [maxPrice, setMaxPrice] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"popularity" | "latest" | "price_asc" | "price_desc">(
    "popularity"
  );
  const [specFilters, setSpecFilters] = useState<Record<string, string>>({});
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeCategoryObj = useMemo(() => {
    if (lockedCategory) return lockedCategory;
    return categories.find((c) => c.slug === selectedCategory);
  }, [lockedCategory, categories, selectedCategory]);

  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, c.name])),
    [categories]
  );

  const baseProducts = useMemo(() => {
    if (lockedCategory) {
      return products.filter((p) => p.categorySlug === lockedCategory.slug);
    }
    if (selectedCategory !== "all") {
      return products.filter((p) => p.categorySlug === selectedCategory);
    }
    return products;
  }, [products, lockedCategory, selectedCategory]);

  const availableMaterials = useMemo(() => {
    const set = new Set<string>();
    baseProducts.forEach((p) => {
      if (p.material) set.add(p.material);
    });
    return Array.from(set);
  }, [baseProducts]);

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    baseProducts.forEach((p) => {
      p.colors.forEach((c) => set.add(c.name));
    });
    return Array.from(set);
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = baseProducts.filter((p) => {
      if (q) {
        const hit =
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q);
        if (!hit) return false;
      }

      if (
        selectedCollection !== "all" &&
        !p.collectionTags.includes(selectedCollection as Product["collectionTags"][number])
      ) {
        return false;
      }

      if (selectedAvailability !== "all" && p.availability !== selectedAvailability) {
        return false;
      }

      if (selectedMaterial !== "all" && p.material !== selectedMaterial) {
        return false;
      }

      if (
        selectedColor !== "all" &&
        !p.colors.some((c) => c.name === selectedColor)
      ) {
        return false;
      }

      if (maxPrice !== "all") {
        if (maxPrice === "por") {
          if (!p.priceOnRequest) return false;
        } else {
          const cap = Number(maxPrice);
          if (p.priceOnRequest || p.price === null || p.price > cap) return false;
        }
      }

      for (const [key, val] of Object.entries(specFilters)) {
        if (val && val !== "all") {
          if (p.specs[key] !== val) return false;
        }
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "popularity") {
      sorted.sort((a, b) => b.popularity - a.popularity);
    } else if (sortBy === "latest") {
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } else if (sortBy === "price_asc") {
      sorted.sort((a, b) => (a.price ?? 9999999) - (b.price ?? 9999999));
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    return sorted;
  }, [
    baseProducts,
    search,
    selectedCollection,
    selectedAvailability,
    selectedMaterial,
    selectedColor,
    maxPrice,
    specFilters,
    sortBy,
  ]);

  const clearAll = () => {
    setSearch("");
    if (!lockedCategory) setSelectedCategory("all");
    setSelectedCollection("all");
    setSelectedAvailability("all");
    setSelectedMaterial("all");
    setSelectedColor("all");
    setMaxPrice("all");
    setSpecFilters({});
    setVisibleCount(PAGE_SIZE);
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    (!lockedCategory && selectedCategory !== "all") ||
    selectedCollection !== "all" ||
    selectedAvailability !== "all" ||
    selectedMaterial !== "all" ||
    selectedColor !== "all" ||
    maxPrice !== "all" ||
    Object.values(specFilters).some((v) => v && v !== "all");

  const filterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E5E0D8]">
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#242424]">
          <SlidersHorizontal className="w-4 h-4 text-[#E87524]" />
          Filters
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#E87524] hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear all
          </button>
        )}
      </div>

      {/* Category Filter (only on /shop) */}
      {!lockedCategory && (
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setSpecFilters({});
              setVisibleCount(PAGE_SIZE);
            }}
            className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2.5 text-sm text-[#242424] outline-none focus:border-[#E87524]"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Category-specific filters */}
      {activeCategoryObj && activeCategoryObj.filterSchema.length > 0 && (
        <div className="space-y-4 pt-2 border-t border-[#F0ECE4]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A68B70]">
            {activeCategoryObj.name} Specifications
          </p>
          {activeCategoryObj.filterSchema.map((schema) => (
            <div key={schema.key} className="space-y-1.5">
              <label className="text-xs font-medium text-[#242424]">{schema.label}</label>
              <select
                value={specFilters[schema.key] || "all"}
                onChange={(e) =>
                  setSpecFilters((prev) => ({ ...prev, [schema.key]: e.target.value }))
                }
                className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2 text-sm text-[#242424] outline-none focus:border-[#E87524]"
              >
                <option value="all">All {schema.label}</option>
                {schema.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {/* Collection */}
      <div className="space-y-2 pt-2 border-t border-[#F0ECE4]">
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
          Collection
        </label>
        <select
          value={selectedCollection}
          onChange={(e) => setSelectedCollection(e.target.value)}
          className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2 text-sm text-[#242424] outline-none focus:border-[#E87524]"
        >
          <option value="all">All Collections</option>
          <option value="New Arrivals">New Arrivals</option>
          <option value="Bestsellers">Bestsellers</option>
          <option value="Premium Living">Premium Living</option>
          <option value="Everyday Comfort">Everyday Comfort</option>
        </select>
      </div>

      {/* Price */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
          Price Range
        </label>
        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2 text-sm text-[#242424] outline-none focus:border-[#E87524]"
        >
          <option value="all">Any Price</option>
          <option value="20000">Under ₹20,000</option>
          <option value="35000">Under ₹35,000</option>
          <option value="50000">Under ₹50,000</option>
          <option value="75000">Under ₹75,000</option>
          <option value="por">Price on Request Only</option>
        </select>
      </div>

      {/* Material */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
          Material
        </label>
        <select
          value={selectedMaterial}
          onChange={(e) => setSelectedMaterial(e.target.value)}
          className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2 text-sm text-[#242424] outline-none focus:border-[#E87524]"
        >
          <option value="all">All Materials</option>
          {availableMaterials.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Colour */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
          Colour / Finish Tone
        </label>
        <select
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2 text-sm text-[#242424] outline-none focus:border-[#E87524]"
        >
          <option value="all">All Colours</option>
          {availableColors.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Availability */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
          Availability
        </label>
        <select
          value={selectedAvailability}
          onChange={(e) => setSelectedAvailability(e.target.value)}
          className="w-full rounded-md border border-[#DED7CC] bg-white px-3 py-2 text-sm text-[#242424] outline-none focus:border-[#E87524]"
        >
          <option value="all">All Availability</option>
          <option value="In Stock">In Stock</option>
          <option value="Showroom Display">Showroom Display</option>
          <option value="Made to Order">Made to Order</option>
          <option value="Limited Stock">Limited Stock</option>
        </select>
      </div>
    </div>
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:col-span-3 bg-[#F7F5F0] rounded-xl border border-[#E5E0D8] p-6 sticky top-24">
        {filterPanel}
      </aside>

      {/* Main Content */}
      <div className="lg:col-span-9 space-y-6">
        {/* Top Search & Sort Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-[#F7F5F0] p-4 rounded-xl border border-[#E5E0D8]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by product name, SKU, or material..."
              className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#DED7CC] bg-white text-sm text-[#242424] outline-none focus:border-[#E87524]"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md border border-[#DED7CC] bg-white text-xs font-semibold text-[#242424]"
            >
              <Filter className="w-4 h-4 text-[#E87524]" />
              Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "popularity" | "latest" | "price_asc" | "price_desc")
              }
              aria-label="Sort products"
              className="rounded-md border border-[#DED7CC] bg-white px-3 py-2.5 text-xs sm:text-sm font-medium text-[#242424] outline-none focus:border-[#E87524]"
            >
              <option value="popularity">Sort: Popularity</option>
              <option value="latest">Sort: Latest</option>
              <option value="price_asc">Sort: Price Low to High</option>
              <option value="price_desc">Sort: Price High to Low</option>
            </select>
          </div>
        </div>

        {/* Results Meta */}
        <div className="flex items-center justify-between text-xs text-[#777777]">
          <span>
            Showing <strong className="text-[#242424]">{visibleProducts.length}</strong> of{" "}
            <strong className="text-[#242424]">{filteredProducts.length}</strong> furniture pieces
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="text-[#E87524] font-semibold hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Grid */}
        {visibleProducts.length === 0 ? (
          <div className="rounded-xl border border-[#E5E0D8] bg-[#F7F5F0] p-12 text-center space-y-4">
            <h3 className="font-serif text-2xl text-[#242424]">
              No matching pieces found
            </h3>
            <p className="text-sm text-[#555555] max-w-md mx-auto">
              Try adjusting your filters or explore custom-made furniture crafted to your exact
              dimensions.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={clearAll}
                className="bg-[#242424] text-white text-xs font-semibold px-5 py-3 rounded-md"
              >
                Clear All Filters
              </button>
              <Link
                href="/custom-furniture"
                className="bg-[#E87524] text-white text-xs font-semibold px-5 py-3 rounded-md"
              >
                Request Custom Build
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={categoryMap[product.categorySlug]}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        )}

        {/* Load More */}
        {visibleCount < filteredProducts.length && (
          <div className="pt-6 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="bg-white border border-[#242424] hover:bg-[#242424] hover:text-white text-[#242424] text-xs font-semibold px-8 py-3.5 rounded-md transition-colors"
            >
              Load More Pieces ({filteredProducts.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-[#242424]/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-80 max-w-[88vw] bg-[#F7F5F0] h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 text-[#242424]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanel}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full bg-[#E87524] text-white font-semibold py-3 rounded-md text-sm"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
