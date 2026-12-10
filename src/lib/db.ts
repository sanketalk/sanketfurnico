import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { SEED_CATEGORIES, SEED_PRODUCTS, SEED_SITE_CONTENT } from "./seed";
import type {
  Category,
  CustomRequest,
  CustomRequestStatus,
  Enquiry,
  EnquiryStatus,
  Product,
  ProductStatus,
  SiteContent,
} from "@/types/furnico";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "furnico.db");

declare global {
  var __furnicoDb: DatabaseSync | undefined;
}

function getDb(): DatabaseSync {
  if (!globalThis.__furnicoDb) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const db = new DatabaseSync(DB_PATH);
    db.exec("PRAGMA journal_mode = WAL;");
    db.exec("PRAGMA foreign_keys = ON;");
    initSchema(db);
    seedIfEmpty(db);
    globalThis.__furnicoDb = db;
  }
  return globalThis.__furnicoDb;
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      image TEXT NOT NULL,
      display_order INTEGER NOT NULL,
      faqs_json TEXT NOT NULL,
      related_slugs_json TEXT NOT NULL,
      filter_schema_json TEXT NOT NULL,
      seo_title TEXT,
      seo_description TEXT
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      sku TEXT UNIQUE NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category_slug TEXT NOT NULL,
      collection_tags_json TEXT NOT NULL,
      price INTEGER,
      price_on_request INTEGER NOT NULL DEFAULT 0,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      dimensions TEXT NOT NULL,
      length_cm INTEGER NOT NULL DEFAULT 150,
      width_cm INTEGER NOT NULL DEFAULT 80,
      height_cm INTEGER NOT NULL DEFAULT 80,
      material TEXT NOT NULL,
      finish TEXT NOT NULL,
      colors_json TEXT NOT NULL,
      variants_json TEXT NOT NULL,
      specs_json TEXT NOT NULL,
      images_json TEXT NOT NULL,
      availability TEXT NOT NULL,
      warranty_info TEXT,
      delivery_info TEXT,
      featured INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published',
      popularity INTEGER NOT NULL DEFAULT 0,
      style TEXT NOT NULL DEFAULT 'Modern',
      room TEXT NOT NULL DEFAULT 'Living Room',
      seo_title TEXT,
      seo_description TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      product_id TEXT,
      product_name TEXT,
      product_sku TEXT,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      internal_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS custom_requests (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      furniture_type TEXT NOT NULL,
      room_type TEXT NOT NULL,
      dimensions TEXT NOT NULL,
      preferred_material TEXT NOT NULL,
      preferred_finish TEXT NOT NULL,
      budget_range TEXT NOT NULL,
      reference_image TEXT,
      requirements TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      internal_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_content (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);
}

