'use client';

import { useEffect, useState } from 'react';

interface Service {
  _id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  pricing: string;
}

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch('/api/services');
        if (!res.ok) {
          throw new Error('Failed to load services');
        }
        const data = await res.json();
        setServices(data.services || []);
      } catch (err) {
        console.error('Failed to fetch services:', err);
        setError('Unable to load services at this time.');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <section id="services" className="bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Our Services</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Business-Grade Solar, Networking, CCTV & IT
          </h2>
          <p className="text-base leading-7 text-slate-300">
            ALSYED Enterprises combines advanced solar solutions, secure network design, smart CCTV systems, and trusted IT support to keep your business running efficiently.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {loading && (
            <div className="col-span-full rounded-3xl border border-slate-800 bg-slate-900/80 p-8 text-center text-slate-400">
              Loading services...
            </div>
          )}
          {error && (
            <div className="col-span-full rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center text-red-200">
              {error}
            </div>
          )}
          {!loading && !error && services.map((service, index) => (
            <article key={service._id || index}onClick={() => window.location.href = `/services?category=${encodeURIComponent(service.description?.toLowerCase().includes("solar") ? "Solar" : service.description?.toLowerCase().includes("network") ? "IT & Networking" : service.description?.toLowerCase().includes("surveillance") ? "CCTV Camera" : "IT & Networking")}`} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl transition hover:-translate-y-1 hover:border-sky-400">
             {true && (
  <img
src={service.image || (service.description?.toLowerCase().includes("solar") ? "/solar.JPG" : service.description?.toLowerCase().includes("network") ? "/networking.JPG" : service.description?.toLowerCase().includes("surveillance") ? "/cctv camera.JPG" : "/it.JPG")}    alt={service.title}
    className="h-40 w-full rounded-2xl object-cover"
  />
)}
<h3 className="mt-6 text-xl font-semibold text-white">{service.title || (service.description?.toLowerCase().includes("solar") ? "Solar" : service.description?.toLowerCase().includes("network") ? "Networking" : service.description?.toLowerCase().includes("surveillance") ? "CCTV Camera" : "IT & Networking")}</h3>              <p className="mt-4 text-sm leading-7 text-slate-300">{service.description}</p>
              <div className="mt-6 inline-flex rounded-full border border-slate-800 bg-slate-950/80 px-4 py-2 text-sm text-slate-300">
                Trusted enterprise solution
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
