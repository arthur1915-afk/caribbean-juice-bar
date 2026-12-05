"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../../components/cart-provider";
import CartLink from "../../components/cart-link";

const BUSINESS_EMAIL = "juicebarcaribbean@gmail.com";
const WHATSAPP_NUMBER = "601111456022"; // Caribbean Juice Bar WhatsApp, Malaysia (+60)

export default function CartPage() {
  const { items, subtotal, setQuantity, removeItem, clearCart, hydrated } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);\n  const [saving, setSaving] = useState(false);

  async function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!items.length) { setError("Your bag is empty. Add something delicious first."); return; }
    if (!name.trim() || !phone.trim() || !pickup) { setError("Please complete your name, phone number and preferred collection time."); return; }
    setSaving(true);\n    let orderNumber: number | null = null;\n    try {\n      const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, phone, pickup, notes, items }) });\n      const result = await response.json();\n      if (!response.ok) { setError(result.error || "We could not save your order request."); setSaving(false); return; }\n      orderNumber = result.order?.order_number ?? null;\n    } catch { setError("We could not connect to the order system. Please try again."); setSaving(false); return; }\n    const orderLines = items.map(item => `• ${item.qty} × ${item.name} — RM ${(item.price * item.qty).toFixed(2)}`).join("\n");
    const message = [
      "CARIBBEAN JUICE BAR — ORDER REQUEST",\n      ...(orderNumber ? [`Order number: #${orderNumber}`] : []),
      "",
      `Name: ${name.trim()}`,
      `Contact: ${phone.trim()}`,
      `Preferred collection time: ${pickup}`,
      "",
      "ORDER",
      orderLines,
      "",
      `Items subtotal: RM ${subtotal.toFixed(2)}`,
      "Please confirm availability, final total and payment arrangements.",
      notes.trim() ? `Notes: ${notes.trim()}` : ""
    ].filter(Boolean).join("\n");
    const subject = encodeURIComponent("Caribbean Juice Bar order request");
    const body = encodeURIComponent(message);
    if (WHATSAPP_NUMBER) {
      window.open(`https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, "")}?text=${body}`, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
    }
    setSent(true);\n    setSaving(false);
  }

  return <main className="cart-page">
    <header className="site-header">
      <Link href="/" className="wordmark"><span className="logo-lockup"><span className="logo-palm">♧</span><span className="logo-script">Caribbean</span><span className="logo-subtitle">JUICE BAR</span></span></Link>
      <nav><Link href="/#story">Our story</Link><Link href="/menu">Menu</Link><Link href="/#boutique">Boutique</Link><Link href="/#visit">Find us</Link></nav>
      <div className="header-actions"><CartLink/></div>
    </header>
    <section className="cart-hero"><span className="kicker">MADE FRESH, JUST FOR YOU</span><h1>Your <em>bag.</em></h1><p>Put together a little island pick-me-up.</p></section>
    {!hydrated ? <div className="cart-loading">Loading your bag…</div> : items.length === 0 ? <section className="empty-cart"><ShoppingBag size={35}/><h2>Your bag is taking a little break.</h2><p>Explore the menu and add something fresh.</p><Link className="button button-dark" href="/menu">Explore the menu <ArrowRight size={16}/></Link></section> :
    <section className="cart-layout">
      <div className="cart-items">
        <div className="cart-section-heading"><h2>Your selection</h2><span>{items.reduce((n,item)=>n+item.qty,0)} items</span></div>
        {items.map(item=><article className="cart-item" key={item.id}>
          <div className="cart-item-art"><span>✳</span></div>
          <div className="cart-item-copy"><small>{item.category}</small><h3>{item.name}</h3><strong>RM {item.price.toFixed(2)}</strong>
            <div className="quantity-control"><button aria-label={`Remove one ${item.name}`} onClick={()=>setQuantity(item.id,item.qty-1)}><Minus size={13}/></button><span>{item.qty}</span><button aria-label={`Add one ${item.name}`} onClick={()=>setQuantity(item.id,item.qty+1)}><Plus size={13}/></button><button className="remove-item" onClick={()=>removeItem(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={14}/></button></div>
          </div><strong className="cart-line-total">RM {(item.price*item.qty).toFixed(2)}</strong>
        </article>)}
        <Link className="continue-shopping" href="/menu"><ArrowLeft size={14}/> Continue browsing</Link>
      </div>
      <aside className="checkout-card">
        <div className="cart-section-heading"><h2>Collection details</h2></div>
        <form onSubmit={submitOrder}>
          <label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Name for the order" required/></label>
          <label>Mobile number<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+60…" type="tel" required/></label>
          <label>Preferred collection time<input value={pickup} onChange={e=>setPickup(e.target.value)} type="datetime-local" required/></label>
          <label>Anything we should know? <span className="optional-label">Optional</span><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Allergies, preferences or order notes" rows={3}/></label>
          <div className="subtotal-row"><span>Items subtotal</span><strong>RM {subtotal.toFixed(2)}</strong></div>
          <p className="checkout-note">This sends an order request, not a confirmed booking. The team will confirm item availability, any applicable charges, collection time and payment arrangements.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          {sent && <p className="form-success" role="status">Your order request has been saved as #${orderNumber ?? ""}. Please send the prepared WhatsApp message to notify the team.</p>}
          <button className="button button-dark checkout-submit" type="submit">{saving ? "Saving order…" : "Send order request"} <ArrowRight size={16}/></button>
          <p className="checkout-channel">Your order is saved to the staff dashboard first. WhatsApp then opens so you can send the order to the team.</p>
        </form>
      </aside>
    </section>}
    <footer className="footer"><Link href="/" className="wordmark footer-mark"><span className="logo-lockup"><span className="logo-palm">♧</span><span className="logo-script">Caribbean</span><span className="logo-subtitle">JUICE BAR</span></span></Link><p>Slow down. Fuel up. Enjoy the moment.</p><div className="footer-links"><a href={`mailto:${BUSINESS_EMAIL}`}>Email us</a></div><small>© {new Date().getFullYear()} Caribbean Juice Bar · Sandy Beach, Puteri Harbour</small></footer>
  </main>;
}
