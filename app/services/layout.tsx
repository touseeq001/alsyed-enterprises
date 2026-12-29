import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Services | Solar, CCTV, Networking & Electric Work Karachi",
  description:
    "Solar installation up to 150KW, CCTV, networking and electric work in Karachi and all over Pakistan. 15 years experience, homes, offices, shops and factories.",
};

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return children;
}