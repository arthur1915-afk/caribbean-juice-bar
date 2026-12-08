"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../../components/cart-provider";
import CartLink from "../../components/cart-link";
import BrandLogo from "../../components/brand-logo";

const BUSINESS_EMAIL = "juicebarcaribbean@gmail.com";
const WHATSAPP_NUMBER = "601111456022"; // Caribbean Juice Bar WhatsApp, Malaysia (+60)

export default function CartPage() {
  const { items, subtotal, setQuantity, removeItem, clearCart, hydrated } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);
  const [orderNumber, setOrderNumber] = useState<number | null>(null);

  async function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!items.length) { setError("Your bag is empty. Add something delicious first."); return; }
    if (!name.trim() || !phone.trim() || !pickup) { setError("Please complete your name, phone number and preferred collection time."); return; }
    setSaving(true);
    const whatsappWindow = window.open("about:blank", "_blank");
    let savedOrderNumber: number | null = null;
    try {
      const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, phone, pickup, notes, items }) });
      const result = await response.json();
      if (!response.ok) { if(whatsappWindow) whatsappWindow.close(); setError(result.error || "We could not save your order request."); setSaving(false); return; }
      savedOrderNumber = result.order?.order_number ?? null;
      setOrderNumber(savedOrderNumber);
    } catch { if(whatsappWindow) whatsappWindow.close(); setError("We could not connect to the order system. Please try again."); setSaving(false); return; }
    const orderLines = items.map(item => `• ${item.qty} × ${item.name} — RM ${(item.price * item.qty).toFixed(2)}`).join("\n");
    const message = [
      "CARIBBEAN JUICE BAR — ORDER REQUEST",
      ...(savedOrderNumber ? [`Order number: #${savedOrderNumber}`] : []),
      "",
      `Name: ${name.trim()}`,
      `Contact: ${phone.trim()}`,
      `Preferred collection time: ${new Date(pickup).toLocaleString("en-MY",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kuala_Lumpur"})}`,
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
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, "")}?text=${body}`;
      if (whatsappWindow) whatsappWindow.location.href = whatsappUrl;
      else window.location.href = whatsappUrl;
    } else { if(whatsappWindow) whatsappWindow.close();
      window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
    }
    setSent(true);
    setSaving(false);
  }

  return <main className="cart-page">
    <header className="site-header">
      <Link href="/" className="wordmark"><BrandLogo/></Link>
      <nav><Link href="/#story">Our story</Link><Link href="/menu">Menu</Link><Link href="/#boutique">Boutique</Link><Link href="/#visit">Find us</Link></nav>
      <div className="header-actions"><CartLink/></div>
    </header>
    <section className="cart-hero cart-hero-premium"><span className="kicker">MADE FRESH, JUST FOR YOU</span><h1>Your <em>bag.</em></h1><p>One step closer to something delicious by the water.</p><div className="checkout-steps"><span className="active">01 <b>Your selection</b></span><i/><span>02 <b>Collection details</b></span><i/><span>03 <b>Send request</b></span></div></section>
    {!hydrated ? <div className="cart-loading">Loading your bag…</div> : items.length === 0 ? <section className="empty-cart"><ShoppingBag size={35}/><h2>Your bag is taking a little break.</h2><p>Explore the menu and add something fresh.</p><Link className="button button-dark" href="/menu">Explore the menu <ArrowRight size={16}/></Link></section> :
    <section className="cart-layout">
      <div className="cart-items">
        <div className="cart-section-heading"><h2>Your selection</h2><span>{items.reduce((n,item)=>n+item.qty,0)} items</span></div>
        {items.map(item=><article className="cart-item" key={item.id}>
          <div className="cart-item-art">{item.image ? <img src={item.image} alt={item.name}/> : <span>✳</span>}</div>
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
          <label>Preferred collection date & time<input value={pickup} onChange={e=>setPickup(e.target.value)} type="datetime-local" required/><small className="field-hint">Choose when you would like to collect. Our team will confirm the time.</small></label>
          <label>Anything we should know? <span className="optional-label">Optional</span><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Allergies, preferences or order notes" rows={3}/></label>
          <div className="subtotal-row"><span>Items subtotal</span><strong>RM {subtotal.toFixed(2)}</strong></div>
          <p className="checkout-note">This sends an order request, not a confirmed booking. The team will confirm item availability, any applicable charges, collection time and payment arrangements.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          {sent && <div className="order-confirmation" role="status"><span>✓</span><div><strong>Order request saved</strong><p>{orderNumber? `Your reference is #${orderNumber}. `:""}Please send the prepared WhatsApp message so our team can confirm your order.</p></div></div> }
          <button className="button button-dark checkout-submit" type="submit" disabled={saving||sent}>{saving ? "Saving your order…" : sent ? "Request saved" : "Continue to WhatsApp"} <ArrowRight size={16}/></button>
          <p className="checkout-channel">Your order is saved to the staff dashboard first. WhatsApp then opens so you can send the order to the team.</p>
        </form>
      </aside>
    </section>}
    <footer className="footer"><Link href="/" className="wordmark footer-mark"><BrandLogo/></Link><p>Slow down. Fuel up. Enjoy the moment.</p><div className="footer-links"><a href={`mailto:${BUSINESS_EMAIL}`}>Email us</a></div><small>© {new Date().getFullYear()} Caribbean Juice Bar · Sandy Beach, Puteri Harbour</small></footer>
  </main>;
}
