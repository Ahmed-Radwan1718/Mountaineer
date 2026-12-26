"use client";

import { useLayoutEffect, useRef } from "react";

function ease(start: number, end: number, value: number) {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function animateStory(root: HTMLElement) {
  const get = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const stage = get(".stage");
  const hero = get(".home");
  const boards = get(".hero-boards");
  const standard = get(".standard");
  const pillars = [...root.querySelectorAll<HTMLElement>(".pillar")];
  const steps = [...root.querySelectorAll<HTMLButtonElement>(".steps button")];
  const products = get("#products");
  const shelf = get(".shelf");
  const destination = get(".product-image");
  const stops = [0.26, 0.47, 0.69];
  const controller = new AbortController();
  const { signal } = controller;
  let frame = 0;
  let distance = 0;
  let current = -1;
  let moveBoards: (enter: number, leave: number) => void;

  // The stage stays in the viewport. Only read layout on resize, including
  // changes to the hero's position as the local fonts finish loading.
  function measure() {
    const start = boards.getBoundingClientRect();
    const stageBox = stage.getBoundingClientRect();
    const detail = get(".detail").getBoundingClientRect();
    const end = destination.getBoundingClientRect();
    const shelfBox = shelf.getBoundingClientRect();
    const x = start.left + start.width / 2;
    const y = start.top - stageBox.top + start.height / 2;
    const dx = detail.left + detail.width / 2 - x;
    const dy = detail.top - stageBox.top + detail.height / 2 - y;
    const tx = end.left + end.width / 2 - x;
    const ty = end.top - shelfBox.top + end.height / 2 - y;
    const zoom = Math.max(1.32, detail.width / start.width * 1.35);
    distance = products.offsetTop;
    moveBoards = (enter, leave) => {
      const middle = enter - leave;
      const scale = 1 + (zoom - 1) * middle + (end.width / start.width - 1) * leave;
      const translate = `translate3d(${dx * middle + tx * leave}px,${dy * middle + ty * leave}px,0)`;
      boards.style.setProperty("--camera", `${translate} scale(${scale})`);
    };
    paint();
  }

  function paint() {
    frame = 0;
    const progress = Math.max(0, Math.min(1, window.scrollY / distance));
    const fade = ease(0, 0.095, progress);
    const reveal = ease(0.055, 0.2, progress) - ease(0.78, 0.94, progress);
    const text = ease(0.14, 0.21, progress) - ease(0.76, 0.83, progress);
    const closeup = ease(0.12, 0.21, progress) - ease(0.77, 0.86, progress);
    const grain = ease(0.32, 0.4, progress);
    const edge = ease(0.54, 0.62, progress);
    const active = edge >= 0.5 ? 2 : grain >= 0.5 ? 1 : 0;
    const landing = ease(0.86, 0.99, progress);

    hero.style.setProperty("--fade", String(fade));
    hero.inert = fade > 0.94;
    moveBoards(ease(0.02, 0.21, progress), ease(0.79, 0.99, progress));

    standard.inert = text < 0.1;
    standard.style.setProperty("--sweep", (1 - reveal) * 100 + "%");
    standard.style.setProperty("--text", String(text));
    // Hide covered images so the exit fades back to the pair in a single pass.
    const layers = [grain === 1 ? 0 : 1, edge === 1 ? 0 : grain, edge];
    pillars.forEach((pillar, index) => {
      const pan = ease(stops[index] - 0.16, stops[index] + 0.16, progress);
      pillar.style.setProperty("--photo", String(closeup * layers[index]));
      pillar.style.setProperty("--zoom", String(1.02 + 0.075 * pan));
      if (active !== current) {
        pillar.setAttribute("aria-hidden", String(index !== active));
        steps[index].setAttribute("aria-current", index === active ? "step" : "false");
      }
    });
    current = active;

    // Keep the real anchor in document flow so links and browser history
    // can skip the entire sequence. Bring the shelf up to meet the boards.
    shelf.inert = landing < 0.25;
    shelf.style.setProperty("--landing", String(landing));
    shelf.style.setProperty("--offset", landing ? window.scrollY - distance + "px" : "0px");
  }

  root.dataset.motion = "";
  measure();
  const observer = new ResizeObserver(measure);
  for (const element of [stage, boards, destination, get(".hero-copy")]) observer.observe(element);
  window.addEventListener("scroll", () => {
    if (!frame) frame = requestAnimationFrame(paint);
  }, { passive: true, signal });
  steps.forEach((step, i) => {
    step.addEventListener("click", () => {
      window.scrollTo({ top: distance * stops[i], behavior: "smooth" });
    }, { signal });
  });

  if (location.hash === "#products") products.scrollIntoView();
  return () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    delete root.dataset.motion;
    for (const element of [hero, standard, shelf, boards, ...pillars]) {
      element.inert = false;
      element.removeAttribute("style");
      element.removeAttribute("aria-hidden");
    }
    steps.forEach(step => step.removeAttribute("aria-current"));
  };
}

export function ScrollStory({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    // Short windows, reduced motion and the server HTML use the same static layout.
    const motion = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-height: 540px) and (min-width: 760px), " +
      "(prefers-reduced-motion: no-preference) and (min-height: 640px) and (max-width: 759px)"
    );
    let reset: (() => void) | undefined;
    function sync() {
      reset?.();
      reset = motion.matches ? animateStory(root.current!) : undefined;
    }
    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      reset?.();
    };
  }, []);

  return <main className="story" ref={root}>{children}</main>;
}
