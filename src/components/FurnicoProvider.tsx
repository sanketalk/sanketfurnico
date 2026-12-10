"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface FurnicoContextValue {
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  compareIds: string[];
  toggleCompare: (id: string) => { added: boolean; limitReached?: boolean };
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  recentIds: string[];
  recordView: (id: string) => void;
}

const FurnicoContext = createContext<FurnicoContextValue | null>(null);

export function FurnicoProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const w = localStorage.getItem("furnico_wishlist");
      const c = localStorage.getItem("furnico_compare");
      const r = localStorage.getItem("furnico_recent");
      if (w) setWishlist(JSON.parse(w));
      if (c) setCompareIds(JSON.parse(c));
      if (r) setRecentIds(JSON.parse(r));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("furnico_wishlist", JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("furnico_compare", JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("furnico_recent", JSON.stringify(recentIds));
    } catch {
      // ignore
    }
  }, [recentIds, hydrated]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isWishlisted = (id: string) => wishlist.includes(id);

  const toggleCompare = (id: string) => {
    if (compareIds.includes(id)) {
      setCompareIds((prev) => prev.filter((item) => item !== id));
      return { added: false };
    }
    if (compareIds.length >= 3) {
      return { added: false, limitReached: true };
    }
    setCompareIds((prev) => [...prev, id]);
    return { added: true };
  };

  const removeCompare = (id: string) => {
    setCompareIds((prev) => prev.filter((item) => item !== id));
  };

  const clearCompare = () => setCompareIds([]);

  const recordView = (id: string) => {
    setRecentIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 8));
  };

  return (
    <FurnicoContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isWishlisted,
        compareIds,
        toggleCompare,
        removeCompare,
        clearCompare,
        recentIds,
        recordView,
      }}
    >
      {children}
    </FurnicoContext.Provider>
  );
}

export function useFurnico() {
  const ctx = useContext(FurnicoContext);
  if (!ctx) throw new Error("useFurnico must be used inside FurnicoProvider");
  return ctx;
}
