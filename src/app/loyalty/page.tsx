"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Gift, Sparkles } from "lucide-react";
import BrandLogo from "../../components/brand-logo";

export default function LoyaltyPage() {
 const [form,setForm]=useState({name:"",phone:"",email:"",birthday:""});
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [coupon,setCoupon]=useState<{code:string;reward:string;expiresAt:string}|null>(null);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setError("");
  try{
   const response=await fetch("/api/loyalty/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
   const data=await response.json();
   if(!response.ok)throw new Error(data.error||"Registration could not be completed.");
   setCoupon(data.coupon);
  }catch(err){setError(err instanceof Error?err.message:"Please try again.");}
  finally{setBusy(false);}
 }
 return <main className="loyalty-page">
  <header className="site-header"><Link href="/" className="wordmark"><BrandLogo/></Link><nav><Link href="/">Home</Link><Link href="/menu">Menu</Link><Link href="/loyalty">Loyalty & Rewards</Link></nav><div className="header-actions"><Link className="header-cta" href="/menu">Explore menu <ArrowUpRight size={15}/></Link></div></header>
  <section className="loyalty-hero"><span className="loyalty-kicker">A LITTLE SOMETHING FOR YOU</span><div className="loyalty-icon"><Gift size={28}/></div><h1>Good things<br/><em>come around.</em></h1><p>Join the Caribbean Juice Bar community and enjoy a complimentary smoothie on your next visit.</p><div className="loyalty-perks"><span><Sparkles size={15}/> One welcome coupon</span><span>Valid for one month</span><span>Redeem in person</span></div></section>
  <section className="loyalty-content">
   {coupon?<div className="loyalty-success"><span className="loyalty-kicker">YOU'RE IN!</span><h2>Your smoothie is <em>on us.</em></h2><p>Show this coupon to our team on your next visit. Keep the code safe.</p><div className="loyalty-code"><small>YOUR COUPON CODE</small><strong>{coupon.code}</strong><span>{coupon.reward}</span></div><p className="loyalty-expiry">Valid until {new Date(coupon.expiresAt).toLocaleDateString("en-MY",{day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Kuala_Lumpur"})}.</p><Link className="loyalty-submit" href="/menu">Explore the menu <ArrowUpRight size={16}/></Link></div>:<div className="loyalty-form-card"><div><span className="loyalty-kicker">YOUR WELCOME REWARD</span><h2>Claim your <em>free smoothie.</em></h2><p>Fill in your details to receive your one-month coupon. One welcome coupon per customer.</p></div>
    <form onSubmit={submit}>
     <label>Full name<input required autoComplete="name" maxLength={120} value={form.name} onChange={e=>setForm(v=>({...v,name:e.target.value}))} placeholder="Your full name"/></label>
     <label>Phone number<input required type="tel" autoComplete="tel" value={form.phone} onChange={e=>setForm(v=>({...v,phone:e.target.value}))} placeholder="+60..."/></label>
     <label>Email address<input required type="email" autoComplete="email" value={form.email} onChange={e=>setForm(v=>({...v,email:e.target.value}))} placeholder="you@example.com"/></label>
     <label>Date of birth<input required type="date" value={form.birthday} onChange={e=>setForm(v=>({...v,birthday:e.target.value}))}/></label>
     <small className="loyalty-privacy">Your details are used to manage your loyalty registration and coupon. They are only accessible to authorised Caribbean Juice Bar staff.</small>
     {error&&<p className="loyalty-error" role="alert">{error}</p>}
     <button className="loyalty-submit" disabled={busy}>{busy?"Registering…":"Register & get my coupon"} <ArrowUpRight size={16}/></button>
    </form>
   </div>}
  </section>
  <footer className="footer"><Link href="/" className="wordmark footer-mark"><img className="brand-logo-image" src="/images/caribbean-juice-bar-logo.png" alt="Caribbean Juice Bar"/></Link><p>Slow down. Fuel up. Enjoy the moment.</p><div className="footer-links"><Link href="/menu">Menu</Link><Link href="/">Home</Link></div><small>© {new Date().getFullYear()} Caribbean Juice Bar · Sandy Beach, Puteri Harbour</small></footer>
 </main>;
}
