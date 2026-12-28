import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <section id="home" className="flex flex-col items-center justify-center text-center pt-4 pb-12 px-6">
        <h1 className="text-4xl md:text-7xl font-black tracking-[2px] md:tracking-[6px] uppercase text-white">
          <span className="text-yellow-400">ALSYED</span>
                  <span className="text-white"> ENTERPRISES</span>
        </h1>

        <p className="mt-6 text-lg text-gray-300 max-w-2xl">
          Professional Solar Installation, Networking, CCTV &
          IT Solutions for homes and businesses.
        </p>

        <div className="mt-8 flex gap-4">

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-sky-500 px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Get Quote
          </a>

          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-full bg-sky-500 px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            All Categories
          </a>

        </div>
      </section>

      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer/>
    </main>
  );
}
