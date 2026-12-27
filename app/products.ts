export const boardSet = {
  id: "walnut-board-set",
  href: "/cutting-boards/walnut-board-set",
  name: "Walnut cutting boards",
  edition: "Set of 2",
  image: "/boards/walnut-set.webp",
  thumbnail: "/boards/walnut-set-card.webp",
  alt: "Two walnut cutting boards stacked at an angle, with a sprig of rosemary and a small dish of salt.",
  material: "American black walnut",
  price: 3000, // Temporary price in EGP for the complete set.
  description: "One small board and one large, both in solid walnut. The curved ends make them easy to lift from the counter.",
};

export const cuttingBoards = [boardSet];

export const products = [
  ...cuttingBoards,
  // Sample catalog entry. Confirm price and details before launch.
  {
    id: "bowls",
    name: "Mixing Bowls",
    material: "Stainless steel",
    price: 1200,
    image: "/bowls.webp",
    alt: "Three brushed stainless steel mixing bowls nested together",
    description: "Three bowls for whisking, mixing and serving, nested together to save shelf space.",
    detail: "Each bowl has a rolled rim for grip and a brushed steel finish.",
    care: "Wash with a soft sponge and dry before stacking.",
  },
];

export function priceLabel(amount: number) {
  return amount.toLocaleString("en-US") + " EGP";
}
