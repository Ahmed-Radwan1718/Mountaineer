import type { Metadata } from "next";
import { MixingBowlsGuide } from "../product-guide";
import { SiteHeader } from "../site-header";
import { Checkout } from "./checkout";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Checkout | Mountaineer",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="story">
      <SiteHeader />
      <main className={styles.page}>
        <h1>Checkout</h1>
        <Checkout />
      </main>
      <MixingBowlsGuide />
    </div>
  );
}
