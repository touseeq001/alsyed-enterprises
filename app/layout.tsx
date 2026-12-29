import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ALSYED ENTERPRISES | Solar, CCTV, Networking & Electric Work in Karachi",
  description: "15 years experience. Solar installation up to 150KW, CCTV, networking and electric work for homes, offices, shops and factories in Karachi and all over Pakistan. Open 10am to 10pm.",
  verification: { google: "uH66yRnNHGl0uCxCGUvjJzDNxJXE4kQn6qzcZTjtvh0" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} min-h-full bg-slate-950 text-slate-100`}>
        {children}
      </body>
    </html>
  );
}
