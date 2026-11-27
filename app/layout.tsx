import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Halilu Khalfan Khamis | ICT Instructor & Full-Stack Developer",
  description:
    "Portfolio of Halilu Khalfan Khamis, an ICT instructor, technical support practitioner, and full-stack web developer based in Wawi, Chake Chake, Pemba, Tanzania.",
  openGraph: {
    title: "Halilu Khalfan Khamis | Portfolio",
    description:
      "ICT instruction, technical support, and full-stack web development in Wawi, Chake Chake, Pemba.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