function seedIfEmpty(db: DatabaseSync) {
  const catCount = db.prepare("SELECT COUNT(*) as c FROM categories").get() as { c: number };
  if (catCount.c === 0) {
    const insertCat = db.prepare(`
      INSERT INTO categories (
        id, slug, name, tagline, description, image, display_order,
        faqs_json, related_slugs_json, filter_schema_json, seo_title, seo_description
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const c of SEED_CATEGORIES) {
      insertCat.run(
        c.id,
        c.slug,
        c.name,
        c.tagline,
        c.description,
        c.image,
        c.displayOrder,
        JSON.stringify(c.faqs),
        JSON.stringify(c.relatedSlugs),
        JSON.stringify(c.filterSchema),
        c.seoTitle ?? "",
        c.seoDescription ?? ""
      );
    }
  }

  const prodCount = db.prepare("SELECT COUNT(*) as c FROM products").get() as { c: number };
  if (prodCount.c === 0) {
    const insertProd = db.prepare(`
      INSERT INTO products (
        id, sku, slug, name, category_slug, collection_tags_json, price, price_on_request,
        short_description, description, dimensions, length_cm, width_cm, height_cm,
        material, finish, colors_json, variants_json, specs_json, images_json,
        availability, warranty_info, delivery_info, featured, status, popularity,
        style, room, seo_title, seo_description, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of SEED_PRODUCTS) {
      insertProd.run(
        p.id,
        p.sku,
        p.slug,
        p.name,
        p.categorySlug,
        JSON.stringify(p.collectionTags),
        p.price,
        p.priceOnRequest ? 1 : 0,
        p.shortDescription,
        p.description,
        p.dimensions,
        p.lengthCm,
        p.widthCm,
        p.heightCm,
        p.material,
        p.finish,
        JSON.stringify(p.colors),
        JSON.stringify(p.variants),
        JSON.stringify(p.specs),
        JSON.stringify(p.images),
        p.availability,
        p.warrantyInfo ?? "",
        p.deliveryInfo ?? "",
        p.featured ? 1 : 0,
        p.status,
        p.popularity,
        p.style,
        p.room,
        p.seoTitle ?? "",
        p.seoDescription ?? "",
        p.createdAt,
        p.updatedAt
      );
    }
  }

  const contentCount = db.prepare("SELECT COUNT(*) as c FROM site_content").get() as { c: number };
  if (contentCount.c === 0) {
    const now = new Date().toISOString();
    const insertContent = db.prepare(
      "INSERT INTO site_content (key, value_json, updated_at) VALUES (?, ?, ?)"
    );
    (Object.keys(SEED_SITE_CONTENT) as (keyof SiteContent)[]).forEach((k) => {
      insertContent.run(k, JSON.stringify(SEED_SITE_CONTENT[k]), now);
    });
  }
}

function mapCategoryRow(row: Record<string, unknown>): Category {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    tagline: String(row.tagline),
    description: String(row.description),
    image: String(row.image),
    displayOrder: Number(row.display_order),
    faqs: JSON.parse(String(row.faqs_json || "[]")),
    relatedSlugs: JSON.parse(String(row.related_slugs_json || "[]")),
    filterSchema: JSON.parse(String(row.filter_schema_json || "[]")),
    seoTitle: row.seo_title ? String(row.seo_title) : undefined,
    seoDescription: row.seo_description ? String(row.seo_description) : undefined,
  };
}

