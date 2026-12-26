"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon, Wordmark } from "./icons";
import { priceLabel, products } from "./products";

type Panel = "menu" | "cart" | "details" | "photo";
type Cart = Record<string, number>;
const storageKey = "mountaineer.cart.v1";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [panel, setPanel] = useState<Panel>("menu");
  const [cart, setCart] = useState<Cart>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const product = products[index];
  const count = products.reduce((sum, item) => sum + (cart[item.id] ?? 0), 0);
  const subtotal = products.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
      const restored: Cart = {};
      for (const { id } of products) {
        if (Number.isSafeInteger(saved?.[id]) && saved[id] > 0) restored[id] = saved[id];
      }
      setCart(restored);
    } catch {
      // The cart still works in memory when storage is unavailable.
    }
  }, []);

  function changeQuantity(id: string, delta: number) {
    const updated = { ...cart, [id]: Math.max(0, (cart[id] ?? 0) + delta) };
    setCart(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {
      // Browsing with storage disabled.
    }
  }

  function open(next: Panel) {
    setPanel(next);
    dialog.current?.showModal();
  }

  function addProduct() {
    changeQuantity(product.id, 1);
    open("cart");
  }

  const titles = { menu: "Collection", cart: "Your cart", details: product.name, photo: product.name };

  return (
    <>
      <header>
        <button onClick={() => open("menu")} aria-label="Menu">
          <Icon name="menu" /><span>Menu</span>
        </button>
        <Wordmark />
        <button onClick={() => open("cart")} aria-label={`Cart (${count})`}>
          <Icon name="bag" /><span>Cart</span> ({count})
        </button>
      </header>

      <main aria-label="Kitchenware collection">
        <div className="scene">
          <Image key={product.id} data-product={product.id} src={product.image} alt={product.alt}
            fill unoptimized loading="eager" fetchPriority="high" />
          <button className="circle expand" aria-label="Enlarge photo" onClick={() => open("photo")}>
            <Icon name="expand" />
          </button>
        </div>
        <section className="product">
          <div aria-live="polite" aria-atomic="true">
            <p className="eyebrow">{product.material}</p>
            <h1>{product.name}</h1>
            <p className="description">{product.description}</p>
            <p className="price">{priceLabel(product.price)}</p>
          </div>
          <div className="actions">
            <button className="primary" onClick={addProduct}>Add to cart <Icon name="plus" /></button>
            <button className="view-details" onClick={() => open("details")}>View details <Icon name="diagonal" /></button>
          </div>
        </section>
        <nav aria-label="Browse products">
          <button className="circle" aria-label="Previous product"
            onClick={() => setIndex((index + products.length - 1) % products.length)}>
            <Icon name="left" />
          </button>
          <button className="circle" aria-label="Next product"
            onClick={() => setIndex((index + 1) % products.length)}>
            <Icon name="right" />
          </button>
          <div className="position">
            {String(index + 1).padStart(2, "0")}
            <span className="track">
              <span style={{ width: (100 / products.length) + "%", transform: `translateX(${index * 100}%)` }} />
            </span>
            {String(products.length).padStart(2, "0")}
          </div>
        </nav>
      </main>

      <dialog ref={dialog} className={panel} aria-label={titles[panel]}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="panel">
          <button className="circle close" aria-label="Close" onClick={() => dialog.current?.close()}>
            <Icon name="close" />
          </button>
          {panel !== "photo" && <h2>{titles[panel]}</h2>}
          {panel === "menu" && products.map((item, i) => (
            <button className="row" key={item.id} onClick={() => {
              setIndex(i);
              dialog.current?.close();
            }}>
              <Image src={item.image} alt="" width={84} height={76} unoptimized />
              {item.name} <Icon name="right" />
            </button>
          ))}
          {panel === "photo" && (
            <Image src={product.image} alt={product.alt} width={1672} height={941} unoptimized />
          )}
          {panel === "details" && (
            <>
              <Image src={product.image} alt={product.alt} width={540} height={304} unoptimized />
              <p>{product.detail}</p>
              <h3>Care</h3>
              <p>{product.care}</p>
              <button className="primary" onClick={addProduct}>Add to cart <span>{priceLabel(product.price)}</span></button>
            </>
          )}
          {panel === "cart" && (count === 0 ? <p>Your cart is empty.</p> : (
            <>
              {products.filter(item => cart[item.id] > 0).map(item => (
                <div className="row" key={item.id}>
                  <Image src={item.image} alt="" width={84} height={76} unoptimized />
                  <div>
                    <h3>{item.name}</h3>
                    <div className="quantity">
                      <button aria-label={`Decrease ${item.name} quantity`} onClick={() => changeQuantity(item.id, -1)}>
                        <Icon name="minus" />
                      </button>
                      {cart[item.id]}
                      <button aria-label={`Increase ${item.name} quantity`} onClick={() => changeQuantity(item.id, 1)}>
                        <Icon name="plus" />
                      </button>
                    </div>
                  </div>
                  <span>{priceLabel(item.price * cart[item.id])}</span>
                </div>
              ))}
              <div className="subtotal">Subtotal <span>{priceLabel(subtotal)}</span></div>
            </>
          ))}
          {panel === "cart" && (
            <button className="primary" onClick={() => dialog.current?.close()}>Continue shopping <Icon name="right" /></button>
          )}
        </div>
      </dialog>
    </>
  );
}
