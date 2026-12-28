import Link from "next/link";

type Listing = {
  id: string;
  title: string;
  price_per_day: number;
  price_per_hour?: number | null;
  city: string;
  country?: string;
  category: string;
  images?: string[];
  instant_book?: boolean;
};

export default function ListingCard({ listing }: { listing: Listing }) {
  const image = listing.images && listing.images.length > 0
    ? listing.images[0]
    : null;

  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition"
    >
      <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={listing.title}
            className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400 text-sm">
            No photo yet
          </div>
        )}
        {listing.instant_book && (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-800">
            Instant book
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-slate-900 line-clamp-1 group-hover:text-slate-700">
            {listing.title}
          </h3>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          {listing.city}{listing.country ? `, ${listing.country}` : ""}
        </p>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="font-semibold text-slate-900">
            ${listing.price_per_day}
          </span>
          <span className="text-sm text-slate-500">/ day</span>
          {listing.price_per_hour && (
            <span className="text-sm text-slate-400 ml-2">
              · ${listing.price_per_hour}/hr
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
