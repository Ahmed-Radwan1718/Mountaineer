import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Icon } from "./icons";

export default function Home() {
  // Use the existing photo when the optional local CAD render is absent.
  const render = "/boards/walnut-pair.webp";
  const hasRender = existsSync(join(process.cwd(), "public", render));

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
          className={hasRender ? "board-render" : "board-photo"}
          src={hasRender ? render : "/slides/board-pair.png"}
          alt="Small and large walnut cutting boards with rounded edges and a curved end"
          width={hasRender ? 2100 : 1510}
          height={hasRender ? 1701 : 1041}
          sizes="(max-width: 759px) 100vw, (max-width: 1800px) 61vw, 1098px"
          unoptimized={hasRender}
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
