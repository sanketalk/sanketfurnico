import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { getCategories, getProducts, getSiteContent } from "@/lib/db";
import { FurnicoProvider } from "@/components/FurnicoProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CompareBar } from "@/components/CompareBar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = getSiteContent();
  const homeSeo = content.seoPages.find((s) => s.route === "/");
  return {
    title:
      homeSeo?.title ||
      "Furnico | Furniture Showroom in Medinipur (Midnapore) · Est. 1987",
    description:
      homeSeo?.description ||
      "39 years of trust in Medinipur. Explore sofas, beds, wardrobes, dining tables, steel furniture, modular kitchens, and custom-made furniture at Furnico.",
    keywords: [
      "Furniture shop in Medinipur",
      "Furniture showroom in Midnapore",
      "Sofa shop in Medinipur",
      "Bed shop in Midnapore",
      "Wardrobe in Medinipur",
      "Dining table showroom",
      "Office furniture in Medinipur",
      "Steel furniture in Midnapore",
      "Custom furniture in Medinipur",
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = getCategories();
  const products = getProducts();
  const siteContent = getSiteContent();

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#242424]">
        <FurnicoProvider>
          <Navbar
            categories={categories}
            products={products}
            whatsappNumber={siteContent.contact.whatsappNumber}
          />
          <main className="flex-1">{children}</main>
          <Footer categories={categories} siteContent={siteContent} />
          <CompareBar products={products} />
        </FurnicoProvider>
      </body>
    </html>
  );
}
