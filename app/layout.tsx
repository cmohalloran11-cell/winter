import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Snow from "@/components/Snow";

export const metadata: Metadata = {
  title: "Winter — Esports",
  description:
    "Winter is a competitive esports organization fielding rosters in Fortnite, Rocket League, and Rainbow Six Siege.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="frost-bg min-h-screen">
        <Snow />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
