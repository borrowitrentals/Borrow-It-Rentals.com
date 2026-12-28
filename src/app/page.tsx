import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ListingCard from "@/components/ListingCard";
import { CATEGORIES, MOCK_LISTINGS } from "@/data/mock-listings";

export const dynamic = "force-dynamic";

async function getListings() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("listings")
      .select("*, profiles(full_name, avatar_url)")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(12);

    if (error || !data || data.length === 0) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const realListings = await getListings();
  const listings = realListings || MOCK_LISTINGS;
  const usingRealData = !!realListings;

  return (
    <div>
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              Rent almost anything
              <span className="block text-slate-500 font-semibold mt-1">
                from people near you
              </span>
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-xl">
              Cars, tools, farm equipment, bikes, cameras, ladders — if someone owns it, you can probably rent it on BorrowIt Rentals.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/list-item"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white hover:bg-slate-800 transition"
              >
                List your first item
              </Link>
              <Link
                href="#explore"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
              >
                Browse listings
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-5">Browse by category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/search?category=${cat.id}`}
              className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-center hover:border-slate-300 hover:shadow-sm transition"
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="text-xs font-medium text-slate-700 leading-tight">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="explore" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              {usingRealData ? "Latest listings" : "Popular near you"}
            </h2>
            {!usingRealData && (
              <p className="text-sm text-slate-500 mt-1">
                Demo listings shown — connect Supabase to see real ones
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing: any) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>
    </div>
  );
}
