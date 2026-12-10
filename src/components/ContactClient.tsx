"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import type { SiteContent } from "@/types/furnico";
import { buildWhatsAppHref } from "@/lib/whatsapp";

export function ContactClient({ siteContent }: { siteContent: SiteContent }) {
  const { showroom, contact } = siteContent;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError("Please fill in your name, phone number, and message.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "general",
          customerName: name,
          phone,
          email,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send enquiry");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send enquiry");
    } finally {
      setSubmitting(false);
    }
  };

  const waHref = buildWhatsAppHref(
    contact.whatsappNumber,
    "Hello Furnico Midnapore, I would like to ask a question about your furniture."
  );

  return (
    <div className="bg-white">
      <section className="bg-[#F7F5F0] border-b border-[#E5E0D8] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#E87524] font-semibold">
            Personal Assistance · Midnapore
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242424] mt-2">
            Contact Furnico
          </h1>
          <p className="text-sm sm:text-base text-[#555555] max-w-2xl mt-3">
            Have a question about dimensions, custom finishes, pricing, or visiting our showroom?
            Send us a message or connect on WhatsApp.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form */}
        <div className="lg:col-span-7">
          {done ? (
            <div className="bg-[#F7F5F0] rounded-2xl border border-[#E5E0D8] p-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="font-serif text-3xl text-[#242424]">Message Received</h2>
              <p className="text-sm text-[#555555] max-w-md mx-auto">
                Thank you for contacting Furnico. Our showroom team will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDone(false);
                  setMessage("");
                }}
                className="bg-[#242424] text-white text-xs font-semibold px-6 py-3 rounded-md"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#E5E0D8] rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xs"
            >
              <h2 className="font-serif text-2xl font-medium text-[#242424]">
                Send an Enquiry
              </h2>
              {error && (
                <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-md">{error}</p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#242424] mb-1.5">
                  How can we help? *
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what furniture you are looking for, preferred sizes, or showroom visit questions..."
                  className="w-full rounded-md border border-[#DED7CC] px-3.5 py-2.5 text-sm outline-none focus:border-[#E87524]"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#E87524] hover:bg-[#D46517] disabled:opacity-60 text-white font-semibold py-3.5 rounded-md text-sm transition-colors"
              >
                {submitting ? "Sending..." : "SEND MESSAGE"}
              </button>
            </form>
          )}
        </div>

        {/* Showroom Card + Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#F7F5F0] rounded-2xl border border-[#E5E0D8] p-6 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-[#242424]">Showroom Details</h2>
            <div className="space-y-3 text-sm text-[#555555]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E87524] shrink-0 mt-1" />
                <span>{showroom.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E87524] shrink-0 mt-1" />
                <span>Mon–Wed, Fri–Sun: 9:30 AM – 9:00 PM · Thu: Closed</span>
              </p>
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-2.5 text-[#242424] font-semibold hover:text-[#E87524]"
                >
                  <Phone className="w-4 h-4 text-[#E87524] shrink-0" />
                  {contact.phone}
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2.5 hover:text-[#E87524]"
                >
                  <Mail className="w-4 h-4 text-[#E87524] shrink-0" />
                  {contact.email}
                </a>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#E87524] text-white text-xs font-semibold px-4 py-2.5 rounded-md"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={showroom.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white border border-[#DED7CC] text-[#242424] text-xs font-semibold px-4 py-2.5 rounded-md"
              >
                <Navigation className="w-4 h-4 text-[#E87524]" />
                Directions
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#E5E0D8] aspect-[16/10]">
            <iframe
              title="Furnico Midnapore Map"
              src={`https://maps.google.com/maps?q=${showroom.coordinates.lat},${showroom.coordinates.lng}&z=16&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
