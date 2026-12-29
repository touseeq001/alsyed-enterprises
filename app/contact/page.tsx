import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";

export const metadata = {
 title: "Contact | ALSYED ENTERPRISES Karachi",
  description:
   "Contact ALSYED ENTERPRISES in Karachi for solar, CCTV, networking and electric work. Open 10am to 10pm, working all over Pakistan."};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <Contact />
      <Footer />
    </main>
  );
}
