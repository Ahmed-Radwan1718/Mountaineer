import type { Metadata } from "next";
import { AddToCart } from "../cart";
import { Icon } from "../icons";
import { MixingBowlsGuide } from "../product-guide";
import { boardSet, priceLabel } from "../products";
import { SiteHeader } from "../site-header";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `${boardSet.name} · Set of 2 | Mountaineer`,
  description: boardSet.description,
};

function SetDetails({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details>
      <summary>{title} <Icon name="plus" /></summary>
      {children}
    </details>
  );
}

export default function CuttingBoards() {
  return (
    <div className="story">
      <SiteHeader />
      <main className={styles.product}>
        <div className={styles.media} role="img" aria-label="Image of the walnut cutting board set coming soon">
          <span className="site-logo" aria-hidden="true" />
          <span>Image coming soon</span>
        </div>
        <section className={styles.info} aria-labelledby="set-title">
          <p className={styles.edition}>Set of 2</p>
          <h1 id="set-title">Walnut <em>cutting boards</em></h1>
          <p className={styles.price}>{priceLabel(boardSet.price)}</p>
          <p className={styles.description}>{boardSet.description}</p>
          <AddToCart />
          <div className={styles.details}>
            <SetDetails title="What’s included">
              <dl>
                <dt>Small board</dt>
                <dd>For mincing garlic, slicing a lemon or making a sandwich.</dd>
                <dt>Large board</dt>
                <dd>For chopping vegetables for the week or carving a roast.</dd>
              </dl>
            </SetDetails>
            <SetDetails title="Material">
              <p>{boardSet.material}. The grain and shade vary naturally from one board to the next.</p>
            </SetDetails>
            <SetDetails title="Care &amp; replacement">
              <p>Wash by hand with warm, soapy water and dry upright. Keep both boards out of the dishwasher.</p>
              <p>Replace a board when it becomes heavily worn or develops grooves that are difficult to clean.</p>
            </SetDetails>
          </div>
        </section>
      </main>
      <MixingBowlsGuide />
    </div>
  );
}
