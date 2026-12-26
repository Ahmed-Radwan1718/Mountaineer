// Sample catalog for the homepage preview. Confirm prices and details before launch.
export const products = [
  {
    id: "board",
    name: "Walnut Cutting Board",
    material: "Solid walnut",
    price: 1500,
    image: "/board.webp",
    alt: "Walnut cutting board with a perimeter groove on a limestone counter",
    description: "A generous surface for everyday prep, with a carved groove to catch juices as you slice.",
    detail: "Rounded corners and a softly bevelled edge frame the natural grain of the walnut.",
    care: "Hand wash and dry upright. Keep out of the dishwasher.",
  },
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
