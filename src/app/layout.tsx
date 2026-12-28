import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "BorrowIt Rentals | Rent Almost Anything",
  description:
    "Peer-to-peer rental marketplace. Rent cars, tools, equipment, bikes, and more from people near you or worldwide.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 bg-white mt-16">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <div className="flex flex-col sm:flex-row justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white font-bold">
                    B
                  </div>
                  <span className="font-semibold text-lg">BorrowIt Rentals</span>
                </div>
                <p className="text-sm text-slate-500 max-w-xs">
                  Rent almost anything from real people. Safe, simple, and worldwide.
                </p>
              </div>
              <div className="flex gap-10 text-sm">
                <div>
                  <p className="font-medium mb-2">Platform</p>
                  <ul className="space-y-1 text-slate-500">
                    <li>
                      <a href="/list-item" className="hover:text-slate-900">
                        List an item
                      </a>
                    </li>
                    <li>
                      <a href="/dashboard" className="hover:text-slate-900">
                        Dashboard
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} BorrowIt Rentals
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
