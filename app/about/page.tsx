import About from "@/app/components/About";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";

export const metadata = {
  title: "About ALSYED ENTERPRISES",
  description:
    "Learn more about ALSYED Enterprises and our integrated solar, networking, CCTV, and IT service offerings.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <About />
      <Footer />
    </main>
  );
}
