import Link from "next/link";
import { Search, Home, MapPin } from "lucide-react";

export default function BuyerSection() {
  return (
    <div className="max-w-6xl mx-auto text-center">

      <h2 className="text-3xl md:text-4xl font-semibold text-[var(--foreground)]">
        Find Your Perfect Property
      </h2>

      <p className="text-[var(--muted)] mt-3 mb-10 max-w-2xl mx-auto">
        Explore verified MLS listings across Canada. Whether you want to buy your dream home or find a rental, we make the process simple and transparent.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        {/* BUY CARD */}
        <Link
          href="/search"
          className="premium-card p-6 hover:shadow-lg transition group text-left"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-lg bg-[var(--primary-light)] text-white">
              <Home size={22} />
            </div>

            <h3 className="text-xl font-semibold">
              Buy a Property
            </h3>
          </div>

          <p className="text-[var(--muted)] mb-4">
            Browse houses, condos, and apartments available for sale across major Canadian cities.
          </p>

          <span className="btn-primary inline-flex items-center gap-2">
            Start Buying <Search size={16} />
          </span>
        </Link>


        {/* RENT CARD */}
        <Link
          href="/search"
          className="premium-card p-6 hover:shadow-lg transition group text-left"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-lg bg-[var(--secondary)] text-white">
              <MapPin size={22} />
            </div>

            <h3 className="text-xl font-semibold">
              Rent a Property
            </h3>
          </div>

          <p className="text-[var(--muted)] mb-4">
            Find apartments and homes for rent with flexible terms and verified listings.
          </p>

          <span className="btn-secondary inline-flex items-center gap-2">
            Explore Rentals <Search size={16} />
          </span>
        </Link>

      </div>

      {/* TRUST LINE */}
      <div className="mt-10 text-sm text-[var(--muted)]">
        Verified listings • Transparent process • Canada-wide coverage
      </div>

    </div>
  );
}
