"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Archive,
  Check,
  Download,
  ExternalLink,
  FileText,
  FolderTree,
  Globe,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Package,
  Plus,
  QrCode,
  Sparkles,
  Star,
  Trash2,
  UploadCloud,
} from "lucide-react";
import type {
  Category,
  CollectionTag,
  CustomRequest,
  CustomRequestStatus,
  Enquiry,
  EnquiryStatus,
  Product,
  ProductAvailability,
  ProductStatus,
  SiteContent,
} from "@/types/furnico";
import { buildWhatsAppHref, formatINR } from "@/lib/whatsapp";

type AdminTab =
  | "overview"
  | "products"
  | "categories"
  | "enquiries"
  | "custom"
  | "content"
  | "seo";

interface AdminDashboardClientProps {
  initialProducts: Product[];
  initialCategories: Category[];
  initialEnquiries: Enquiry[];
  initialCustomRequests: CustomRequest[];
  initialSiteContent: SiteContent;
}

const EMPTY_PRODUCT: Partial<Product> = {
  name: "",
  sku: "",
  categorySlug: "sofas",
  collectionTags: ["New Arrivals"],
  price: 25000,
  priceOnRequest: false,
  shortDescription: "",
  description: "",
  dimensions: "180 × 85 × 80 cm",
  lengthCm: 180,
  widthCm: 85,
  heightCm: 80,
  material: "Solid Teakwood",
  finish: "Natural Matte",
  colors: [{ name: "Natural Teak", hex: "#A68B70" }],
  variants: [],
  specs: {},
  images: ["/images/hero-living-room.jpg"],
  availability: "In Stock",
  warrantyInfo: "",
  deliveryInfo: "",
  featured: false,
  status: "published",
  popularity: 60,
  style: "Modern",
  room: "Living Room",
};

