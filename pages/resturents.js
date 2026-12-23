import { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";
import { resturents } from "@/data/resturents";

const resturentsPerPage = 12;

function ResturentCard({ resturent }) {
  const details = [
    ["Category", resturent.category],
    ["Location", resturent.location],
    [
      "Rating",
      resturent.rating != null
        ? `${resturent.rating} / 5 (${resturent.reviewCount ?? 0} reviews)`
        : null,
    ],
    [
      "Phone number",
      resturent.phoneNumber ? (
        <a
          href={`tel:${resturent.phoneNumber}`}
          className="text-(--brand) hover:underline"
        >
          {resturent.phoneNumber}
        </a>
      ) : null,
    ],
    ["Website", resturent.websiteListed ? "Listed on business profile" : null],
  ];

  return (
    <article className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_20px_55px_-30px_rgba(15,23,42,0.35)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {resturent.name || "Restaurant name not provided"}
          </h2>
          <p className="mt-1 text-sm font-medium text-(--brand)">
            {resturent.category || "Category not provided"}
          </p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          {resturent.verified ? "Verified" : "Verification not provided"}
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
        href={resturent.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex rounded-xl bg-(--brand) px-4 py-2.5 text-sm font-medium text-white transition hover:bg-(--brand-deep)"
      >
        View restaurant profile
      </a>
    </article>
  );
}

export default function ResturentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const filteredResturents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return resturents;

    return resturents.filter((resturent) =>
      [
        resturent.name,
        resturent.category,
        resturent.location,
        resturent.phoneNumber,
      ].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query),
      ),
    );
  }, [searchQuery]);
  const totalPages = Math.ceil(filteredResturents.length / resturentsPerPage);
  const paginatedResturents = filteredResturents.slice(
    (currentPage - 1) * resturentsPerPage,
    currentPage * resturentsPerPage,
  );

  return (
    <>
      <Head>
        <title>Resturents - Food Delivery | Ventionz</title>
        <meta
          name="description"
          content="Browse verified restaurants, cafes, bakeries, and food businesses across Swat Valley."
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
            {resturents.length.toLocaleString()} - Restaurant &amp; Food Directory
          </h1>

          <div className="mt-4">
            <SectionHeading
              eyebrow="Restaurants & Cafes"
              title="Find food in Swat"
              description="Browse restaurant categories, locations, ratings, contact details, and verified business profiles across Swat Valley."
            />
          </div>

          {resturents.length > 0 && (
            <div className="mt-6">
              <label
                htmlFor="resturent-search"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Search restaurants and cafes
              </label>
              <input
                id="resturent-search"
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by name, category, location, or phone"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-(--brand) focus:ring-2 focus:ring-(--brand)/20"
              />
            </div>
          )}

          {resturents.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-[0_20px_55px_-35px_rgba(15,23,42,0.35)]">
              <h2 className="text-lg font-semibold text-slate-900">
                Restaurant listings are coming soon
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                There are no restaurant profiles to display yet. Listings will
                appear here once restaurant information has been added.
              </p>
            </div>
          ) : filteredResturents.length > 0 ? (
            <>
              <p className="mt-5 text-sm text-slate-600" aria-live="polite">
                Showing{" "}
                {(currentPage - 1) * resturentsPerPage + 1}–
                {Math.min(
                  currentPage * resturentsPerPage,
                  filteredResturents.length,
                )}{" "}
                of {filteredResturents.length.toLocaleString()} restaurants
              </p>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                {paginatedResturents.map((resturent) => (
                  <ResturentCard
                    key={resturent.profileUrl}
                    resturent={resturent}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <nav
                  className="mt-8 flex items-center justify-center gap-4"
                  aria-label="Restaurant directory pages"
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
                No matching restaurants
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                Try another name, category, location, or phone number.
              </p>
            </div>
          )}
        </main>
      </SiteLayout>
    </>
  );
}
