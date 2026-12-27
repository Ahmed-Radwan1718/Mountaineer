import type { Metadata } from "next";
import { CartProvider } from "./cart";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mountaineer | Kitchenware",
  description: "Explore Mountaineer cutting boards and mixing bowls.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><CartProvider>{children}</CartProvider></body>
    </html>
  );
}
