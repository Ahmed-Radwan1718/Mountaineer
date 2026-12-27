import type { Metadata } from "next";
import Image from "next/image";
import { AddToCart } from "../../cart";
import { Icon } from "../../icons";
import { boardSet, priceLabel } from "../../products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `${boardSet.name} | Mountaineer`,
  description: boardSet.description,
};

function SetDetails({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details>
      <summary>{title} <Icon name="plus" /></summary>
      <div className={styles.detailBody}>{children}</div>
    </details>
  );
}

export default function WalnutBoardSet() {
  return (
    <main className={styles.product}>
      <figure className={styles.media}>
        <Image
          src={boardSet.image}
          alt={boardSet.alt}
          width={1920}
          height={1920}
          loading="eager"
          fetchPriority="high"
          unoptimized
        />
        <figcaption>
          Rendered in 3D from our original designs. <span>No generative AI used.</span>
        </figcaption>
      </figure>
      <section className={styles.info} aria-labelledby="set-title">
        <h1 id="set-title">Walnut <em>cutting boards</em></h1>
        <p className={styles.price}>{priceLabel(boardSet.price)}</p>
        <p className={styles.description}>{boardSet.description}</p>
        <fieldset className={styles.options} aria-label="Choose boards">
          {["Small", "Large", "Both"].map((option) => (
            <label key={option}>
              <input type="radio" name="boards" value={option} defaultChecked={option === "Both"} />
              {option}
            </label>
          ))}
        </fieldset>
        <AddToCart />
        <div className={styles.details}>
          <SetDetails title="What’s included">
            <ul>
              <li>Small board</li>
              <li>Large board</li>
            </ul>
          </SetDetails>
          <SetDetails title="Material">
            <p>{boardSet.material}</p>
          </SetDetails>
          <SetDetails title="Product details">
            {/* CAD volumes × 609 kg/m³ (AHEC American walnut at 12% moisture), rounded to 0.1 kg. */}
            <table aria-label="Board dimensions and estimated weights">
              <thead>
                <tr>
                  <th scope="col">Board</th>
                  <th scope="col">Dimensions</th>
                  <th scope="col">Est. weight</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Small</th>
                  <td>30 × 20 × 2 cm</td>
                  <td>0.7 kg</td>
                </tr>
                <tr>
                  <th scope="row">Large</th>
                  <td>45 × 30 × 3 cm</td>
                  <td>2.3 kg</td>
                </tr>
              </tbody>
            </table>
          </SetDetails>
        </div>
      </section>
    </main>
  );
}
