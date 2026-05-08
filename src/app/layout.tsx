import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Praveen Reddy School — Excellence in Every Learner",
  description: "Praveen Reddy School offers world-class education from Pre-Primary to Grade 12, nurturing future leaders with academic rigour, values, and holistic development.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
