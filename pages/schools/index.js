import { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";
import SchoolCard from "@/components/ui/SchoolCard";
import { schools } from "@/data/schools";

const schoolsPerPage = 12;

export default function SchoolsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const filteredSchools = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return schools;

    return schools.filter((school) =>
      [school.id, school.name, school.location].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query),
      ),
    );
  }, [searchQuery]);
  const totalPages = Math.ceil(filteredSchools.length / schoolsPerPage);
  const paginatedSchools = filteredSchools.slice(
    (currentPage - 1) * schoolsPerPage,
    currentPage * schoolsPerPage,
  );

  return (
    <>
      <Head>
        <title>Schools & Institutes | Ventionz</title>
        <meta
          name="description"
          content="Discover registered schools and educational institutes in Swat, Pakistan using Ventionz service desk solution."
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

          <SectionHeading
            eyebrow="Educational Institutions"
            title="Schools and colleges in Swat"
            description="Browse through registered schools and educational institutes that are transforming their student and parent support experience with Ventionz."
          />

          <h1 className="mt-8 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            {schools.length.toLocaleString()} Registered Schools and Colleges
            Directory
          </h1>

          <div className="mt-6">
            <label
              htmlFor="school-search"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Search schools and colleges
            </label>
            <input
              id="school-search"
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by ID, name, or location"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-(--brand) focus:ring-2 focus:ring-(--brand)/20"
            />
          </div>

          {filteredSchools.length > 0 ? (
            <>
              <p className="mt-5 text-sm text-slate-600" aria-live="polite">
                Showing{" "}
                {(currentPage - 1) * schoolsPerPage + 1}–
                {Math.min(
                  currentPage * schoolsPerPage,
                  filteredSchools.length,
                )}{" "}
                of {filteredSchools.length.toLocaleString()} schools and
                colleges
              </p>
              <div
                className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {paginatedSchools.map((school) => (
                  <div key={school.id}>
                    <SchoolCard school={school} />
                  </div>
                ))}
              </div>

              {totalPages > 1 && (
                <nav
                  className="mt-8 flex items-center justify-center gap-4"
                  aria-label="School directory pages"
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
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
              <h2 className="text-lg font-semibold text-slate-900">
                No matching schools or colleges
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Try another ID, name, or location.
              </p>
            </div>
          )}

          <div className="mt-16 rounded-3xl border border-slate-200 bg-linear-to-br from-slate-50 to-slate-100 p-8 text-center md:p-12">
            <h2 className="text-2xl font-bold text-slate-900">
              Is Your School Not Listed?
            </h2>
            <p className="mt-3 text-slate-600">
              Register your educational institution with Ventionz today and
              start managing student and parent inquiries more efficiently.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <Link
                href="/signup"
                className="inline-flex rounded-xl bg-(--brand) px-6 py-3 font-medium text-white transition hover:bg-(--brand-deep)"
              >
                Register Your School
              </Link>
              <Link
                href="/contact"
                className="inline-flex rounded-xl border border-slate-300 px-6 py-3 font-medium text-slate-900 transition hover:bg-white"
              >
                Schedule a Demo
              </Link>
            </div>
          </div>
        </main>
      </SiteLayout>
    </>
  );
}
