"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import { apiFetch } from "@/app/lib/api";

interface ServiceItem {
  _id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  pricing: string;
  features: string[];
}

interface ReviewItem {
  _id: string;
  service: string;
  rating: number;
  comment: string;
  customer: { name: string };
}

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get("category");
if (cat) setSelectedCategory(cat);
    const loadServices = async () => {
      try {
        const [servicesData, reviewsData] = await Promise.all([
          apiFetch("/api/services"),
          apiFetch("/api/reviews"),
        ]);
        setServices(servicesData.services || []);
        setReviews(reviewsData.reviews || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load services");
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-400">Our Services</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Professional service categories for every project</h1>
          <p className="mt-6 text-lg text-slate-400">From solar installations to networking and security systems, ALSYED offers reliable delivery with transparent pricing and expert support.</p>
        </div>

  <div className="mt-16">
  {loading && <p className="text-slate-400">Loading services...</p>}
  {error && <p className="text-red-400">{error}</p>}

  {!loading &&
    [...new Set(services.map((s) => s.category))].filter((category) => !selectedCategory || category === selectedCategory).map((category) => (
      <div key={category} className="mt-16">
        <h2 className="text-center text-3xl font-semibold text-white">
          {category}
        </h2>
        <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-sky-400" />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services
            .filter((service) => service.category === category)
            .map((service) => (
              <article
                key={service._id}
                className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 shadow-xl"
              >
                {service.image && (
                  <img
                    src={service.image}
                    alt={service.title}
                    className="mb-6 h-56 w-full rounded-3xl object-cover"
                  />
                )}

                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sky-500/10 px-3 py-1 text-sm font-medium text-sky-300">
                    {service.category}
                  </span>
                  {service.pricing ? (
                    <span className="text-sm text-amber-400">
                      {service.pricing}
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-6 text-2xl font-semibold text-white">
                  {service.title}
                </h2>
                <p className="mt-4 text-sm text-slate-400">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2 text-sm text-slate-300">
                  {service.features?.slice(0, 4).map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="text-sky-400">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex gap-3">
                  <Link
                    href="/contact"
                    className="flex flex-1 items-center justify-center whitespace-nowrap rounded-full bg-sky-500 px-2 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                  >
                    Request Service
                  </Link>
                  <Link
                    href="/profile"
                    className="flex flex-1 items-center justify-center whitespace-nowrap rounded-full border border-slate-700 px-3 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400"
                  >
                    Track Request
                  </Link>
                </div>
              </article>
            ))}
        </div>
      </div>
    ))}
</div>

        <div className="mt-16 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-400">Client reviews</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Approved feedback from satisfied clients</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {reviews.map((review) => (
              <div key={review._id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                <p className="text-sm font-semibold text-white">{review.service}</p>
                <p className="mt-3 text-sm text-slate-400">“{review.comment}”</p>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                  <span>{review.customer?.name || 'Verified client'}</span>
                  <span className="text-amber-400">{'★'.repeat(review.rating)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
