import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScanVault — Marketplace for 3D Landmark Scans",
  description: "Buy and sell professional 3D scans of historical sites, buildings, and landmarks for VR, AR, games, and architecture."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f056e091-7d49-4023-a42e-2e3c74cc3b74"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
