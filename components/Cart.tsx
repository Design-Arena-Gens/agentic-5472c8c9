"use client";

import { Product } from "./ProductCard";

type CartItem = Product & { quantity: number };

export function Cart({
  items,
  onRemove,
  onCheckout,
  selectedDate,
  isSubmitting,
}: {
  items: CartItem[];
  onRemove: (id: string) => void;
  onCheckout: () => void;
  selectedDate?: string | null;
  isSubmitting: boolean;
}) {
  const totalCents = items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);
  return (
    <div className="section">
      <h3 style={{ marginTop: 0 }}>Your cart</h3>
      {items.length === 0 ? (
        <p className="small">Cart is empty.</p>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>${((item.priceCents * item.quantity) / 100).toFixed(2)}</td>
                  <td>
                    <button className="button" onClick={() => onRemove(item.id)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="total">
            <span>Total</span>
            <span>${(totalCents / 100).toFixed(2)}</span>
          </div>
          <p className="small" style={{ marginTop: 8 }}>
            Delivery date: {selectedDate ? selectedDate : "not selected"}
          </p>
          <div style={{ marginTop: 12 }}>
            <button className="button" disabled={isSubmitting || items.length === 0} onClick={onCheckout}>
              {isSubmitting ? "Placing order..." : "Checkout"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