function mapProductRow(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    sku: String(row.sku),
    slug: String(row.slug),
    name: String(row.name),
    categorySlug: String(row.category_slug),
    collectionTags: JSON.parse(String(row.collection_tags_json || "[]")),
    price: row.price === null || row.price === undefined ? null : Number(row.price),
    priceOnRequest: Boolean(row.price_on_request),
    shortDescription: String(row.short_description),
    description: String(row.description),
    dimensions: String(row.dimensions),
    lengthCm: Number(row.length_cm || 150),
    widthCm: Number(row.width_cm || 80),
    heightCm: Number(row.height_cm || 80),
    material: String(row.material),
    finish: String(row.finish),
    colors: JSON.parse(String(row.colors_json || "[]")),
    variants: JSON.parse(String(row.variants_json || "[]")),
    specs: JSON.parse(String(row.specs_json || "{}")),
    images: JSON.parse(String(row.images_json || "[]")),
    availability: String(row.availability) as Product["availability"],
    warrantyInfo: row.warranty_info ? String(row.warranty_info) : undefined,
    deliveryInfo: row.delivery_info ? String(row.delivery_info) : undefined,
    featured: Boolean(row.featured),
    status: String(row.status) as ProductStatus,
    popularity: Number(row.popularity || 0),
    style: (String(row.style || "Modern") as Product["style"]),
    room: String(row.room || "Living Room"),
    seoTitle: row.seo_title ? String(row.seo_title) : undefined,
    seoDescription: row.seo_description ? String(row.seo_description) : undefined,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapEnquiryRow(row: Record<string, unknown>): Enquiry {
  return {
    id: String(row.id),
    type: String(row.type) as Enquiry["type"],
    customerName: String(row.customer_name),
    phone: String(row.phone),
    email: row.email ? String(row.email) : undefined,
    productId: row.product_id ? String(row.product_id) : undefined,
    productName: row.product_name ? String(row.product_name) : undefined,
    productSku: row.product_sku ? String(row.product_sku) : undefined,
    message: String(row.message),
    status: String(row.status) as EnquiryStatus,
    internalNotes: String(row.internal_notes || ""),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapCustomRequestRow(row: Record<string, unknown>): CustomRequest {
  return {
    id: String(row.id),
    fullName: String(row.full_name),
    phone: String(row.phone),
    email: row.email ? String(row.email) : undefined,
    furnitureType: String(row.furniture_type),
    roomType: String(row.room_type),
    dimensions: String(row.dimensions),
    preferredMaterial: String(row.preferred_material),
    preferredFinish: String(row.preferred_finish),
    budgetRange: String(row.budget_range),
    referenceImage: row.reference_image ? String(row.reference_image) : undefined,
    requirements: String(row.requirements),
    status: String(row.status) as CustomRequestStatus,
    internalNotes: String(row.internal_notes || ""),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export function getCategories(): Category[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM categories ORDER BY display_order ASC")
    .all() as Record<string, unknown>[];
  return rows.map(mapCategoryRow);
}

export function getCategoryBySlug(slug: string): Category | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM categories WHERE slug = ?")
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapCategoryRow(row) : null;
}

export function upsertCategory(category: Omit<Category, "id"> & { id?: string }): Category {
  const db = getDb();
  const id = category.id || `cat-${crypto.randomUUID().slice(0, 8)}`;
  const existing = db.prepare("SELECT id FROM categories WHERE id = ? OR slug = ?").get(id, category.slug) as
    | { id: string }
    | undefined;
  const targetId = existing?.id || id;

  if (existing) {
    db.prepare(`
      UPDATE categories SET
        slug = ?, name = ?, tagline = ?, description = ?, image = ?, display_order = ?,
        faqs_json = ?, related_slugs_json = ?, filter_schema_json = ?, seo_title = ?, seo_description = ?
      WHERE id = ?
    `).run(
      category.slug,
      category.name,
      category.tagline,
      category.description,
      category.image,
      category.displayOrder,
      JSON.stringify(category.faqs || []),
      JSON.stringify(category.relatedSlugs || []),
      JSON.stringify(category.filterSchema || []),
      category.seoTitle ?? "",
      category.seoDescription ?? "",
      targetId
    );
  } else {
    db.prepare(`
      INSERT INTO categories (
        id, slug, name, tagline, description, image, display_order,
        faqs_json, related_slugs_json, filter_schema_json, seo_title, seo_description
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      targetId,
      category.slug,
      category.name,
      category.tagline,
      category.description,
      category.image,
      category.displayOrder,
      JSON.stringify(category.faqs || []),
      JSON.stringify(category.relatedSlugs || []),
      JSON.stringify(category.filterSchema || []),
      category.seoTitle ?? "",
      category.seoDescription ?? ""
    );
  }
  return getCategoryBySlug(category.slug)!;
}

export function getProducts(options?: { includeAllStatuses?: boolean }): Product[] {
  const db = getDb();
  const query = options?.includeAllStatuses
    ? "SELECT * FROM products ORDER BY created_at DESC"
    : "SELECT * FROM products WHERE status = 'published' ORDER BY popularity DESC, created_at DESC";
  const rows = db.prepare(query).all() as Record<string, unknown>[];
  return rows.map(mapProductRow);
}

export function getProductBySlug(slug: string, includeDraft = false): Product | null {
  const db = getDb();
  const row = includeDraft
    ? (db.prepare("SELECT * FROM products WHERE slug = ?").get(slug) as Record<string, unknown> | undefined)
    : (db
        .prepare("SELECT * FROM products WHERE slug = ? AND status = 'published'")
        .get(slug) as Record<string, unknown> | undefined);
  return row ? mapProductRow(row) : null;
}

export function getProductById(id: string): Product | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM products WHERE id = ?").get(id) as Record<string, unknown> | undefined;
  return row ? mapProductRow(row) : null;
}

export function saveProduct(input: Partial<Product> & { id?: string }): Product {
  const db = getDb();
  const now = new Date().toISOString();
  const id = input.id || `prod-${crypto.randomUUID().slice(0, 8)}`;
  const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;

  const baseSlug = (input.slug || input.name || "furniture-piece")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (existing) {
    const prev = mapProductRow(existing);
    const updated: Product = {
      ...prev,
      ...input,
      id,
      slug: input.slug || prev.slug,
      updatedAt: now,
    };
    db.prepare(`
      UPDATE products SET
        sku = ?, slug = ?, name = ?, category_slug = ?, collection_tags_json = ?,
        price = ?, price_on_request = ?, short_description = ?, description = ?,
        dimensions = ?, length_cm = ?, width_cm = ?, height_cm = ?,
        material = ?, finish = ?, colors_json = ?, variants_json = ?, specs_json = ?,
        images_json = ?, availability = ?, warranty_info = ?, delivery_info = ?,
        featured = ?, status = ?, popularity = ?, style = ?, room = ?,
        seo_title = ?, seo_description = ?, updated_at = ?
      WHERE id = ?
    `).run(
      updated.sku,
      updated.slug,
      updated.name,
      updated.categorySlug,
      JSON.stringify(updated.collectionTags),
      updated.priceOnRequest ? null : updated.price,
      updated.priceOnRequest ? 1 : 0,
      updated.shortDescription,
      updated.description,
      updated.dimensions,
      updated.lengthCm,
      updated.widthCm,
      updated.heightCm,
      updated.material,
      updated.finish,
      JSON.stringify(updated.colors),
      JSON.stringify(updated.variants),
      JSON.stringify(updated.specs),
      JSON.stringify(updated.images),
      updated.availability,
      updated.warrantyInfo ?? "",
      updated.deliveryInfo ?? "",
      updated.featured ? 1 : 0,
      updated.status,
      updated.popularity,
      updated.style,
      updated.room,
      updated.seoTitle ?? "",
      updated.seoDescription ?? "",
      now,
      id
    );
    return getProductById(id)!;
  } else {
    const uniqueSlug = db.prepare("SELECT id FROM products WHERE slug = ?").get(baseSlug)
      ? `${baseSlug}-${id.slice(-4)}`
      : baseSlug;
    const sku = input.sku || `FRN-${id.slice(-5).toUpperCase()}`;
    db.prepare(`
      INSERT INTO products (
        id, sku, slug, name, category_slug, collection_tags_json, price, price_on_request,
        short_description, description, dimensions, length_cm, width_cm, height_cm,
        material, finish, colors_json, variants_json, specs_json, images_json,
        availability, warranty_info, delivery_info, featured, status, popularity,
        style, room, seo_title, seo_description, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      sku,
      uniqueSlug,
      input.name || "Untitled Piece",
      input.categorySlug || "sofas",
      JSON.stringify(input.collectionTags || []),
      input.priceOnRequest ? null : (input.price ?? null),
      input.priceOnRequest ? 1 : 0,
      input.shortDescription || "",
      input.description || "",
      input.dimensions || "",
      input.lengthCm ?? 150,
      input.widthCm ?? 80,
      input.heightCm ?? 80,
      input.material || "Solid Wood",
      input.finish || "Natural Matte",
      JSON.stringify(input.colors || [{ name: "Natural Wood", hex: "#A68B70" }]),
      JSON.stringify(input.variants || []),
      JSON.stringify(input.specs || {}),
      JSON.stringify(input.images?.length ? input.images : ["/images/hero-living-room.jpg"]),
      input.availability || "Made to Order",
      input.warrantyInfo ?? "",
      input.deliveryInfo ?? "",
      input.featured ? 1 : 0,
      input.status || "published",
      input.popularity ?? 50,
      input.style || "Modern",
      input.room || "Living Room",
      input.seoTitle ?? "",
      input.seoDescription ?? "",
      now,
      now
    );
    return getProductById(id)!;
  }
}

export function deleteOrArchiveProduct(id: string, hardDelete = false) {
  const db = getDb();
  if (hardDelete) {
    db.prepare("DELETE FROM products WHERE id = ?").run(id);
  } else {
    db.prepare("UPDATE products SET status = 'archived', updated_at = ? WHERE id = ?").run(
      new Date().toISOString(),
      id
    );
  }
}

export function createEnquiry(
  data: Omit<Enquiry, "id" | "status" | "internalNotes" | "createdAt" | "updatedAt">
): Enquiry {
  const db = getDb();
  const id = `enq-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO enquiries (
      id, type, customer_name, phone, email, product_id, product_name, product_sku,
      message, status, internal_notes, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?, ?)
  `).run(
    id,
    data.type,
    data.customerName,
    data.phone,
    data.email ?? "",
    data.productId ?? "",
    data.productName ?? "",
    data.productSku ?? "",
    data.message,
    now,
    now
  );
  const row = db.prepare("SELECT * FROM enquiries WHERE id = ?").get(id) as Record<string, unknown>;
  return mapEnquiryRow(row);
}

export function getEnquiries(): Enquiry[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM enquiries ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapEnquiryRow);
}

export function updateEnquiry(
  id: string,
  updates: { status?: EnquiryStatus; internalNotes?: string }
): Enquiry | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM enquiries WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!existing) return null;
  const prev = mapEnquiryRow(existing);
  const now = new Date().toISOString();
  db.prepare(
    "UPDATE enquiries SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?"
  ).run(updates.status ?? prev.status, updates.internalNotes ?? prev.internalNotes, now, id);
  const row = db.prepare("SELECT * FROM enquiries WHERE id = ?").get(id) as Record<string, unknown>;
  return mapEnquiryRow(row);
}

export function createCustomRequest(
  data: Omit<CustomRequest, "id" | "status" | "internalNotes" | "createdAt" | "updatedAt">
): CustomRequest {
  const db = getDb();
  const id = `cst-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO custom_requests (
      id, full_name, phone, email, furniture_type, room_type, dimensions,
      preferred_material, preferred_finish, budget_range, reference_image,
      requirements, status, internal_notes, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?, ?)
  `).run(
    id,
    data.fullName,
    data.phone,
    data.email ?? "",
    data.furnitureType,
    data.roomType,
    data.dimensions,
    data.preferredMaterial,
    data.preferredFinish,
    data.budgetRange,
    data.referenceImage ?? "",
    data.requirements,
    now,
    now
  );
  const row = db.prepare("SELECT * FROM custom_requests WHERE id = ?").get(id) as Record<string, unknown>;
  return mapCustomRequestRow(row);
}

