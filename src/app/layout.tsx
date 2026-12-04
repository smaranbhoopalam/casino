import type { Metadata } from "next";
import "./globals.css";
import { ExperienceProvider } from "@/context/ExperienceContext";

export const metadata: Metadata = {
  title: "FEST CASINO NIGHT — The Campus Edition",
  description: "Step into the ultimate campus casino experience. Good company, great games, one unforgettable night.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ExperienceProvider>{children}</ExperienceProvider></body></html>;
}
