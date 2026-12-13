"use client";
import {useEffect,useMemo,useState} from "react";
import Link from "next/link";
import {getSupabaseBrowserClient} from "../../../lib/supabase-browser";
import {ArrowLeft,RefreshCw,Search,Gift,CheckCircle2,Clock3,LogOut} from "lucide-react";

type Coupon={id:string;coupon_code:string;reward_name:string;status:string;issued_at:string;expires_at:string;redeemed_at:string|null;redeemed_by:string|null;customer:{id:string;full_name:string;phone:string;email:string;date_of_birth:string;created_at:string}};
const date=(v:string)=>new Date(v).toLocaleString("en-MY",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kuala_Lumpur"});
export default function LoyaltyAdminPage(){
 const supabase=getSupabaseBrowserClient();
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [user,setUser]=useState("");
 const [coupons,setCoupons]=useState<Coupon[]>([]);const [query,setQuery]=useState("");const [filter,setFilter]=useState("all");
 const [loading,setLoading]=useState(false);const [message,setMessage]=useState("");
 async function load(){
  if(!supabase)return;setLoading(true);
  const {data:{session}}=await supabase.auth.getSession();
  if(!session){setUser("");setLoading(false);return;}
  const r=await fetch("/api/admin/loyalty",{headers:{Authorization:"Bearer "+session.access_token},cache:"no-store"});
  const j=await r.json();if(!r.ok){setMessage(j.error||"Could not load loyalty records.");setLoading(false);return;}
  setCoupons(j.coupons||[]);setUser(session.user.email||"");setMessage("");setLoading(false);
 }
 useEffect(()=>{void load();},[]);
 async function login(e:React.FormEvent<HTMLFormElement>){e.preventDefault();if(!supabase)return;setLoading(true);const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});if(error){setMessage(error.message);setLoading(false);return;}await load();}
 async function update(c:Coupon,status:"redeemed"|"active"){
  const {data:{session}}=await supabase?.auth.getSession()??{data:{session:null}};
  if(!session)return;
  setMessage("");const r=await fetch("/api/admin/loyalty",{method:"PATCH",headers:{"Content-Type":"application/json",Authorization:"Bearer "+session.access_token},body:JSON.stringify({id:c.id,status})});
  const j=await r.json();if(!r.ok){setMessage(j.error||"Coupon update failed.");return;}
  await load();
 }
 async function logout(){await supabase?.auth.signOut();setUser("");setCoupons([]);}
 const visible=useMemo(()=>coupons.filter(c=>(filter==="all"||c.status===filter)&&[c.coupon_code,c.reward_name,c.customer?.full_name,c.customer?.phone,c.customer?.email].join(" ").toLowerCase().includes(query.toLowerCase())),[coupons,filter,query]);
 const counts={active:coupons.filter(c=>c.status==="active").length,redeemed:coupons.filter(c=>c.status==="redeemed").length,expired:coupons.filter(c=>c.status==="expired").length};
 return <main className="admin-shell loyalty-admin"><header className="admin-topbar"><Link href="/admin" className="loyalty-header-brand"><span className="loyalty-header-mark">C</span><span className="loyalty-header-wordmark">CARIBBEAN <small>ADMINISTRATION</small></span></Link><nav className="loyalty-header-actions"><Link href="/admin" className="loyalty-header-dashboard">← Main dashboard</Link>{user&&<button type="button" className="loyalty-header-signout" onClick={()=>void logout()}><LogOut size={16}/> <span>Sign out</span></button>}</nav></header>
 {!user?<section className="loyalty-admin-login"><div><Gift size={28}/><span className="admin-eyebrow">CUSTOMER REWARDS</span><h1>Loyalty <em>& coupons.</em></h1><p>Sign in with an authorised admin account to manage customer rewards.</p></div><form onSubmit={login}><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></label>{message&&<p className="loyalty-error">{message}</p>}<button className="loyalty-submit" disabled={loading}>{loading?"Signing in…":"Sign in"}</button></form></section>:<section className="loyalty-admin-content">
  <div className="admin-page-intro"><div><span className="admin-eyebrow">CUSTOMER RELATIONSHIPS</span><h1>Loyalty <em>& rewards.</em></h1><p>Manage welcome coupons and verify redemptions. All dates use Malaysia time.</p></div><button className="admin-secondary-button" onClick={()=>void load()}><RefreshCw size={15}/> Refresh</button></div>
  <div className="admin-kpi-grid"><article className="admin-kpi"><span>ACTIVE COUPONS</span><strong>{counts.active}</strong><small>Ready to redeem</small></article><article className="admin-kpi"><span>REDEEMED</span><strong>{counts.redeemed}</strong><small>Already used</small></article><article className="admin-kpi"><span>EXPIRED</span><strong>{counts.expired}</strong><small>Past expiry date</small></article><article className="admin-kpi"><span>TOTAL REGISTRATIONS</span><strong>{coupons.length}</strong><small>Welcome reward issued</small></article></div>
  <div className="admin-panel loyalty-admin-toolbar"><label className="admin-search-new"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, phone, email or coupon"/></label><div className="admin-status-filters">{["all","active","redeemed","expired"].map(s=><button key={s} className={filter===s?"active":""} onClick={()=>setFilter(s)}>{s==="all"?"All":s}</button>)}</div></div>
  {message&&<p className="admin-alert">{message}</p>}
  <div className="admin-panel"><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>CUSTOMER</th><th>CONTACT</th><th>COUPON</th><th>REGISTERED</th><th>EXPIRES</th><th>STATUS / ACTION</th></tr></thead><tbody>{visible.map(c=><tr key={c.id}><td><strong>{c.customer?.full_name}</strong><small>DOB: {c.customer?.date_of_birth}</small></td><td><strong>{c.customer?.phone}</strong><small>{c.customer?.email}</small></td><td><strong>{c.coupon_code}</strong><small>{c.reward_name}</small></td><td>{date(c.issued_at)}</td><td>{date(c.expires_at)}</td><td><span className={"admin-status admin-status-"+c.status}>{c.status}</span><div className="loyalty-admin-actions">{c.status==="active"?<button onClick={()=>void update(c,"redeemed")}><CheckCircle2 size={14}/> Mark redeemed</button>:c.status==="redeemed"?<small>Redeemed {c.redeemed_at?date(c.redeemed_at):""}</small>:<small><Clock3 size={13}/> No longer valid</small>}</div></td></tr>)}</tbody></table></div>{visible.length===0&&<div className="admin-blank-state">No matching loyalty registrations.</div>}</div>
  <p className="loyalty-admin-note">Customer personal information is visible only to authorised administrator accounts. Coupon redemption is recorded with the signed-in administrator's email.</p>
 </section>}
 </main>;
}
