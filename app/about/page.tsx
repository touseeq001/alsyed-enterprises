import About from "@/app/components/About";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";

export const metadata = {
 title: "About Us | ALSYED ENTERPRISES Karachi",
 description: "15 years experience in solar, CCTV, networking and electric work. Team based in Karachi, working all over Pakistan for homes, offices, shops and factories.",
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
