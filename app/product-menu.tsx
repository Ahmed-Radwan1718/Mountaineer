"use client";

import { useRef } from "react";
import { Icon } from "./icons";

export function ProductMenu() {
  const menu = useRef<HTMLElement>(null);

  function dismiss() {
    if (menu.current?.matches(":popover-open")) menu.current.hidePopover();
  }

  return (
    <div
      className="menu"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) dismiss();
      }}
    >
      <button className="menu-toggle" type="button" aria-label="Menu" popoverTarget="product-menu">
        <Icon name="menu" />
        <Icon name="close" />
      </button>
      <nav id="product-menu" aria-label="Products" popover="auto" ref={menu}>
        <button className="menu-product" type="button" aria-haspopup="dialog" popoverTarget="board-guide" onClick={dismiss}>
          Cutting boards <Icon name="right" />
        </button>
        <button className="menu-product" type="button" aria-haspopup="dialog" popoverTarget="bowl-guide" onClick={dismiss}>
          Mixing bowls <Icon name="right" />
        </button>
      </nav>
    </div>
  );
}
