import Link from "next/link";
import { Icon } from "./icons";
import { MixingBowlsGuide } from "./product-guide";
import { boardSet } from "./products";
import { SiteHeader } from "./site-header";
import styles from "./page.module.css";

function Hero() {
  return (
    <div className={styles.hero}>
      <div>
        <h1>Non-toxic everyday <em>kitchenware.</em></h1>
        <a className="board-action" href="#products">
          Explore products <Icon name="right" />
        </a>
      </div>
      <div className={styles.photo} aria-hidden="true" />
    </div>
  );
}

function Category({ name, material }: { name: string; material: string }) {
  return (
    <>
      <span className={styles.photo} aria-hidden="true" />
      <span className={styles.productInfo}>
        <span className={styles.name}>{name}</span>
        <span className={styles.material}>{material}</span>
        <span className={styles.explore}>Explore <Icon name="right" /></span>
      </span>
    </>
  );
}

function Collection() {
  return (
    <section id="products" className={styles.collection} tabIndex={-1} aria-labelledby="collection-title">
      <h2 id="collection-title">The <em>collection</em></h2>
      <div className={styles.categories}>
        <Link href="/cutting-boards">
          <Category name="Cutting boards" material={boardSet.material} />
        </Link>
        <button type="button" aria-haspopup="dialog" popoverTarget="bowl-guide">
          <Category name="Mixing bowls" material="Stainless steel" />
        </button>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className={styles.philosophy} aria-labelledby="philosophy-title">
      <h2 id="philosophy-title">What matters in a <em>kitchen.</em></h2>
      <div className={styles.pillars}>
        <div>
          <h3>Practicality</h3>
          <p>How it feels to use, every day.</p>
        </div>
        <div>
          <h3>Material safety</h3>
          <p>What comes into contact with your food.</p>
        </div>
        <div>
          <h3>Longevity</h3>
          <p>How well it holds up over time.</p>
        </div>
      </div>
    </section>
  );
}

function CloseUp() {
  return (
    <section className={styles.detail} aria-labelledby="detail-title">
      <div className={styles.photo} aria-hidden="true" />
      <div className={styles.caption}>
        <h2 id="detail-title">A closer <em>look</em></h2>
        <p>The curve at the end of each walnut board gives your fingers room to lift it from the counter.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.brand}>
          <span className="site-logo" aria-hidden="true" />
          Mountaineer
        </div>
        <nav aria-label="Footer">
          <Link href="/cutting-boards">Cutting boards</Link>
          <button type="button" aria-haspopup="dialog" popoverTarget="bowl-guide">Mixing bowls</button>
        </nav>
        <small>© {new Date().getFullYear()} Mountaineer. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="story">
      <SiteHeader />
      <main className={styles.home}>
        <Hero />
        <Collection />
        <Philosophy />
        <CloseUp />
      </main>
      <Footer />
      <MixingBowlsGuide />
    </div>
  );
}
