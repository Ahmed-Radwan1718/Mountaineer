"use client";

import Link from "next/link";
import { useRef } from "react";
import { Icon } from "./icons";

export function ProductMenu() {
  const menu = useRef<HTMLElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  function dismiss() {
    menu.current?.hidePopover();
  }

  return (
    <>
      <button className="menu-toggle" type="button" aria-label="Open menu" popoverTarget="product-menu">
        <Icon name="menu" />
      </button>
      <nav
        id="product-menu"
        className="drawer"
        aria-label="Products"
        popover="auto"
        ref={menu}
        onToggle={event => {
          if (event.newState === "open") close.current?.focus({ preventScroll: true });
        }}
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) dismiss();
        }}
      >
        <div className="menu-header">
          <button
            className="menu-toggle"
            type="button"
            ref={close}
            aria-label="Close menu"
            popoverTarget="product-menu"
            popoverTargetAction="hide"
          >
            <Icon name="close" />
          </button>
          <span className="site-logo" aria-hidden="true" />
        </div>
        <Link className="menu-product" href="/cutting-boards" onClick={dismiss}>
          Cutting boards <Icon name="right" />
        </Link>
        <button className="menu-product" type="button" aria-haspopup="dialog" popoverTarget="bowl-guide" onClick={dismiss}>
          Mixing bowls <Icon name="right" />
        </button>
      </nav>
    </>
  );
}
