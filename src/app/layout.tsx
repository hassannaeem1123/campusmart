import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { SavedItemsProvider } from "@/components/saved-items-provider";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "CampusMart – Buy & sell on campus", template: "%s | CampusMart" },
  description: "A student marketplace for books, gadgets and more.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-2">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          <SavedItemsProvider>{children}</SavedItemsProvider>
        </main>
        <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
          © 2026 CampusMart · Built in CS554 Advanced Web Technologies
        </footer>
      </body>
    </html>
  );
}