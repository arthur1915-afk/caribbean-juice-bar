"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2, CheckCircle2 } from "lucide-react";
import { useCart } from "../../components/cart-provider";
import CartLink from "../../components/cart-link";
import BrandLogo from "../../components/brand-logo";

const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJpd_oLFQN2jERYxobSeLJTm8";

export default function CartPage() {
  const { items, subtotal, setQuantity, removeItem, clearCart, hydrated } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [orderNumber, setOrderNumber] = useState<number | null>(null);
  const [paymentStep, setPaymentStep] = useState(false);
  const [amountDue, setAmountDue] = useState(0);

  async function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    if (!items.length) { setError("Your bag is empty. Add something delicious first."); return; }
    if (!name.trim() || !phone.trim() || !pickup) { setError("Please complete your name, phone number and preferred collection time."); return; }
    setSaving(true);
    setError("");
    try {
      const paymentNotes = [notes.trim(), "Payment method: DuitNow QR", "Payment status: Awaiting staff verification"].filter(Boolean).join("\n");
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim(), pickup, notes: paymentNotes, items })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.saved || !result.order) {
        setError(result.error || result.message || "We could not save your order. Please try again.");
        return;
      }
      setOrderNumber(result.order.order_number ?? null);
      setAmountDue(items.reduce((sum, item) => sum + Number(item.price) * item.qty, 0));
      setPaymentStep(true);
      clearCart();
    } catch {
      setError("We could not connect to the order system. Please check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }

  return <main className="cart-page">
    <header className="site-header">
      <Link href="/" className="wordmark"><BrandLogo/></Link>
      <nav><Link href="/#story">Our story</Link><Link href="/menu">Menu</Link><Link href="/my-orders">My Orders</Link><Link href="/#boutique">Boutique</Link><Link href="/#visit">Find us</Link></nav>
      <div className="header-actions"><CartLink/></div>
    </header>
    <section className="cart-hero cart-hero-premium">
      <span className="kicker">MADE FRESH, JUST FOR YOU</span>
      <h1>Your <em>bag.</em></h1>
      <p>{paymentStep ? "Complete your DuitNow transfer to pay for your order." : "One step closer to something delicious by the water."}</p>
      <div className="checkout-steps"><span className={!paymentStep ? "active" : ""}>01 <b>Your selection</b></span><i/><span className={!paymentStep ? "active" : ""}>02 <b>Collection details</b></span><i/><span className={paymentStep ? "active" : ""}>03 <b>Payment</b></span></div>
    </section>
    {paymentStep ? <section className="cart-layout">
      <div className="checkout-card payment-success-card">
        <span className="kicker"><CheckCircle2 size={15} style={{display:"inline",verticalAlign:"middle"}}/> ORDER RECEIVED</span>
        <h2>Your order is with our team.</h2>
        <p>Reference {orderNumber ? `#${orderNumber}` : "saved"} · Payment is awaiting staff verification.</p>
        <section className="google-review-invite" aria-labelledby="google-review-title"><span className="google-review-stars" aria-hidden="true">★★★★★</span><h3 id="google-review-title">Thanks for choosing Caribbean Juice Bar!</h3><p>While we prepare your order, you can share your experience with us on Google. We welcome honest feedback.</p><a className="google-review-button" href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">Write a Google review <span aria-hidden="true">↗</span></a></section>
        <div className="subtotal-row payment-total-row"><span>Amount to pay</span><strong>RM {amountDue.toFixed(2)}</strong></div>
        <p>Scan the DuitNow QR below using your banking app. Enter the exact amount shown above.</p>
        <div className="duitnow-qr-wrap"><img src="/images/duitnow-caribbean-qr.svg" alt="Caribbean Juice Bar DuitNow QR code"/></div>
        <p className="checkout-note">Check that the recipient shown in your banking app is CARIBBEAN before confirming. This is a static QR, so enter RM {amountDue.toFixed(2)} manually. Your order is already in the staff dashboard, but payment remains pending until staff verify the transfer.</p>
        <Link className="button button-dark checkout-submit" href={`/track?order=${orderNumber||""}&phone=${encodeURIComponent(phone)}`}>Track your order <ArrowRight size={16}/></Link><p className="checkout-note">Keep your order number and phone number to check preparation and collection updates anytime.</p><Link className="continue-shopping" href="/menu">Back to menu</Link>
      </div>
    </section> : !hydrated ? <div className="cart-loading">Loading your bag…</div> : items.length === 0 ? <section className="empty-cart"><ShoppingBag size={35}/><h2>Your bag is taking a little break.</h2><p>Explore the menu and add something fresh.</p><Link className="button button-dark" href="/menu">Explore the menu <ArrowRight size={16}/></Link></section> :
    <section className="cart-layout">
      <div className="cart-items">
        <div className="cart-section-heading"><h2>Your selection</h2><span>{items.reduce((n,item)=>n+item.qty,0)} items</span></div>
        {items.map(item=><article className="cart-item" key={item.id}>
          <div className="cart-item-art">{item.image ? <img src={item.image} alt={item.name}/> : <span>✳</span>}</div>
          <div className="cart-item-copy"><small>{item.category}</small><h3>{item.name}</h3><strong>RM {item.price.toFixed(2)}</strong>
            <div className="quantity-control"><button type="button" aria-label={`Remove one ${item.name}`} onClick={()=>setQuantity(item.id,item.qty-1)}><Minus size={13}/></button><span>{item.qty}</span><button type="button" aria-label={`Add one ${item.name}`} onClick={()=>setQuantity(item.id,item.qty+1)}><Plus size={13}/></button><button type="button" className="remove-item" onClick={()=>removeItem(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={14}/></button></div>
          </div><strong className="cart-line-total">RM {(item.price*item.qty).toFixed(2)}</strong>
        </article>)}
        <Link className="continue-shopping" href="/menu"><ArrowLeft size={14}/> Continue browsing</Link>
      </div>
      <aside className="checkout-card">
        <div className="cart-section-heading"><h2>Collection details</h2></div>
        <form onSubmit={submitOrder}>
          <label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Name for the order" required/></label>
          <label>Mobile number<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+60…" type="tel" required/></label>
          <label>Preferred collection date & time<input value={pickup} onChange={e=>setPickup(e.target.value)} type="datetime-local" min={new Date().toISOString().slice(0,16)} required/><small className="field-hint">Choose when you would like to collect. Our team will confirm the time.</small></label>
          <label>Anything we should know? <span className="optional-label">Optional</span><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Allergies, preferences or order notes" rows={3}/></label>
          <div className="subtotal-row"><span>Items subtotal</span><strong>RM {subtotal.toFixed(2)}</strong></div>
          <p className="checkout-note">Your order will be sent to our staff when you continue. Payment is not confirmed until our team verifies your transfer.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-dark checkout-submit" type="submit" disabled={saving}>{saving ? "Submitting order…" : "Place order & proceed to payment"} <ArrowRight size={16}/></button>
          <p className="checkout-channel">After your order is saved, the next screen will show the DuitNow QR and exact amount.</p>
        </form>
      </aside>
    </section>}
    <footer className="footer"><Link href="/" className="wordmark footer-mark"><BrandLogo/></Link><p>Slow down. Fuel up. Enjoy the moment.</p><div className="footer-links"><Link href="/contact">Contact us</Link></div><small>© {new Date().getFullYear()} Caribbean Juice Bar · Sandy Beach, Puteri Harbour</small></footer>
  </main>;
}
