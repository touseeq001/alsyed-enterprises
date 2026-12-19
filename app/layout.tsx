import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ALSYED ENTERPRISES - Solar, Networking, CCTV & IT Services",
  description: "ALSYED Enterprises provides comprehensive business solutions including solar installation, networking solutions, CCTV systems, and IT services for modern enterprises.",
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
