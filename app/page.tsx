import { Icon } from "./icons";

export default function Home() {
  return (
    <header className="site-header">
      <span role="img" aria-label="Menu">
        <Icon name="menu" />
      </span>
      <span className="site-logo" role="img" aria-label="Mountaineer" />
      <span role="img" aria-label="Cart">
        <Icon name="cart" />
      </span>
    </header>
  );
}
