"use client";

import { useEffect, useMemo, useState } from "react";
import { ProductCard, type Product } from "../components/ProductCard";
import { Cart } from "../components/Cart";
import { DatePicker } from "../components/DatePicker";

type CartItem = Product & { quantity: number };

const PRODUCTS: Product[] = [
  { id: "p1", name: "Aurora Mug", description: "Ceramic mug, 350ml", priceCents: 1599 },
  { id: "p2", name: "Nebula Tee", description: "Soft cotton T-shirt", priceCents: 2499 },
  { id: "p3", name: "Stellar Hoodie", description: "Cozy fleece hoodie", priceCents: 4999 },
  { id: "p4", name: "Cosmic Cap", description: "Adjustable brim cap", priceCents: 1899 }
];

const CART_KEY = "agentic.cart.v1";
const DATE_KEY = "agentic.deliveryDate.v1";

export default function Page() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryDate, setDeliveryDate] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const totalCents = useMemo(() => cart.reduce((s, i) => s + i.priceCents * i.quantity, 0), [cart]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) setCart(JSON.parse(raw));
      const d = localStorage.getItem(DATE_KEY);
      if (d) setDeliveryDate(d);
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      if (deliveryDate) localStorage.setItem(DATE_KEY, deliveryDate);
      else localStorage.removeItem(DATE_KEY);
    } catch {}
  }, [deliveryDate]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) => (p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p));
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => setCart((prev) => prev.filter((p) => p.id !== id));

  const checkout = async () => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart, deliveryDate }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to place order");
      alert(`Order placed! ID: ${data.orderId}`);
      setCart([]);
    } catch (e: any) {
      alert(e?.message || "Checkout failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="brand">Agentic Shop</div>
        <div className="small">Total: ${(totalCents / 100).toFixed(2)}</div>
      </div>

      <div className="grid">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={addToCart} />
        ))}
      </div>

      <DatePicker value={deliveryDate} onChange={setDeliveryDate} />

      <Cart
        items={cart}
        onRemove={removeFromCart}
        onCheckout={checkout}
        selectedDate={deliveryDate}
        isSubmitting={submitting}
      />

      <div className="footer">
        <span>Built for Vercel deployment. </span>
        <a className="link" href="https://vercel.com" target="_blank" rel="noreferrer">Learn more</a>
      </div>
    </div>
  );
}
