import Image from "next/image";
import { Icon } from "./icons";

export default function Home() {
  return (
    <div className="home">
      <header className="site-header">
        <span role="img" aria-label="Menu">
          <Icon name="menu" />
        </span>
        <span className="site-logo" role="img" aria-label="Mountaineer" />
        <span role="img" aria-label="Cart">
          <Icon name="cart" />
        </span>
      </header>

      <main className="board-hero">
        <div className="hero-copy">
          <p className="board-label">Walnut cutting boards</p>
          <h1>For a clove <em>or a crowd.</em></h1>
          <button className="board-action" type="button" popoverTarget="board-guide">
            Explore the boards
            <Icon name="right" />
          </button>
        </div>

        <Image
          className="board-render"
          src="/boards/walnut-pair.webp"
          alt="A small walnut cutting board stacked at an angle on a larger one, both with curved ends."
          width={2100}
          height={1701}
          sizes="(max-width: 510px) 100vw, (max-width: 759px) 510px, (max-width: 1800px) 61vw, 1098px"
          loading="eager"
          fetchPriority="high"
        />

        <div id="board-guide" popover="auto" role="dialog" aria-labelledby="guide-title">
          <button
            className="guide-close"
            type="button"
            aria-label="Close board guide"
            popoverTarget="board-guide"
            popoverTargetAction="hide"
          >
            <Icon name="close" />
          </button>
          <h2 id="guide-title">Which board fits?</h2>
          <dl>
            <dt>Small board</dt>
            <dd>For mincing garlic, slicing a lemon or making a sandwich.</dd>
            <dt>Large board</dt>
            <dd>For chopping vegetables for the week or carving a roast.</dd>
          </dl>
        </div>
      </main>
    </div>
  );
}
