import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: listing } = await supabase
    .from("listings")
    .select("*, profiles(full_name)")
    .eq("id", id)
    .single();

  if (!listing) {
    // Fall back for mock data during early testing
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-slate-600">Listing not found or still loading.</p>
        <Link href="/" className="mt-4 inline-block text-slate-900 font-medium">
          ← Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link href="/" className="text-sm text-slate-500 hover:text-slate-800 mb-6 inline-block">
        ← Back to listings
      </Link>

      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
        {listing.title}
      </h1>
      <p className="text-slate-500 mb-6">
        {listing.city}
        {listing.country ? `, ${listing.country}` : ""}
      </p>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 mb-8">
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-2xl font-bold">${listing.price_per_day}</span>
          <span className="text-slate-500">/ day</span>
          {listing.price_per_hour && (
            <span className="text-slate-400 ml-3">
              ${listing.price_per_hour}/hour
            </span>
          )}
        </div>
        {listing.deposit > 0 && (
          <p className="text-sm text-slate-500 mb-4">
            Security deposit: ${listing.deposit}
          </p>
        )}
        <p className="text-slate-700 whitespace-pre-wrap">{listing.description}</p>
      </div>

      <div className="rounded-2xl bg-slate-900 text-white p-6 text-center">
        <p className="font-medium mb-2">
          {listing.instant_book ? "Instant Book available" : "Request to Book"}
        </p>
        <p className="text-sm text-slate-300 mb-4">
          Full booking + payments coming in the next update
        </p>
        <button className="rounded-full bg-white text-slate-900 px-6 py-2.5 text-sm font-medium">
          {listing.instant_book ? "Book now" : "Request to book"}
        </button>
      </div>
    </div>
  );
}
