"use client";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./cart-provider";
export default function CartLink() {
  const { count, hydrated } = useCart();
  return <Link className="cart-link" href="/cart" aria-label={`Shopping bag, ${count} items`}>
    <ShoppingBag size={16}/><span>Bag</span><b>{hydrated ? count : 0}</b>
  </Link>;
}
