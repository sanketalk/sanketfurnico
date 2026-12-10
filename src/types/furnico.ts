export type ProductStatus = "published" | "draft" | "archived";

export type ProductAvailability =
  | "In Stock"
  | "Made to Order"
  | "Showroom Display"
  | "Limited Stock";

export type CollectionTag =
  | "New Arrivals"
  | "Bestsellers"
  | "Premium Living"
  | "Everyday Comfort";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductVariant {
  label: string;
  priceDelta?: number;
}

export interface FilterDefinition {
  key: string;
  label: string;
  type: "select" | "color";
  options: string[];
}

export interface CategoryFAQ {
  q: string;
  a: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  displayOrder: number;
  faqs: CategoryFAQ[];
  relatedSlugs: string[];
  filterSchema: FilterDefinition[];
  seoTitle?: string;
  seoDescription?: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  categorySlug: string;
  collectionTags: CollectionTag[];
  price: number | null;
  priceOnRequest: boolean;
  shortDescription: string;
  description: string;
  dimensions: string;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  material: string;
  finish: string;
  colors: ProductColor[];
  variants: ProductVariant[];
  specs: Record<string, string>;
  images: string[];
  availability: ProductAvailability;
  warrantyInfo?: string;
  deliveryInfo?: string;
  featured: boolean;
  status: ProductStatus;
  popularity: number;
  style: "Modern" | "Traditional" | "Minimalist" | "Classic";
  room: string;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export type EnquiryStatus =
  | "new"
  | "in_progress"
  | "contacted"
  | "resolved"
  | "archived";

export interface Enquiry {
  id: string;
  type: "product" | "general" | "callback" | "package";
  customerName: string;
  phone: string;
  email?: string;
  productId?: string;
  productName?: string;
  productSku?: string;
  message: string;
  status: EnquiryStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export type CustomRequestStatus =
  | "new"
  | "reviewing"
  | "quoted"
  | "in_production"
  | "completed";

export interface CustomRequest {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  furnitureType: string;
  roomType: string;
  dimensions: string;
  preferredMaterial: string;
  preferredFinish: string;
  budgetRange: string;
  referenceImage?: string;
  requirements: string;
  status: CustomRequestStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  author: string;
  badge: string;
  rating: number;
  relativeDate: string;
  text: string;
  source: string;
}

export interface RoomInspirationItem {
  id: string;
  title: string;
  category:
    | "Living Room"
    | "Bedroom"
    | "Dining Room"
    | "Office"
    | "Small Spaces"
    | "Modern Interiors"
    | "Traditional Interiors";
  description: string;
  image: string;
  productSlugs: string[];
}

export interface RoomPackage {
  id: string;
  slug: string;
  title: string;
  roomType: string;
  subtitle: string;
  description: string;
  image: string;
  productSlugs: string[];
  priceLabel: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface SEOEntry {
  route: string;
  label: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogImageAlt: string;
}

export interface SiteContent {
  hero: {
    badge: string;
    headline: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
  };
  brandStory: {
    headline: string;
    subheadline: string;
    paragraphs: string[];
    image: string;
    milestones: { year: string; title: string; detail: string; isPlaceholder?: boolean }[];
  };
  showroom: {
    businessName: string;
    bengaliName: string;
    address: string;
    plusCode: string;
    coordinates: { lat: number; lng: number };
    googleMapsUrl: string;
    hours: { day: string; time: string }[];
    image: string;
    rating: number;
    reviewCount: number;
    ownerNote: string;
  };
  contact: {
    phone: string;
    whatsappNumber: string;
    email: string;
    facebookUrl: string;
    instagramUrl: string;
  };
  testimonials: Testimonial[];
  roomInspiration: RoomInspirationItem[];
  packages: RoomPackage[];
  faqs: FAQItem[];
  seoPages: SEOEntry[];
}
