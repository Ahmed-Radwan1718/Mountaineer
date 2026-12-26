const paths = {
  menu: "M2 8h20M2 16h20",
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

export function Wordmark() {
  return (
    <a className="wordmark" href="/" aria-label="Mountaineer home">
      <svg aria-hidden="true" viewBox="87 14 226 70" fill="currentColor">
        <path d="M88 82 136 55 151 59 176 38 186 46 210 15 231 42 241 43 258 60 267 56 312 83 268 76 239 82 215 78 188 83 163 77 129 82Z" />
      </svg>
      Mountaineer
    </a>
  );
}
