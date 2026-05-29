import type { Metadata } from "next";
import "./globals.css";
import { AppStateProvider } from "@/context/AppState";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ClearPoints — Fly business class on the points you already have",
  description:
    "ClearPoints finds business and first class award flights and shows you exactly how to book them with your credit card points.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppStateProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </AppStateProvider>
      </body>
    </html>
  );
}
