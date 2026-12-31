"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useCart } from "../cart";
import { Icon } from "../icons";
import { boardSet, priceLabel } from "../products";
import styles from "./page.module.css";

const deliveryFee = 50;

function OrderSummary() {
  const { count, subtotal, open } = useCart();

  return (
    <aside className={styles.summary} aria-labelledby="summary-title">
      <div className={styles.row}>
        <h2 id="summary-title">Order summary</h2>
        <button type="button" onClick={open} aria-haspopup="dialog">Edit cart</button>
      </div>
      <div className={styles.item}>
        <Image src={boardSet.thumbnail} alt="" width={88} height={88} unoptimized />
        <div>
          <h3>{boardSet.name}</h3>
          <p>{boardSet.edition} · {count} × {priceLabel(boardSet.price)}</p>
        </div>
      </div>
      <dl aria-live="polite" aria-atomic="true">
        <div className={styles.row}>
          <dt>Subtotal</dt>
          <dd>{priceLabel(subtotal)}</dd>
        </div>
        <div className={styles.row}>
          <dt>Delivery in Egypt</dt>
          <dd>{priceLabel(deliveryFee)}</dd>
        </div>
        <div className={`${styles.row} ${styles.total}`}>
          <dt>Total</dt>
          <dd>{priceLabel(subtotal + deliveryFee)}</dd>
        </div>
      </dl>
    </aside>
  );
}

function DeliveryForm() {
  const [details, setDetails] = useState<FormData | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  function show(next: FormData | null) {
    setDetails(next);
    heading.current?.focus();
  }

  function value(name: string) {
    return details?.get(name)?.toString().trim();
  }

  return (
    <section className={styles.details} aria-labelledby="details-title">
      <h2 id="details-title" ref={heading} tabIndex={-1}>
        {details ? "Review your details" : "Contact"}
      </h2>
      <form
        hidden={!!details}
        onSubmit={event => {
          event.preventDefault();
          show(new FormData(event.currentTarget));
        }}
      >
        <div className={styles.fields}>
          <label>
            Full name
            <input name="name" autoComplete="name" required pattern=".*\S.*" />
          </label>
          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              pattern="\+?([ \(\)\-]*\p{Nd}){7,15} *"
              title="Enter 7 to 15 digits, with an optional + at the start."
            />
          </label>
          <label className={styles.wide}>
            Email address (optional)
            <input name="email" type="email" autoComplete="email" />
          </label>
        </div>
        <h2>Delivery address</h2>
        <div className={styles.fields}>
          <label>
            Governorate
            <input name="governorate" autoComplete="address-level1" required pattern=".*\S.*" />
          </label>
          <label>
            City or district
            <input name="city" autoComplete="address-level2" required pattern=".*\S.*" />
          </label>
          <label className={styles.wide}>
            Building and street
            <input name="street" autoComplete="address-line1" required pattern=".*\S.*" />
          </label>
          <label className={styles.wide}>
            Apartment or floor (optional)
            <input name="apartment" autoComplete="address-line2" />
          </label>
        </div>
        <button type="submit" className="board-action">Review order <Icon name="right" /></button>
        <p className={styles.note}>Preview only. Your details stay on this page.</p>
      </form>
      {details && (
        <div className={styles.review}>
          <p>{value("name")}<br />{value("phone")}</p>
          {value("email") && <p>{value("email")}</p>}
          <h2>Delivery address</h2>
          <p>
            {value("street")}<br />
            {value("apartment") && <>{value("apartment")}<br /></>}
            {value("city")}, {value("governorate")}, Egypt
          </p>
          <button type="button" className="board-action" onClick={() => show(null)}>
            <Icon name="left" /> Edit details
          </button>
          <p className={styles.note} role="status">Online ordering is unavailable. No order has been placed.</p>
        </div>
      )}
    </section>
  );
}

export function Checkout() {
  const { count, ready } = useCart();
  if (!ready) return <p role="status">Loading cart…</p>;
  if (!count) {
    return (
      <div className={styles.empty}>
        <p>Your cart is empty.</p>
        <Link href="/#products" className="board-action">Explore products <Icon name="right" /></Link>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <OrderSummary />
      <DeliveryForm />
    </div>
  );
}
