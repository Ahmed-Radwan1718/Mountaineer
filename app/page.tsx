import Image from "next/image";
import { Icon } from "./icons";
import Slideshow from "./slideshow";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <span role="img" aria-label="Menu">
          <Icon name="menu" />
        </span>
        <Image
          src="/mountaineer.svg"
          alt="Mountaineer"
          width={468}
          height={185}
          unoptimized
          loading="eager"
        />
        <span role="img" aria-label="Cart">
          <Icon name="cart" />
        </span>
      </header>
      <main>
        <Slideshow />
      </main>
    </>
  );
}