export function getCustomRequests(): CustomRequest[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM custom_requests ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapCustomRequestRow);
}

export function updateCustomRequest(
  id: string,
  updates: { status?: CustomRequestStatus; internalNotes?: string }
): CustomRequest | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM custom_requests WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!existing) return null;
  const prev = mapCustomRequestRow(existing);
  const now = new Date().toISOString();
  db.prepare(
    "UPDATE custom_requests SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?"
  ).run(updates.status ?? prev.status, updates.internalNotes ?? prev.internalNotes, now, id);
  const row = db.prepare("SELECT * FROM custom_requests WHERE id = ?").get(id) as Record<string, unknown>;
  return mapCustomRequestRow(row);
}

export function getSiteContent(): SiteContent {
  const db = getDb();
  const rows = db.prepare("SELECT key, value_json FROM site_content").all() as {
    key: string;
    value_json: string;
  }[];
  const merged: Record<string, unknown> = { ...SEED_SITE_CONTENT };
  for (const r of rows) {
    try {
      merged[r.key] = JSON.parse(r.value_json);
    } catch {
      // keep default
    }
  }
  return merged as unknown as SiteContent;
}

export function updateSiteContentSection<K extends keyof SiteContent>(
  key: K,
  value: SiteContent[K]
): SiteContent {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO site_content (key, value_json, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at
  `).run(String(key), JSON.stringify(value), now);
  return getSiteContent();
}
