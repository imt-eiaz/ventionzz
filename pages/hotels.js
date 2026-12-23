import { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";
import { hotels } from "@/data/hotels";

const hotelsPerPage = 12;

function HotelCard({ hotel }) {
  const details = [
    ["Type", hotel.category],
    ["Location", hotel.location],
    [
      "Rating",
      hotel.rating != null
        ? `${hotel.rating} / 5 (${hotel.reviewCount ?? 0} reviews)`
        : null,
    ],
    [
      "Phone number",
      hotel.phoneNumber ? (
        <a
          href={`tel:${hotel.phoneNumber}`}
          className="text-(--brand) hover:underline"
        >
          {hotel.phoneNumber}
        </a>
      ) : null,
    ],
    ["Website", hotel.websiteListed ? "Listed on business profile" : null],
  ];

  return (
    <article className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_20px_55px_-30px_rgba(15,23,42,0.35)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {hotel.name || "Hotel name not provided"}
          </h2>
          <p className="mt-1 text-sm font-medium text-(--brand)">
            {hotel.category || "Type not provided"}
          </p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          {hotel.verified ? "Verified" : "Verification not provided"}
        </span>
      </div>

      <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {label}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-700">
              {value || "Not provided"}
            </dd>
          </div>
        ))}
      </dl>

      <a
        href={hotel.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex rounded-xl bg-(--brand) px-4 py-2.5 text-sm font-medium text-white transition hover:bg-(--brand-deep)"
      >
        View hotel profile
      </a>
    </article>
  );
}

export default function HotelsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const filteredHotels = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return hotels;

    return hotels.filter((hotel) =>
      [hotel.name, hotel.category, hotel.location, hotel.phoneNumber].some(
        (value) =>
          String(value ?? "")
            .toLowerCase()
            .includes(query),
      ),
    );
  }, [searchQuery]);
  const totalPages = Math.ceil(filteredHotels.length / hotelsPerPage);
  const paginatedHotels = filteredHotels.slice(
    (currentPage - 1) * hotelsPerPage,
    currentPage * hotelsPerPage,
  );

  return (
    <>
      <Head>
        <title>Hotels - Hospitality | Ventionz</title>
        <meta
          name="description"
          content="Browse verified hotels, resorts, guest houses, and homestays across Swat Valley."
        />
      </Head>
      <SiteLayout>
        <main className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-(--brand) hover:underline"
            >
              ← Back to Home
            </Link>
          </div>

          <h1 className="mt-8 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            {hotels.length.toLocaleString()} - Hotels &amp; Stays Directory
          </h1>

          <div className="mt-4">
            <SectionHeading
              eyebrow="Hotels & Stays"
              title="Find a place to stay in Swat"
              description="Browse hotel types, locations, ratings, contact details, and verified business profiles across Swat Valley."
            />
          </div>

          {hotels.length > 0 && (
            <div className="mt-6">
              <label
                htmlFor="hotel-search"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Search hotels and stays
              </label>
              <input
                id="hotel-search"
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by name, type, location, or phone"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-(--brand) focus:ring-2 focus:ring-(--brand)/20"
              />
            </div>
          )}

          {hotels.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-[0_20px_55px_-35px_rgba(15,23,42,0.35)]">
              <h2 className="text-lg font-semibold text-slate-900">
                Hotel listings are coming soon
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                There are no hotel profiles to display yet. Listings will
                appear here once hotel information has been added.
              </p>
            </div>
          ) : filteredHotels.length > 0 ? (
            <>
              <p className="mt-5 text-sm text-slate-600" aria-live="polite">
                Showing{" "}
                {(currentPage - 1) * hotelsPerPage + 1}–
                {Math.min(currentPage * hotelsPerPage, filteredHotels.length)}{" "}
                of {filteredHotels.length.toLocaleString()} hotels and stays
              </p>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                {paginatedHotels.map((hotel) => (
                  <HotelCard key={hotel.profileUrl} hotel={hotel} />
                ))}
              </div>

              {totalPages > 1 && (
                <nav
                  className="mt-8 flex items-center justify-center gap-4"
                  aria-label="Hotel directory pages"
                >
                  <button
                    type="button"
                    onClick={() => setCurrentPage((page) => page - 1)}
                    disabled={currentPage === 1}
                    className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-(--brand) hover:text-(--brand) disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-slate-600" aria-live="polite">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage((page) => page + 1)}
                    disabled={currentPage === totalPages}
                    className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-(--brand) hover:text-(--brand) disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-[0_20px_55px_-35px_rgba(15,23,42,0.35)]">
              <h2 className="text-lg font-semibold text-slate-900">
                No matching hotels or stays
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                Try another name, type, location, or phone number.
              </p>
            </div>
          )}
        </main>
      </SiteLayout>
    </>
  );
}
