import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Household Operations",
  description: "Private household maid scheduling and task management system"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
