"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { CATEGORIES } from "@/data/mock-listings";

export default function ListItemPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [pricePerDay, setPricePerDay] = useState("");
  const [pricePerHour, setPricePerHour] = useState("");
  const [deposit, setDeposit] = useState("");
  const [location, setLocation] = useState("");
  const [city, setCity] = useState("");
  const [instantBook, setInstantBook] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push("/login");
      } else {
        setUser(user);
      }
    });
  }, []);

  async function handlePublish() {
    if (!user) return;
    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase.from("listings").insert({
        owner_id: user.id,
        title,
        description,
        category,
        price_per_day: parseFloat(pricePerDay) || 0,
        price_per_hour: pricePerHour ? parseFloat(pricePerHour) : null,
        deposit: parseFloat(deposit) || 0,
        location: location || city,
        city: city || location,
        country: "United States",
        images: [],
        features: [],
        instant_book: instantBook,
        is_active: true,
      });

      if (error) throw error;

      setMessage("Listing published successfully!");
      setTimeout(() => {
        router.push("/dashboard");
        router.refresh();
      }, 1200);
    } catch (err: any) {
      setMessage(err.message || "Failed to publish listing");
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="text-slate-600">Checking authentication...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Link href="/dashboard" className="text-sm text-slate-500 hover:text-slate-800 mb-6 inline-block">
        ← Back to dashboard
      </Link>

      <h1 className="text-2xl font-bold text-slate-900 mb-2">List an item</h1>
      <p className="text-slate-600 mb-8">Step {step} of 3</p>

      {step === 1 && (
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              placeholder="e.g. 2022 Tesla Model 3 or Heavy Duty Ladder Set"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
            >
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              placeholder="Describe the item, condition, and any rules..."
            />
          </div>
          <button
            onClick={() => setStep(2)}
            disabled={!title || !category || !description}
            className="w-full rounded-xl bg-slate-900 py-3 text-sm font-medium text-white disabled:opacity-40"
          >
            Continue
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">Price per day ($)</label>
            <input
              type="number"
              value={pricePerDay}
              onChange={(e) => setPricePerDay(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              placeholder="45"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Price per hour ($) – optional</label>
            <input
              type="number"
              value={pricePerHour}
              onChange={(e) => setPricePerHour(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              placeholder="15"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Security deposit ($)</label>
            <input
              type="number"
              value={deposit}
              onChange={(e) => setDeposit(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              placeholder="100"
            />
          </div>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={instantBook}
              onChange={(e) => setInstantBook(e.target.checked)}
              id="instant"
            />
            <label htmlFor="instant" className="text-sm">
              Allow Instant Book
            </label>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 rounded-xl border py-3 text-sm">
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!pricePerDay}
              className="flex-1 rounded-xl bg-slate-900 py-3 text-sm font-medium text-white disabled:opacity-40"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              placeholder="Los Angeles"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Location / Area (optional)</label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              placeholder="Downtown, near airport, etc."
            />
          </div>

          {message && (
            <div className={`rounded-xl px-4 py-3 text-sm ${message.includes("success") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
              {message}
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={() => setStep(2)} className="flex-1 rounded-xl border py-3 text-sm">
              Back
            </button>
            <button
              onClick={handlePublish}
              disabled={loading || !city}
              className="flex-1 rounded-xl bg-slate-900 py-3 text-sm font-medium text-white disabled:opacity-40"
            >
              {loading ? "Publishing..." : "Publish listing"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
