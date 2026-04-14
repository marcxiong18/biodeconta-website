import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Biodeconta | Glove Integrity Testing & Bio Decontamination Solutions",
  description:
    "Biodeconta Innovation Tech Inc. is a Canadian leader in bio decontamination solutions for sterile environments, offering glove integrity testing and H2O2 vapor decontamination systems.",
  keywords: [
    "bio decontamination",
    "glove integrity testing",
    "VHP generator",
    "biosafety",
    "sterile environment",
    "H2O2 decontamination",
  ],
  metadataBase: new URL("https://biodeconta.ca"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-gray-50" style={{ fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}>
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
