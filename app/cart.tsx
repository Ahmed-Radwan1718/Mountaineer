"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { boardSet, priceLabel } from "./products";
import styles from "./cart.module.css";

type Cart = {
  count: number;
  subtotal: number;
  ready: boolean;
  open: () => void;
  add: (sets: number) => void;
};

const CartContext = createContext<Cart | null>(null);
const storageKey = `mountaineer.cart.${boardSet.id}`;

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("CartProvider is missing");
  return cart;
}

function Quantity({ value, change }: { value: number; change: (next: number) => void }) {
  return (
    <div className={styles.quantity} role="group" aria-label="Number of sets">
      <button type="button" disabled={value <= 1} aria-label="Decrease sets" onClick={() => change(value - 1)}>
        <Icon name="minus" />
      </button>
      <output aria-label="Sets">{value}</output>
      <button type="button" aria-label="Increase sets" onClick={() => change(value + 1)}>
        <Icon name="plus" />
      </button>
    </div>
  );
}

export function AddToCart() {
  const { add } = useCart();
  const [sets, setSets] = useState(1);

  return (
    <div className={styles.purchase}>
      <Quantity value={sets} change={setSets} />
      <button
        type="button"
        className="board-action"
        aria-haspopup="dialog"
        onClick={() => {
          add(sets);
          setSets(1);
        }}
      >
        Add to cart
        <Icon name="cart" />
      </button>
    </div>
  );
}

export function CartButton() {
  const { count, open } = useCart();
  return (
    <button
      type="button"
      className={styles.trigger}
      aria-label={count ? `Cart, ${count} ${count === 1 ? "set" : "sets"}` : "Cart"}
      aria-haspopup="dialog"
      onClick={open}
    >
      <Icon name="cart" />
      {count > 0 && <span aria-hidden="true">{count}</span>}
    </button>
  );
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);
  const subtotal = count * boardSet.price;

  useEffect(() => {
    function load() {
      try {
        const sets = Number(localStorage.getItem(storageKey));
        setCount(Number.isSafeInteger(sets) && sets > 0 ? sets : 0);
      } catch {
        // Keep the in-memory cart when browser storage is unavailable.
      }
    }
    load();
    setReady(true);
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);

  function update(sets: number) {
    setCount(sets);
    try {
      if (sets) localStorage.setItem(storageKey, String(sets));
      else localStorage.removeItem(storageKey);
    } catch {
      // The cart can still be used for this visit.
    }
  }

  function open() {
    panel.current?.showModal();
  }

  function close() {
    panel.current?.close();
  }

  function add(sets: number) {
    update(count + sets);
    open();
  }

  return (
    <CartContext.Provider value={{ count, subtotal, ready, open, add }}>
      {children}
      <dialog ref={panel} className={`story drawer ${styles.panel}`} closedby="any" aria-labelledby="cart-title">
        <div className={styles.heading}>
          <h2 id="cart-title">Your cart</h2>
          <button type="button" onClick={close} aria-label="Close cart">
            <Icon name="close" />
          </button>
        </div>
        {count === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <div className={styles.line}>
              <Link className={styles.product} href={boardSet.href} onClick={close}>
                <Image src={boardSet.thumbnail} alt="" width={88} height={88} unoptimized />
                <div>
                  <span>{boardSet.name}</span>
                  <p>{boardSet.edition} · {priceLabel(boardSet.price)} per set</p>
                </div>
              </Link>
              <div className={styles.controls}>
                <Quantity value={count} change={update} />
                <button type="button" className={styles.remove} onClick={() => update(0)}>Remove</button>
              </div>
            </div>
            <p className={styles.subtotal} aria-live="polite">
              Subtotal <span>{priceLabel(subtotal)}</span>
            </p>
            <Link className="board-action" href="/checkout" onClick={close}>Checkout</Link>
          </>
        )}
      </dialog>
    </CartContext.Provider>
  );
}