export function AdminDashboardClient({
  initialProducts,
  initialCategories,
  initialEnquiries,
  initialCustomRequests,
  initialSiteContent,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [customRequests, setCustomRequests] = useState<CustomRequest[]>(initialCustomRequests);
  const [siteContent, setSiteContent] = useState<SiteContent>(initialSiteContent);
  const [toast, setToast] = useState<string>("");

  // Product editor modal/drawer state
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [savingProduct, setSavingProduct] = useState(false);

  // Category editor state
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);

  // Enquiry filter
  const [enquiryFilter, setEnquiryFilter] = useState<string>("all");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  // KPI calculations
  const activeProducts = useMemo(
    () => products.filter((p) => p.status === "published"),
    [products]
  );
  const newEnquiriesCount = useMemo(
    () => enquiries.filter((e) => e.status === "new").length,
    [enquiries]
  );
  const pendingEnquiriesCount = useMemo(
    () => enquiries.filter((e) => e.status === "new" || e.status === "in_progress").length,
    [enquiries]
  );
  const popularProducts = useMemo(
    () => [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 5),
    [products]
  );

  // Product handlers
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setSavingProduct(true);
    try {
      const isEdit = Boolean(editingProduct.id);
      const url = isEdit ? `/api/products/${editingProduct.id}` : "/api/products";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProduct),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      if (isEdit) {
        setProducts((prev) =>
          prev.map((p) => (p.id === data.product.id ? data.product : p))
        );
      } else {
        setProducts((prev) => [data.product, ...prev]);
      }
      setEditingProduct(null);
      notify("Product saved successfully.");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Error saving product");
    } finally {
      setSavingProduct(false);
    }
  };

  const handleProductImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !editingProduct) return;
    const uploadedUrls: string[] = [];
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("scope", "product");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) uploadedUrls.push(data.url);
    }
    if (uploadedUrls.length > 0) {
      setEditingProduct((prev) =>
        prev ? { ...prev, images: [...(prev.images || []), ...uploadedUrls] } : prev
      );
      notify(`${uploadedUrls.length} image(s) uploaded.`);
    }
  };

  const handleArchiveProduct = async (id: string, hard = false) => {
    await fetch(`/api/products/${id}${hard ? "?hard=1" : ""}`, { method: "DELETE" });
    if (hard) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      notify("Product deleted.");
    } else {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status: "archived" } : p))
      );
      notify("Product archived.");
    }
  };

  // Category handlers
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingCategory),
    });
    const data = await res.json();
    if (res.ok) {
      setCategories((prev) => {
        const exists = prev.some((c) => c.id === data.category.id);
        return exists
          ? prev.map((c) => (c.id === data.category.id ? data.category : c))
          : [...prev, data.category];
      });
      setEditingCategory(null);
      notify("Category saved.");
    }
  };

  // Enquiry handlers
  const handleUpdateEnquiry = async (
    id: string,
    updates: { status?: EnquiryStatus; internalNotes?: string }
  ) => {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    const data = await res.json();
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? data.enquiry : e)));
      notify("Enquiry updated.");
    }
  };

  // Custom Request handlers
  const handleUpdateCustom = async (
    id: string,
    updates: { status?: CustomRequestStatus; internalNotes?: string }
  ) => {
    const res = await fetch(`/api/custom-requests/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    const data = await res.json();
    if (res.ok) {
      setCustomRequests((prev) => prev.map((r) => (r.id === id ? data.request : r)));
      notify("Custom project updated.");
    }
  };

  // Site Content handler
  const saveContentKey = async <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => {
    const res = await fetch("/api/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
    const data = await res.json();
    if (res.ok) {
      setSiteContent(data.content);
      notify(`Saved ${String(key)} settings.`);
    }
  };

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "categories", label: "Categories", icon: FolderTree },
    { id: "enquiries", label: "Enquiries", icon: Inbox },
    { id: "custom", label: "Custom Builds", icon: Sparkles },
    { id: "content", label: "CMS & Showroom", icon: FileText },
    { id: "seo", label: "SEO Manager", icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#242424] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#242424] text-white shrink-0 flex flex-col justify-between">
        <div>
          <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
            <div>
              <p className="font-serif text-xl tracking-[0.08em] font-semibold">FURNICO</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#A68B70]">Admin Panel</p>
            </div>
            <Link
              href="/"
              className="text-xs text-[#CFCAC2] hover:text-[#E87524] inline-flex items-center gap-1"
            >
              Site <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  tab === item.id
                    ? "bg-[#E87524] text-white"
                    : "text-[#CFCAC2] hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-white/10">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-[#CFCAC2] hover:bg-white/10 hover:text-white"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 p-4 sm:p-8 overflow-y-auto space-y-6">
        {/* Top bar on mobile logout */}
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#242424] capitalize">
            {navItems.find((n) => n.id === tab)?.label}
          </h1>
          <button
            type="button"
            onClick={handleLogout}
            className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-[#555555] border border-[#DED7CC] bg-white px-3 py-1.5 rounded-md"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>

        {toast && (
          <div className="fixed bottom-5 right-5 z-50 bg-[#242424] text-white text-xs font-semibold px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 border border-[#E87524]">
            <Check className="w-4 h-4 text-[#E87524]" />
            {toast}
          </div>
        )}

        {/* TAB: OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Products", value: products.length },
                { label: "Active (Published)", value: activeProducts.length },
                { label: "New Enquiries", value: newEnquiriesCount },
                { label: "Pending Enquiries", value: pendingEnquiriesCount },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="bg-white rounded-xl p-5 border border-[#E5E0D8] shadow-2xs"
                >
                  <p className="text-xs text-[#777777]">{kpi.label}</p>
                  <p className="font-serif text-3xl font-semibold text-[#242424] mt-1">
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-[#E5E0D8] space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-medium">Recent Enquiries</h2>
                  <button
                    type="button"
                    onClick={() => setTab("enquiries")}
                    className="text-xs font-semibold text-[#E87524] hover:underline"
                  >
                    Manage All
                  </button>
                </div>
                {enquiries.length === 0 ? (
                  <p className="text-xs text-[#777777]">No enquiries submitted yet.</p>
                ) : (
                  <div className="divide-y divide-[#F0ECE4]">
                    {enquiries.slice(0, 5).map((enq) => (
                      <div key={enq.id} className="py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{enq.customerName}</p>
                          <p className="text-xs text-[#777777] truncate">
                            {enq.productName || enq.type} · {enq.phone}
                          </p>
                        </div>
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F7F5F0] border border-[#E5E0D8] capitalize">
                          {enq.status.replace("_", " ")}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl p-6 border border-[#E5E0D8] space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-medium">Popular Products</h2>
                  <button
                    type="button"
                    onClick={() => setTab("products")}
                    className="text-xs font-semibold text-[#E87524] hover:underline"
                  >
                    Edit Catalogue
                  </button>
                </div>
                <div className="divide-y divide-[#F0ECE4]">
                  {popularProducts.map((p) => (
                    <div key={p.id} className="py-3 flex items-center gap-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-11 h-11 rounded object-cover border border-[#E5E0D8]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium truncate">{p.name}</p>
                        <p className="text-xs text-[#777777]">
                          {p.sku} · {formatINR(p.price, p.priceOnRequest)}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#A68B70]">
                        Score {p.popularity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: PRODUCTS */}
        {tab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#555555]">
                Manage {products.length} catalogue items, images, variants, pricing, and QR codes.
              </p>
              <button
                type="button"
                onClick={() => setEditingProduct({ ...EMPTY_PRODUCT })}
                className="inline-flex items-center gap-2 bg-[#E87524] hover:bg-[#D46517] text-white text-xs font-semibold px-4 py-2.5 rounded-md"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </button>
            </div>

            <div className="bg-white rounded-xl border border-[#E5E0D8] overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#F7F5F0] border-b border-[#E5E0D8] text-xs uppercase tracking-wider text-[#777777]">
                  <tr>
                    <th className="p-3.5">Product</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Price</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Featured</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE4]">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-[#F7F5F0]/40">
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-11 h-11 rounded object-cover border border-[#E5E0D8]"
                          />
                          <div>
                            <p className="font-medium text-[#242424]">{p.name}</p>
                            <p className="text-xs font-mono text-[#777777]">{p.sku}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 text-xs text-[#555555]">{p.categorySlug}</td>
                      <td className="p-3.5 text-xs font-semibold">
                        {formatINR(p.price, p.priceOnRequest)}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`text-[11px] px-2.5 py-0.5 rounded-full border capitalize ${
                            p.status === "published"
                              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                              : p.status === "draft"
                              ? "bg-amber-50 border-amber-200 text-amber-700"
                              : "bg-gray-100 border-gray-200 text-gray-600"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <button
                          type="button"
                          onClick={async () => {
                            const res = await fetch(`/api/products/${p.id}`, {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ featured: !p.featured }),
                            });
                            const data = await res.json();
                            if (res.ok) {
                              setProducts((prev) =>
                                prev.map((x) => (x.id === p.id ? data.product : x))
                              );
                            }
                          }}
                          className={`p-1.5 rounded ${
                            p.featured ? "text-[#E87524]" : "text-[#CCC6BC]"
                          }`}
                          title="Toggle featured on homepage"
                        >
                          <Star className={`w-4 h-4 ${p.featured ? "fill-current" : ""}`} />
                        </button>
                      </td>
                      <td className="p-3.5 text-right space-x-2 whitespace-nowrap">
                        <Link
                          href={`/qr/${p.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-xs text-[#555555] hover:text-[#E87524] border border-[#DED7CC] px-2.5 py-1 rounded"
                          title="Printable Showroom QR Label"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          QR
                        </Link>
                        <button
                          type="button"
                          onClick={() => setEditingProduct(p)}
                          className="text-xs font-semibold text-[#242424] hover:text-[#E87524] border border-[#DED7CC] px-2.5 py-1 rounded"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleArchiveProduct(p.id, false)}
                          className="text-xs text-[#777777] hover:text-amber-700 p-1"
                          title="Archive product"
                        >
                          <Archive className="w-4 h-4 inline" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleArchiveProduct(p.id, true)}
                          className="text-xs text-[#777777] hover:text-red-600 p-1"
                          title="Delete permanently"
                        >
                          <Trash2 className="w-4 h-4 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB: CATEGORIES */}
        {tab === "categories" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <p className="text-sm text-[#555555]">
                Edit category banners, descriptions, ordering, and SEO tags.
              </p>
              <button
                type="button"
                onClick={() =>
                  setEditingCategory({
                    slug: "",
                    name: "",
                    tagline: "",
                    description: "",
                    image: "/images/hero-living-room.jpg",
                    displayOrder: categories.length + 1,
                    faqs: [],
                    relatedSlugs: [],
                    filterSchema: [],
                  })
                }
                className="inline-flex items-center gap-2 bg-[#E87524] text-white text-xs font-semibold px-4 py-2.5 rounded-md"
              >
                <Plus className="w-4 h-4" />
                New Category
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-white rounded-xl border border-[#E5E0D8] overflow-hidden flex flex-col"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-36 object-cover border-b border-[#E5E0D8]"
                  />
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#777777]">
                        <span>Order #{cat.displayOrder}</span>
                        <span>/{cat.slug}</span>
                      </div>
                      <h3 className="font-serif text-lg font-medium mt-1">{cat.name}</h3>
                      <p className="text-xs text-[#555555] line-clamp-2 mt-1">{cat.tagline}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingCategory(cat)}
                      className="w-full border border-[#DED7CC] hover:border-[#E87524] text-xs font-semibold py-2 rounded-md"
                    >
                      Edit Category
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: ENQUIRIES */}
        {tab === "enquiries" && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {["all", "new", "in_progress", "contacted", "resolved", "archived"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setEnquiryFilter(st)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border capitalize ${
                    enquiryFilter === st
                      ? "bg-[#242424] text-white border-[#242424]"
                      : "bg-white text-[#555555] border-[#DED7CC]"
                  }`}
                >
                  {st.replace("_", " ")}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {enquiries
                .filter((e) => enquiryFilter === "all" || e.status === enquiryFilter)
                .map((enq) => (
                  <div
                    key={enq.id}
                    className="bg-white rounded-xl p-5 border border-[#E5E0D8] space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#E87524] font-semibold">
                          {enq.type}
                        </span>
                        <h3 className="font-serif text-lg font-medium">{enq.customerName}</h3>
                        <p className="text-xs text-[#555555]">
                          Phone: <strong>{enq.phone}</strong>
                          {enq.email ? ` · ${enq.email}` : ""}
                          {enq.productName ? ` · Product: ${enq.productName} (${enq.productSku})` : ""}
                        </p>
                      </div>
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          handleUpdateEnquiry(enq.id, {
                            status: e.target.value as EnquiryStatus,
                          })
                        }
                        className="rounded-md border border-[#DED7CC] px-3 py-1.5 text-xs font-semibold"
                      >
                        <option value="new">New</option>
                        <option value="in_progress">In Progress</option>
                        <option value="contacted">Contacted</option>
                        <option value="resolved">Resolved</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                    <p className="text-sm text-[#242424] bg-[#F7F5F0] p-3 rounded-lg">
                      {enq.message}
                    </p>
                    <div className="flex flex-wrap gap-2 items-center">
                      <input
                        type="text"
                        defaultValue={enq.internalNotes}
                        placeholder="Add internal showroom note & press Enter..."
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleUpdateEnquiry(enq.id, {
                              internalNotes: (e.target as HTMLInputElement).value,
                            });
                          }
                        }}
                        className="flex-1 rounded-md border border-[#DED7CC] px-3 py-1.5 text-xs outline-none focus:border-[#E87524]"
                      />
                      <a
                        href={buildWhatsAppHref(
                          enq.phone,
                          `Hello ${enq.customerName}, thank you for contacting Furnico Midnapore.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#E87524] text-white text-xs font-semibold px-3 py-1.5 rounded-md"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Reply WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB: CUSTOM FURNITURE */}
        {tab === "custom" && (
          <div className="space-y-4">
            {customRequests.length === 0 ? (
              <div className="bg-white rounded-xl p-10 text-center border border-[#E5E0D8] text-sm text-[#777777]">
                No custom furniture requests yet.
              </div>
            ) : (
              customRequests.map((req) => (
                <div
                  key={req.id}
                  className="bg-white rounded-xl p-6 border border-[#E5E0D8] space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-mono text-[#E87524]">{req.id}</span>
                      <h3 className="font-serif text-xl font-medium">
                        {req.fullName} — {req.furnitureType}
                      </h3>
                      <p className="text-xs text-[#555555]">
                        Phone: <strong>{req.phone}</strong> · Room: {req.roomType} · Budget:{" "}
                        {req.budgetRange}
                      </p>
                    </div>
                    <select
                      value={req.status}
                      onChange={(e) =>
                        handleUpdateCustom(req.id, {
                          status: e.target.value as CustomRequestStatus,
                        })
                      }
                      className="rounded-md border border-[#DED7CC] px-3 py-1.5 text-xs font-semibold"
                    >
                      <option value="new">New</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="quoted">Quoted</option>
                      <option value="in_production">In Production</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-[#F7F5F0] p-4 rounded-lg">
                    <div>
                      <span className="text-[#777777] block">Dimensions</span>
                      <strong>{req.dimensions}</strong>
                    </div>
                    <div>
                      <span className="text-[#777777] block">Material</span>
                      <strong>{req.preferredMaterial}</strong>
                    </div>
                    <div>
                      <span className="text-[#777777] block">Finish</span>
                      <strong>{req.preferredFinish}</strong>
                    </div>
                  </div>

                  {req.requirements && (
                    <p className="text-sm text-[#242424]">{req.requirements}</p>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    {req.referenceImage && (
                      <a
                        href={req.referenceImage}
                        download
                        className="inline-flex items-center gap-1.5 border border-[#DED7CC] hover:border-[#E87524] text-xs font-semibold px-3 py-2 rounded-md"
                      >
                        <Download className="w-3.5 h-3.5 text-[#E87524]" />
                        Download Reference Image
                      </a>
                    )}
                    <a
                      href={buildWhatsAppHref(
                        req.phone,
                        `Hello ${req.fullName}, regarding your Furnico custom ${req.furnitureType} request (${req.id}):`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#E87524] text-white text-xs font-semibold px-3.5 py-2 rounded-md"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Contact on WhatsApp
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB: CMS & SHOWROOM */}
        {tab === "content" && (
          <div className="space-y-8">
            {/* Showroom & Contact Settings */}
            <div className="bg-white rounded-xl p-6 border border-[#E5E0D8] space-y-5">
              <h2 className="font-serif text-xl font-medium">
                Showroom Address, Hours & Contact Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Showroom Phone Number
                  </label>
                  <input
                    type="text"
                    value={siteContent.contact.phone}
                    onChange={(e) =>
                      setSiteContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, phone: e.target.value },
                      }))
                    }
                    placeholder="+91 ..."
                    className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    WhatsApp Number (with country code)
                  </label>
                  <input
                    type="text"
                    value={siteContent.contact.whatsappNumber}
                    onChange={(e) =>
                      setSiteContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, whatsappNumber: e.target.value },
                      }))
                    }
                    placeholder="9198XXXXXXXX"
                    className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    value={siteContent.contact.email}
                    onChange={(e) =>
                      setSiteContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, email: e.target.value },
                      }))
                    }
                    placeholder="hello@furnico.in"
                    className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Showroom Address</label>
                  <input
                    type="text"
                    value={siteContent.showroom.address}
                    onChange={(e) =>
                      setSiteContent((prev) => ({
                        ...prev,
                        showroom: { ...prev.showroom, address: e.target.value },
                      }))
                    }
                    className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Facebook Page URL</label>
                  <input
                    type="text"
                    value={siteContent.contact.facebookUrl}
                    onChange={(e) =>
                      setSiteContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, facebookUrl: e.target.value },
                      }))
                    }
                    className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    await saveContentKey("contact", siteContent.contact);
                    await saveContentKey("showroom", siteContent.showroom);
                  }}
                  className="bg-[#E87524] text-white text-xs font-semibold px-5 py-2.5 rounded-md"
                >
                  Save Contact & Showroom Info
                </button>
              </div>
            </div>

            {/* Hero Content */}
            <div className="bg-white rounded-xl p-6 border border-[#E5E0D8] space-y-4">
              <h2 className="font-serif text-xl font-medium">Homepage Hero</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Badge</label>
                  <input
                    type="text"
                    value={siteContent.hero.badge}
                    onChange={(e) =>
                      setSiteContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, badge: e.target.value },
                      }))
                    }
                    className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Hero Image URL</label>
                  <input
                    type="text"
                    value={siteContent.hero.image}
                    onChange={(e) =>
                      setSiteContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, image: e.target.value },
                      }))
                    }
                    className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Headline</label>
                <input
                  type="text"
                  value={siteContent.hero.headline}
                  onChange={(e) =>
                    setSiteContent((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, headline: e.target.value },
                    }))
                  }
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Supporting Text</label>
                <textarea
                  rows={2}
                  value={siteContent.hero.supportingText}
                  onChange={(e) =>
                    setSiteContent((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, supportingText: e.target.value },
                    }))
                  }
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => saveContentKey("hero", siteContent.hero)}
                className="bg-[#242424] text-white text-xs font-semibold px-5 py-2.5 rounded-md"
              >
                Save Hero Section
              </button>
            </div>

            {/* FAQs Editor */}
            <div className="bg-white rounded-xl p-6 border border-[#E5E0D8] space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-medium">FAQs Manager</h2>
                <button
                  type="button"
                  onClick={() =>
                    setSiteContent((prev) => ({
                      ...prev,
                      faqs: [
                        ...prev.faqs,
                        {
                          id: `faq-${Date.now()}`,
                          category: "Product enquiries",
                          question: "New Question",
                          answer: "Enter answer here...",
                        },
                      ],
                    }))
                  }
                  className="text-xs font-semibold text-[#E87524] hover:underline"
                >
                  + Add FAQ
                </button>
              </div>
              <div className="space-y-3">
                {siteContent.faqs.map((f, idx) => (
                  <div key={f.id} className="p-3 bg-[#F7F5F0] rounded-lg space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={f.category}
                        onChange={(e) => {
                          const next = [...siteContent.faqs];
                          next[idx] = { ...f, category: e.target.value };
                          setSiteContent((prev) => ({ ...prev, faqs: next }));
                        }}
                        className="w-40 rounded border border-[#DED7CC] bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={f.question}
                        onChange={(e) => {
                          const next = [...siteContent.faqs];
                          next[idx] = { ...f, question: e.target.value };
                          setSiteContent((prev) => ({ ...prev, faqs: next }));
                        }}
                        className="flex-1 rounded border border-[#DED7CC] bg-white px-2.5 py-1.5 text-xs font-medium"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setSiteContent((prev) => ({
                            ...prev,
                            faqs: prev.faqs.filter((x) => x.id !== f.id),
                          }))
                        }
                        className="text-red-600 px-2 text-xs"
                      >
                        Remove
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={f.answer}
                      onChange={(e) => {
                        const next = [...siteContent.faqs];
                        next[idx] = { ...f, answer: e.target.value };
                        setSiteContent((prev) => ({ ...prev, faqs: next }));
                      }}
                      className="w-full rounded border border-[#DED7CC] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => saveContentKey("faqs", siteContent.faqs)}
                className="bg-[#242424] text-white text-xs font-semibold px-5 py-2.5 rounded-md"
              >
                Save All FAQs
              </button>
            </div>
          </div>
        )}

        {/* TAB: SEO MANAGER */}
        {tab === "seo" && (
          <div className="bg-white rounded-xl p-6 border border-[#E5E0D8] space-y-5">
            <h2 className="font-serif text-xl font-medium">
              Page Titles, Meta Descriptions, Alt Text & Canonical URLs
            </h2>
            <div className="space-y-4">
              {siteContent.seoPages.map((entry, idx) => (
                <div
                  key={entry.route}
                  className="p-4 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <strong className="text-sm">{entry.label}</strong>
                    <span className="text-xs font-mono text-[#777777]">{entry.route}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold mb-1">Page Title</label>
                      <input
                        type="text"
                        value={entry.title}
                        onChange={(e) => {
                          const next = [...siteContent.seoPages];
                          next[idx] = { ...entry, title: e.target.value };
                          setSiteContent((prev) => ({ ...prev, seoPages: next }));
                        }}
                        className="w-full rounded border border-[#DED7CC] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold mb-1">Canonical URL</label>
                      <input
                        type="text"
                        value={entry.canonicalUrl}
                        onChange={(e) => {
                          const next = [...siteContent.seoPages];
                          next[idx] = { ...entry, canonicalUrl: e.target.value };
                          setSiteContent((prev) => ({ ...prev, seoPages: next }));
                        }}
                        className="w-full rounded border border-[#DED7CC] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold mb-1">
                      Meta Description
                    </label>
                    <textarea
                      rows={2}
                      value={entry.description}
                      onChange={(e) => {
                        const next = [...siteContent.seoPages];
                        next[idx] = { ...entry, description: e.target.value };
                        setSiteContent((prev) => ({ ...prev, seoPages: next }));
                      }}
                      className="w-full rounded border border-[#DED7CC] bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold mb-1">
                      Primary Image Alt Text
                    </label>
                    <input
                      type="text"
                      value={entry.ogImageAlt}
                      onChange={(e) => {
                        const next = [...siteContent.seoPages];
                        next[idx] = { ...entry, ogImageAlt: e.target.value };
                        setSiteContent((prev) => ({ ...prev, seoPages: next }));
                      }}
                      className="w-full rounded border border-[#DED7CC] bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => saveContentKey("seoPages", siteContent.seoPages)}
              className="bg-[#E87524] text-white text-xs font-semibold px-6 py-3 rounded-md"
            >
              Save SEO Settings
            </button>
          </div>
        )}
      </div>

      {/* PRODUCT EDITOR MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-[#242424]/60 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSaveProduct}
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3">
              <h2 className="font-serif text-2xl font-medium">
                {editingProduct.id ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="text-xs font-semibold text-[#777777]"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name || ""}
                  onChange={(e) =>
                    setEditingProduct((p) => (p ? { ...p, name: e.target.value } : p))
                  }
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">SKU *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.sku || ""}
                  onChange={(e) =>
                    setEditingProduct((p) => (p ? { ...p, sku: e.target.value } : p))
                  }
                  placeholder="FRN-SF-109"
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select
                  value={editingProduct.categorySlug || "sofas"}
                  onChange={(e) =>
                    setEditingProduct((p) => (p ? { ...p, categorySlug: e.target.value } : p))
                  }
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm bg-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Status</label>
                <select
                  value={editingProduct.status || "published"}
                  onChange={(e) =>
                    setEditingProduct((p) =>
                      p ? { ...p, status: e.target.value as ProductStatus } : p
                    )
                  }
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm bg-white"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Availability</label>
                <select
                  value={editingProduct.availability || "In Stock"}
                  onChange={(e) =>
                    setEditingProduct((p) =>
                      p ? { ...p, availability: e.target.value as ProductAvailability } : p
                    )
                  }
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm bg-white"
                >
                  <option>In Stock</option>
                  <option>Showroom Display</option>
                  <option>Made to Order</option>
                  <option>Limited Stock</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-xs font-semibold mb-1">Price (INR)</label>
                <input
                  type="number"
                  disabled={Boolean(editingProduct.priceOnRequest)}
                  value={editingProduct.price ?? ""}
                  onChange={(e) =>
                    setEditingProduct((p) =>
                      p ? { ...p, price: e.target.value ? Number(e.target.value) : null } : p
                    )
                  }
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm disabled:bg-gray-100"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold pb-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editingProduct.priceOnRequest)}
                  onChange={(e) =>
                    setEditingProduct((p) =>
                      p ? { ...p, priceOnRequest: e.target.checked } : p
                    )
                  }
                />
                Price on Request
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold pb-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editingProduct.featured)}
                  onChange={(e) =>
                    setEditingProduct((p) => (p ? { ...p, featured: e.target.checked } : p))
                  }
                />
                Featured on Homepage
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Dimensions Label</label>
                <input
                  type="text"
                  value={editingProduct.dimensions || ""}
                  onChange={(e) =>
                    setEditingProduct((p) => (p ? { ...p, dimensions: e.target.value } : p))
                  }
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Material</label>
                <input
                  type="text"
                  value={editingProduct.material || ""}
                  onChange={(e) =>
                    setEditingProduct((p) => (p ? { ...p, material: e.target.value } : p))
                  }
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Finish</label>
                <input
                  type="text"
                  value={editingProduct.finish || ""}
                  onChange={(e) =>
                    setEditingProduct((p) => (p ? { ...p, finish: e.target.value } : p))
                  }
                  className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Collection Tags</label>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "New Arrivals",
                    "Bestsellers",
                    "Premium Living",
                    "Everyday Comfort",
                  ] as CollectionTag[]
                ).map((tag) => {
                  const active = (editingProduct.collectionTags || []).includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setEditingProduct((p) => {
                          if (!p) return p;
                          const curr = p.collectionTags || [];
                          return {
                            ...p,
                            collectionTags: active
                              ? curr.filter((x) => x !== tag)
                              : [...curr, tag],
                          };
                        })
                      }
                      className={`px-3 py-1 rounded-full text-xs border ${
                        active
                          ? "bg-[#242424] text-white border-[#242424]"
                          : "bg-white text-[#555555] border-[#DED7CC]"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Short Description</label>
              <input
                type="text"
                value={editingProduct.shortDescription || ""}
                onChange={(e) =>
                  setEditingProduct((p) => (p ? { ...p, shortDescription: e.target.value } : p))
                }
                className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Full Description</label>
              <textarea
                rows={3}
                value={editingProduct.description || ""}
                onChange={(e) =>
                  setEditingProduct((p) => (p ? { ...p, description: e.target.value } : p))
                }
                className="w-full rounded-md border border-[#DED7CC] px-3 py-2 text-sm"
              />
            </div>

            {/* Product Images + Primary Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold">Product Images (First = Primary)</label>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E87524] cursor-pointer">
                  <UploadCloud className="w-4 h-4" />
                  Upload Images
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleProductImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-3">
                {(editingProduct.images || []).map((img, i) => (
                  <div
                    key={`${img}-${i}`}
                    className="relative w-24 rounded-lg overflow-hidden border border-[#DED7CC] bg-[#F7F5F0]"
                  >
                    <img src={img} alt="" className="w-24 h-20 object-cover" />
                    <div className="flex justify-between px-1.5 py-1 text-[10px]">
                      {i === 0 ? (
                        <span className="font-semibold text-[#E87524]">Primary</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setEditingProduct((p) => {
                              if (!p || !p.images) return p;
                              const next = [img, ...p.images.filter((_, idx) => idx !== i)];
                              return { ...p, images: next };
                            })
                          }
                          className="text-[#242424] hover:underline"
                        >
                          Make 1st
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setEditingProduct((p) =>
                            p
                              ? { ...p, images: (p.images || []).filter((_, idx) => idx !== i) }
                              : p
                          )
                        }
                        className="text-red-600"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E0D8]">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2.5 text-xs font-semibold border border-[#DED7CC] rounded-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingProduct}
                className="px-6 py-2.5 text-xs font-semibold bg-[#E87524] text-white rounded-md"
              >
                {savingProduct ? "Saving..." : "Save Product"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CATEGORY EDITOR MODAL */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 bg-[#242424]/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveCategory}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl"
          >
            <h2 className="font-serif text-xl font-medium">
              {editingCategory.id ? `Edit ${editingCategory.name}` : "Create Category"}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={editingCategory.name || ""}
                  onChange={(e) =>
                    setEditingCategory((c) => (c ? { ...c, name: e.target.value } : c))
                  }
                  className="w-full rounded border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Slug *</label>
                <input
                  type="text"
                  required
                  value={editingCategory.slug || ""}
                  onChange={(e) =>
                    setEditingCategory((c) => (c ? { ...c, slug: e.target.value } : c))
                  }
                  className="w-full rounded border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Tagline</label>
              <input
                type="text"
                value={editingCategory.tagline || ""}
                onChange={(e) =>
                  setEditingCategory((c) => (c ? { ...c, tagline: e.target.value } : c))
                }
                className="w-full rounded border border-[#DED7CC] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Description</label>
              <textarea
                rows={3}
                value={editingCategory.description || ""}
                onChange={(e) =>
                  setEditingCategory((c) => (c ? { ...c, description: e.target.value } : c))
                }
                className="w-full rounded border border-[#DED7CC] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Image Path / URL</label>
                <input
                  type="text"
                  value={editingCategory.image || ""}
                  onChange={(e) =>
                    setEditingCategory((c) => (c ? { ...c, image: e.target.value } : c))
                  }
                  className="w-full rounded border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Display Order</label>
                <input
                  type="number"
                  value={editingCategory.displayOrder ?? 1}
                  onChange={(e) =>
                    setEditingCategory((c) =>
                      c ? { ...c, displayOrder: Number(e.target.value) } : c
                    )
                  }
                  className="w-full rounded border border-[#DED7CC] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingCategory(null)}
                className="px-4 py-2 text-xs border border-[#DED7CC] rounded-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold bg-[#E87524] text-white rounded-md"
              >
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
