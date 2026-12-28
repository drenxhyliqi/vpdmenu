import type { Price } from "@/data/menu";

/** 3.5 → "3,50 €" */
const euro = (amount: number) => `${amount.toFixed(2).replace(".", ",")} €`;

export function DishPrice({ price }: { price: Price }) {
  if (price === null) return <span className="price price-unknown">Pyesni kamarierin</span>;
  if (typeof price === "number") return <span className="price">{euro(price)}</span>;
  if ("from" in price) {
    return (
      <span className="price">
        {euro(price.from).replace(" €", "")} – {euro(price.to)}
      </span>
    );
  }
  return (
    <span className="price price-sizes">
      <span>
        <small>E mesme</small> {euro(price.medium)}
      </span>
      <span>
        <small>E madhe</small> {euro(price.large)}
      </span>
    </span>
  );
}
