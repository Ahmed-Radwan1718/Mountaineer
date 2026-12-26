const paths = {
  menu: "M2 5h20M2 12h20M2 19h20",
  cart: "M1.5 3h3l2.6 12a1.5 1.5 0 0 0 1.5 1.2h10M5.3 6.5h16.8l-2 6.5H6.7M10 20a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 1 1 2.5 0M19 20a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 1 1 2.5 0",
  bag: "M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 1 1 8 0v3",
  plus: "M4 12h16M12 4v16",
  minus: "M4 12h16",
  close: "m5 5 14 14M5 19 19 5",
  right: "M3 12h18m-7-7 7 7-7 7",
  left: "M21 12H3m7-7-7 7 7 7",
  diagonal: "M5 19 19 5M6 5h13v13",
  expand: "M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

