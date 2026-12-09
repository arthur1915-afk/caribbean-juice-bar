"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3, PackageCheck, Search, ShoppingBag } from "lucide-react";
import BrandLogo from "../../components/brand-logo";

type Order={order_number:number;created_at:string;pickup_at:string;status:string;items:{name:string;qty:number;price:number}[];subtotal:number};
const money=(n:number)=>new Intl.NumberFormat("en-MY",{style:"currency",currency:"MYR"}).format(Number(n)||0);
const date=(v:string)=>new Date(v).toLocaleString("en-MY",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kuala_Lumpur"});
const statusLabel=(s:string)=>({pending:"Order received",confirmed:"Order confirmed",preparing:"Preparing",ready:"Ready for pick-up",completed:"Completed",cancelled:"Cancelled"}[s]||"Order update");
const statusClass=(s:string)=>s==="ready"||s==="completed"?"is-ready":s==="cancelled"?"is-cancelled":"is-progress";

export default function MyOrdersPage(){
 const[phone,setPhone]=useState("");const[orders,setOrders]=useState<Order[]>([]);const[error,setError]=useState("");const[loading,setLoading]=useState(false);
 async function findOrders(e:React.FormEvent){e.preventDefault();setLoading(true);setError("");setOrders([]);try{const r=await fetch(`/api/orders/track?phone=${encodeURIComponent(phone)}`,{cache:"no-store"});const j=await r.json();if(!r.ok)throw new Error(j.error||"Could not find your orders.");setOrders(j.orders||[]);}catch(err){setError(err instanceof Error?err.message:"Could not connect. Please try again.");}finally{setLoading(false);}}
 return <main className="my-orders-page">
 <header className="site-header"><Link href="/" className="wordmark"><BrandLogo/></Link><nav><Link href="/menu">Menu</Link><Link href="/cart">Your bag</Link><Link href="/my-orders" aria-current="page">My Orders</Link></nav></header>
 <section className="my-orders-hero"><span className="kicker">CARIBBEAN JUICE BAR · YOUR ORDERS</span><h1>My <em>Orders.</em></h1><p>Look up your recent orders and see their latest preparation and collection status.</p></section>
 <section className="my-orders-content">
 {!orders.length?<form className="my-orders-lookup" onSubmit={findOrders}><div className="my-orders-icon"><ShoppingBag size={22}/></div><h2>Find your orders</h2><p>Enter the mobile number you used when placing your order. We'll show the orders linked to that number.</p><label>Mobile number<input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+60…" required minLength={7}/></label>{error&&<p className="form-error" role="alert">{error}</p>}<button className="button button-dark" disabled={loading}>{loading?"Searching…":"View my orders"} <Search size={16}/></button><small>Your number is only used to find orders placed with Caribbean Juice Bar.</small></form>:<><div className="my-orders-list-heading"><div><span className="kicker">ORDER HISTORY</span><h2>Your recent orders</h2><p>{orders.length} {orders.length===1?"order":"orders"} found for {phone}</p></div><button className="my-orders-change" onClick={()=>setOrders([])}>Change number</button></div><div className="my-orders-list">{orders.map(order=><article className="my-order-card" key={order.order_number}><div className="my-order-top"><div><span className="my-order-number">ORDER #{order.order_number}</span><p>Placed {date(order.created_at)}</p></div><span className={`my-order-status ${statusClass(order.status)}`}>{statusLabel(order.status)}</span></div><div className="my-order-items">{(order.items||[]).map((item,i)=><span key={i}>{item.qty} × {item.name}</span>)}</div><div className="my-order-bottom"><div><small><Clock3 size={13}/> Collection</small><strong>{date(order.pickup_at)}</strong></div><div className="my-order-total"><small>Total</small><strong>{money(order.subtotal)}</strong></div></div><Link className="my-order-track" href={`/track?order=${order.order_number}&phone=${encodeURIComponent(phone)}`}>Track this order <ArrowRight size={15}/></Link></article>)}</div></>}
 </section>
 <footer className="footer"><Link href="/" className="wordmark footer-mark"><BrandLogo/></Link><p>Slow down. Fuel up. Enjoy the moment.</p><small>© {new Date().getFullYear()} Caribbean Juice Bar · Puteri Harbour</small></footer>
 </main>;
}
