import { NextResponse } from "next/server";

const services = [
  {
    id: 1,
    name: "Solar Installation",
    description: "Full solar design, installation, and maintenance for commercial and residential systems.",
  },
  {
    id: 2,
    name: "Networking",
    description: "Secure, scalable network infrastructure for businesses with expert configuration and support.",
  },
  {
    id: 3,
    name: "CCTV",
    description: "Advanced surveillance solutions with installation, monitoring, and analytics.",
  },
  {
    id: 4,
    name: "IT Support",
    description: "Reliable IT services including managed support, cybersecurity, and system optimization.",
  },
];

export async function GET() {
  return NextResponse.json({ services }, { status: 200 });
}
