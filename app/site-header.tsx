import Link from "next/link";
import { CartButton } from "./cart";
import { ProductMenu } from "./product-menu";

export function SiteHeader() {
  return (
    <header className="site-header">
      <ProductMenu />
      <Link className="site-logo" href="/" aria-label="Mountaineer home" />
      <CartButton />
    </header>
  );
}
