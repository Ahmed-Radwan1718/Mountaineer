import Image from "next/image";
import { Icon } from "./icons";
import { ScrollStory } from "./scroll-story";

const pillars = [
  {
    name: "Practicality",
    view: "grip",
    alt: "The curved ends and rounded corners of two walnut boards.",
    copy: "The curved end gives you a comfortable grip when you lift the board to slide chopped vegetables into the pan.",
  },
  {
    name: "Material safety",
    view: "grain",
    alt: "The Mountaineer name engraved across the fine grain of the walnut.",
    copy: "We choose the surfaces that touch your food with care. Solid walnut for chopping, stainless steel for mixing.",
  },
  {
    name: "Longevity",
    view: "edge",
    alt: "A low side view of the solid walnut edges of both boards.",
    copy: "Hand wash your board and dry it upright. When knife marks become grooves you can no longer clean, it’s time to replace it.",
  },
];

function Boards({ hero = false }: { hero?: boolean }) {
  return (
    <Image
      className="board-render"
      src="/boards/walnut-pair.webp"
      alt={hero ? "Two walnut cutting boards with curved ends, stacked at an angle." : ""}
      width={2100}
      height={1701}
      unoptimized
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
    />
  );
}

function Hero() {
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
      <div className="board-hero">
        <div className="hero-copy">
          <h1>Non-toxic everyday <em>kitchenware</em></h1>
          <a className="board-action" href="#products">
            Explore products
            <Icon name="right" />
          </a>
        </div>
        <div className="hero-boards"><Boards hero /></div>
      </div>
    </div>
  );
}

function Standard() {
  return (
    <section className="standard" aria-labelledby="standard-title">
      <h2 id="standard-title">The Mountaineer Standard</h2>
      {pillars.map(({ name, view, alt, copy }) => (
        <article key={view} className="pillar" id={view}>
          <div className="detail">
            <Image
              src={`/boards/${view}.webp`}
              width={1600}
              height={1600}
              alt={alt}
              unoptimized
              fetchPriority="low"
            />
          </div>
          <div className="explanation">
            <h3>{name}</h3>
            <p>{copy}</p>
          </div>
        </article>
      ))}
      <nav className="steps" aria-label="The Mountaineer Standard">
        {pillars.map(({ name, view }, index) => (
          <button key={view} type="button" aria-label={name} aria-controls={view}>
            0{index + 1}
          </button>
        ))}
      </nav>
      <a className="to-products" href="#products">
        Explore products <Icon name="right" />
      </a>
    </section>
  );
}

function MixingBowls() {
  // Follow the outer rim of the existing photograph so the cream shows through.
  return (
    <svg className="bowl-render" viewBox="370 35 542 446" aria-hidden="true">
      <defs>
        <clipPath id="bowl-outline">
          <path d="M379 194 C379 111 498 44 646 44 C790 44 904 114 904 201
            C904 221 898 237 892 254 C873 316 848 366 804 408
            C764 447 711 472 640 472 C565 472 512 449 469 404
            C417 350 379 267 379 194Z" />
        </clipPath>
      </defs>
      <image href="/bowls.webp" width="1000" height="563" clipPath="url(#bowl-outline)" />
    </svg>
  );
}

function Collection() {
  return (
    <section id="products" tabIndex={-1} aria-labelledby="collection-title">
      <div className="shelf">
        <h2 id="collection-title">The <em>collection</em></h2>
        <div className="products">
          <button type="button" popoverTarget="board-guide">
            <span className="product-image"><Boards /></span>
            <span className="product-name">Walnut cutting boards <Icon name="diagonal" /></span>
          </button>
          <button type="button" popoverTarget="bowl-guide">
            <span className="product-image"><MixingBowls /></span>
            <span className="product-name">Mixing bowls <Icon name="diagonal" /></span>
          </button>
        </div>
      </div>
    </section>
  );
}

function Guide({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="guide" popover="auto" role="dialog" aria-labelledby={`${id}-title`}>
      <button
        className="guide-close"
        type="button"
        aria-label="Close guide"
        popoverTarget={id}
        popoverTargetAction="hide"
      >
        <Icon name="close" />
      </button>
      <h2 id={`${id}-title`}>{title}</h2>
      <dl>{children}</dl>
    </div>
  );
}

export default function Home() {
  return (
    <ScrollStory>
      <div className="stage">
        <Hero />
        <Standard />
      </div>
      <Collection />
      <Guide id="board-guide" title="Which board fits?">
        <dt>Small board</dt>
        <dd>For mincing garlic, slicing a lemon or making a sandwich.</dd>
        <dt>Large board</dt>
        <dd>For chopping vegetables for the week or carving a roast.</dd>
      </Guide>
      <Guide id="bowl-guide" title="Mixing bowls">
        <dt>Stainless steel</dt>
        <dd>Whisk a dressing, mix a batter or toss a salad. The bowls nest together to save shelf space.</dd>
        <dt>Care</dt>
        <dd>Wash with a soft sponge and dry before stacking.</dd>
      </Guide>
    </ScrollStory>
  );
}
