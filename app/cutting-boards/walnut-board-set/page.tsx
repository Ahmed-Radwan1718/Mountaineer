import type { Metadata } from "next";
import Image from "next/image";
import { AddToCart } from "../../cart";
import { Icon } from "../../icons";
import { boardSet, priceLabel } from "../../products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `${boardSet.name} · ${boardSet.edition} | Mountaineer`,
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

export default function WalnutBoardSet() {
  return (
    <main className={styles.product}>
      <Image
        className={styles.media}
        src={boardSet.image}
        alt={boardSet.alt}
        width={1920}
        height={1920}
        loading="eager"
        fetchPriority="high"
        unoptimized
      />
      <section className={styles.info} aria-labelledby="set-title">
        <p className={styles.edition}>{boardSet.edition}</p>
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
  );
}
