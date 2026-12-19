import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";

export const metadata = {
  title: "Contact ALSYED ENTERPRISES",
  description:
    "Reach out to ALSYED Enterprises for solar, networking, CCTV, and IT service inquiries.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <Contact />
      <Footer />
    </main>
  );
}
