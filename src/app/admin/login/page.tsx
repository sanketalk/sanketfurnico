"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || "Invalid username or password");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center p-4">
      <div className="bg-white border border-[#E5E0D8] rounded-2xl shadow-lg max-w-md w-full p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-[#F7F5F0] border border-[#E5E0D8] flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5 text-[#E87524]" />
          </div>
          <p className="font-serif text-2xl font-semibold tracking-[0.08em] text-[#242424]">
            FURNICO ADMIN
          </p>
          <p className="text-xs text-[#777777]">
            Catalogue, Enquiries, Showroom Content & SEO Manager
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3.5 py-2.5 rounded-md">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#242424] mb-1">
              Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#242424] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#E87524] hover:bg-[#D46517] disabled:opacity-60 text-white font-semibold py-3 rounded-md text-sm transition-colors"
          >
            {loading ? "Signing in..." : "Sign In to Admin Dashboard"}
          </button>
        </form>

        <div className="pt-2 border-t border-[#F0ECE4] text-center">
          <Link href="/" className="text-xs text-[#777777] hover:text-[#E87524]">
            ← Return to Furnico Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
