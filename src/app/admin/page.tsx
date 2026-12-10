import React from "react";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getCategories,
  getCustomRequests,
  getEnquiries,
  getProducts,
  getSiteContent,
} from "@/lib/db";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }

  const products = getProducts({ includeAllStatuses: true });
  const categories = getCategories();
  const enquiries = getEnquiries();
  const customRequests = getCustomRequests();
  const siteContent = getSiteContent();

  return (
    <AdminDashboardClient
      initialProducts={products}
      initialCategories={categories}
      initialEnquiries={enquiries}
      initialCustomRequests={customRequests}
      initialSiteContent={siteContent}
    />
  );
}
