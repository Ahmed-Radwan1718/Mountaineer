import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cuttingBoards, priceLabel } from "../products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Cutting boards | Mountaineer",
  description: "Explore Mountaineer cutting boards, including the two-piece solid walnut set.",
};

export default function CuttingBoards() {
  return (
    <main className={styles.collection}>
      <h1>Cutting <em>boards</em></h1>
      <ul className={styles.grid}>
        {cuttingBoards.map((product) => (
          <li key={product.id}>
            <Link className={styles.card} href={product.href}>
              <Image
                className={styles.photo}
                src={product.thumbnail}
                alt=""
                width={864}
                height={864}
                unoptimized
              />
              <h2>{product.name}</h2>
              <p>
                {priceLabel(product.price)}
                {product.edition && <span> · {product.edition}</span>}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
