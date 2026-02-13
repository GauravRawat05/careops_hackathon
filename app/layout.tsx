import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CareOps Platform - Unified Operations for Service Businesses",
  description: "Manage leads, bookings, forms, inbox, and inventory all in one place. The unified operations platform for service-based businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

