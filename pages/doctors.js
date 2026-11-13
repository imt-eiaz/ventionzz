import { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import SiteLayout from "@/components/layout/SiteLayout";
import SectionHeading from "@/components/ui/SectionHeading";
import { doctors } from "@/data/doctors";

const doctorsPerPage = 12;

function DoctorCard({ doctor }) {
  const profileHref = doctor.profileUrl
    ? /^https?:\/\//i.test(doctor.profileUrl)
      ? doctor.profileUrl
      : `https://${doctor.profileUrl}`
    : null;
  const details = [
    ["Hospital / clinic", doctor.hospitalOrClinic],
    ["Specialty", doctor.specialty],
    ["Education / qualifications", doctor.educationQualifications],
    ["PMDC registration number", doctor.pmdcRegistrationNumber],
    [
      "Clinic days",
      Array.isArray(doctor.clinicDays)
        ? doctor.clinicDays.join(", ")
        : doctor.clinicDays,
    ],
    ["Clinic timings", doctor.clinicTimings],
    [
      "Phone number",
      doctor.phoneNumber ? (
        <a
          href={`tel:${doctor.phoneNumber}`}
          className="text-(--brand) hover:underline"
        >
          {doctor.phoneNumber}
        </a>
      ) : null,
    ],
    ["Assistant name", doctor.assistantName],
    ["Day off", doctor.dayOff],
  ];

  return (
    <article className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_20px_55px_-30px_rgba(15,23,42,0.35)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {doctor.name || "Doctor name not provided"}
          </h2>
          <p className="mt-1 text-sm font-medium text-(--brand)">
            {doctor.specialty || "Specialty not provided"}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            doctor.pmdcVerified === true
              ? "bg-emerald-100 text-emerald-800"
              : doctor.pmdcVerified === false
                ? "bg-amber-100 text-amber-800"
                : "bg-slate-100 text-slate-600"
          }`}
        >
          PMDC{" "}
          {doctor.pmdcVerified === true
            ? "Verified"
            : doctor.pmdcVerified === false
              ? "Not verified"
              : "status not provided"}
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

      <div className="mt-6">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Areas of expertise
        </h3>
        {doctor.areasOfExpertise?.length ? (
          <ul className="mt-2 flex flex-wrap gap-2">
            {doctor.areasOfExpertise.map((area) => (
              <li
                key={area}
                className="rounded-full bg-(--soft-accent) px-3 py-1 text-xs font-medium text-(--brand-deep)"
              >
                {area}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-sm text-slate-700">Not provided</p>
        )}
      </div>

      {profileHref ? (
        <a
          href={profileHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-xl bg-(--brand) px-4 py-2.5 text-sm font-medium text-white transition hover:bg-(--brand-deep)"
        >
          View doctor profile
        </a>
      ) : (
        <p className="mt-6 text-sm text-slate-500">Profile URL not provided</p>
      )}
    </article>
  );
}

export default function DoctorsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const filteredDoctors = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return doctors;

    return doctors.filter((doctor) => {
      const searchableFields = [
        doctor.name,
        doctor.specialty,
        doctor.pmdcRegistrationNumber,
        doctor.assistantName,
        ...(Array.isArray(doctor.areasOfExpertise)
          ? doctor.areasOfExpertise
          : [doctor.areasOfExpertise]),
      ];

      return searchableFields.some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query),
      );
    });
  }, [searchQuery]);
  const totalPages = Math.ceil(filteredDoctors.length / doctorsPerPage);
  const paginatedDoctors = filteredDoctors.slice(
    (currentPage - 1) * doctorsPerPage,
    currentPage * doctorsPerPage,
  );

  return (
    <>
      <Head>
        <title>Doctors | Ventionz</title>
        <meta
          name="description"
          content="Browse doctor profiles, specialties, clinic details, and PMDC verification information."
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
            {doctors.length.toLocaleString()} Registered Doctors Directory
          </h1>

          <div className="mt-4">
            <SectionHeading
              eyebrow="Medical Directory"
              title="Find a doctor"
              description="Browse doctor specialties, clinic information, contact details, and PMDC verification status."
            />
          </div>

          {doctors.length > 0 && (
            <div className="mt-6">
              <label
                htmlFor="doctor-search"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Search doctors
              </label>
              <input
                id="doctor-search"
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by name, specialty, PMDC number, assistant, or expertise"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-(--brand) focus:ring-2 focus:ring-(--brand)/20"
              />
            </div>
          )}

          {doctors.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-[0_20px_55px_-35px_rgba(15,23,42,0.35)]">
              <h2 className="text-lg font-semibold text-slate-900">
                Doctor listings are coming soon
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                There are no doctor profiles to display yet. Listings will
                appear here once doctor information has been added.
              </p>
            </div>
          ) : filteredDoctors.length > 0 ? (
            <>
              <p className="mt-5 text-sm text-slate-600" aria-live="polite">
                Showing{" "}
                {(currentPage - 1) * doctorsPerPage + 1}–
                {Math.min(currentPage * doctorsPerPage, filteredDoctors.length)}{" "}
                of {filteredDoctors.length.toLocaleString()} doctors
              </p>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                {paginatedDoctors.map((doctor, index) => (
                  <DoctorCard
                    key={`${doctor.pmdcRegistrationNumber || doctor.name}-${index}`}
                    doctor={doctor}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <nav
                  className="mt-8 flex items-center justify-center gap-4"
                  aria-label="Doctor directory pages"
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
                No matching doctors
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                Try another name, specialty, PMDC registration number,
                assistant name, or area of expertise.
              </p>
            </div>
          )}
        </main>
      </SiteLayout>
    </>
  );
}
