import type { Metadata } from "next";
import Header from "@/components/header/Header";
import Footer from "@/components/shared/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rivas Pro Painting Inc. | East Bay painters",
  description:
    "Rivas Pro Painting Inc. is a painting company based in the East Bay, serving the entire Bay Area.",
  icons: {
    icon: "/icons/RivasProPaintingLogo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-primary-blue antialiased">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
