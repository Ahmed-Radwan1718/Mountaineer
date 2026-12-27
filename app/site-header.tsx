import { Icon } from "./icons";
import { ProductMenu } from "./product-menu";

export function SiteHeader() {
  return (
    <header className="site-header">
      <ProductMenu />
      <span className="site-logo" role="img" aria-label="Mountaineer" />
      <span role="img" aria-label="Cart">
        <Icon name="cart" />
      </span>
    </header>
  );
}
