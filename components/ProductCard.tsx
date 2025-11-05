"use client";

export type Product = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
};

export function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <span className="price">${(product.priceCents / 100).toFixed(2)}</span>
        <button className="button" onClick={() => onAdd(product)}>Add to cart</button>
      </div>
    </div>
  );
}
