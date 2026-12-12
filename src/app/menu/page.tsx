"use client";
import Link from "next/link";
import {useEffect,useMemo,useState} from "react";
import {ArrowLeft,ArrowUpRight,Search,Plus,MessageCircle,Sparkles,X} from "lucide-react";
import CartLink from "../../components/cart-link";
import BrandLogo from "../../components/brand-logo";
import { useCart } from "../../components/cart-provider";
import { getSupabaseBrowserClient } from "../../lib/supabase-browser";
const items=[{"cat":"Smoothie Bowls","name":"Natty Coco Bowl","desc":"Coconut milk, vanilla, salt & banana. Topped with granola, rice puffs, coconut flakes & gula melaka syrup.","price":"RM 16"},{"cat":"Smoothie Bowls","name":"Purple Paradise Bowl","desc":"Banana, dragonfruit, pineapple, berries, coconut milk & blue pea powder. Topped with granola, banana, coconut flakes & flaxseeds.","price":"RM 16"},{"cat":"Smoothie Bowls","name":"Munchies Bowl","desc":"Banana, coconut milk, cocoa powder & a pinch of salt. Topped with granola, choco chips, rice puff & peanut butter.","price":"RM 16"},{"cat":"Smoothie Bowls","name":"All Fruits Ripe Bowl","desc":"Dragonfruit, berries, banana & pineapple. Topped with homemade granola, chia seeds, coconut flakes & rice puffs.","price":"RM 16"},{"cat":"Smoothie Bowls","name":"Key Lime Pie Bowl","desc":"Lime, banana, coconut milk, vanilla & salt. Topped with homemade granola, rice puffs & coconut flakes.","price":"RM 16"},{"cat":"Smoothie Bowls","name":"Acai Bowl","desc":"Banana, dragonfruit, pineapple, berries & acai. Topped with granola, banana, rice puffs, coconut flakes, berries & flaxseeds.","price":"RM 16"},{"cat":"Smoothie Bowls","name":"Pandan Bowl","desc":"Coconut milk, banana & pandan. Topped with homemade granola, banana, coconut flakes, rice puffs & flax seeds.","price":"RM 16"},{"cat":"Mini Appetites","name":"Mini Bowls","desc":"A smaller bowl for guests 12 and under.","price":"RM 10"},{"cat":"Smoothies","name":"Morning Smoothie","desc":"Banana, mixed berries, coconut milk & oats.","price":"RM 13"},{"cat":"Smoothies","name":"Pink Smoothie","desc":"Dragonfruit, mixed berries, pineapple & banana.","price":"RM 13"},{"cat":"Smoothies","name":"Green Smoothie","desc":"Pineapple, banana, spinach, wheatgrass & lime.","price":"RM 13"},{"cat":"Smoothies","name":"Banana Split","desc":"Banana, cacao, coconut milk & chocolate chips.","price":"RM 13"},{"cat":"Smoothies","name":"Sunday Smoothie","desc":"Banana, mixed berry, coconut milk & peanut butter.","price":"RM 13"},{"cat":"Smoothies","name":"Tropicana","desc":"Pineapple, lime, banana & coconut milk.","price":"RM 13"},{"cat":"Healthy Bites","name":"Loaded Papaya","desc":"Half papaya stuffed with homemade granola, coconut milk, goji berries, flaxseeds, chia seeds & lemon wedge.","price":"RM 16"},{"cat":"Healthy Bites","name":"Sourdough Spread","desc":"Toasted sourdough with homemade vegan pink beetroot hummus & veggie sticks.","price":"RM 16"},{"cat":"Healthy Bites","name":"Vegan Cake","desc":"Ask our team about our current selection of vegan cheesecakes.","price":"RM 17"},{"cat":"Healthy Bites","name":"Fresh Fruit Bowl","desc":"Freshly cut variety of seasonal fruits.","price":"RM 13"},{"cat":"Mocktails","name":"Berry Mojito","desc":"Berries, mint, brown sugar & soda.","price":"RM 13"},{"cat":"Mocktails","name":"Classic Mojito","desc":"Lime, mint, brown sugar & soda.","price":"RM 11"},{"cat":"Mocktails","name":"Watermelon Mojito","desc":"Watermelon, mint & soda.","price":"RM 13"},{"cat":"Mocktails","name":"Pina Colada","desc":"Pineapple, coconut milk, brown sugar & ice.","price":"RM 13"},{"cat":"Mocktails","name":"Sangria","desc":"Fresh mixed fruit juice on fruit salad & ice.","price":"RM 16"},{"cat":"Fresh Juices","name":"Immunity Boost","desc":"Orange, carrot, ginger & lemon.","price":"RM 13"},{"cat":"Fresh Juices","name":"Papaya Punch","desc":"Papaya, pineapple & lemon.","price":"RM 13"},{"cat":"Fresh Juices","name":"Detox Me","desc":"Apple, mixed berries & lemon.","price":"RM 13"},{"cat":"Fresh Juices","name":"Coa","desc":"Carrot, orange & apple.","price":"RM 13"},{"cat":"Fresh Juices","name":"Revitalizer","desc":"Apple, carrot, ginger & lime.","price":"RM 13"},{"cat":"Fresh Juices","name":"Sunshine","desc":"Watermelon & pineapple.","price":"RM 13"},{"cat":"Lemonades","name":"Classic Lemonade","desc":"Lemon juice, brown sugar, soda water & ice.","price":"RM 10"},{"cat":"Lemonades","name":"Blueberry Lemonade","desc":"Blueberries, lemon juice, brown sugar, soda water & ice.","price":"RM 12"},{"cat":"Lemonades","name":"Dragonfruit Lemonade","desc":"Dragonfruit, lemon juice, brown sugar, soda water & ice.","price":"RM 12"},{"cat":"Wellness Shots","name":"Wellness Shot","desc":"Choose from Gut Health, Vitality, Skin Glow or Jamu.","price":"RM 4"},{"cat":"Wellness Shots","name":"3 Wellness Shots","desc":"Choose any three wellness shots.","price":"RM 10"},{"cat":"Kombucha","name":"Kombucha","desc":"Fermented tea. Flavours include lychee lavender, strawberry watermelon mint, pear osmanthus, dragonfruit pineapple cinnamon, green apple cucumber mint and orange passionfruit chilli.","price":"RM 14"},{"cat":"Tea & Coffee","name":"Organic Fair Trade Tea","desc":"Hibiscus, black, chamomile, rooibos or peppermint. With non-dairy milk RM 10.","price":"RM 7"},{"cat":"Tea & Coffee","name":"French Press Coffee","desc":"Coarsely ground beans steeped for 4–5 minutes. With non-dairy milk RM 13.","price":"RM 10"}];
const itemPhotos: Record<string, string> = {
  "Natty Coco Bowl": "/images/gallery/IMG_7229.jpeg",
  "Purple Paradise Bowl": "/images/gallery/IMG_7232.jpeg",
  "Munchies Bowl": "/images/gallery/IMG_7198.jpeg",
  "All Fruits Ripe Bowl": "/images/gallery/IMG_7226.jpeg",
  "Key Lime Pie Bowl": "/images/gallery/IMG_7239.jpeg",
  "Acai Bowl": "/images/gallery/IMG_7231.jpeg",
  "Pandan Bowl": "/images/gallery/IMG_7242.jpeg",
  "Morning Smoothie": "/images/gallery/IMG_7196.jpeg",
  "Pink Smoothie": "/images/gallery/IMG_7235.jpeg",
  "Green Smoothie": "/images/gallery/IMG_7230.jpeg",
  "Sunday Smoothie": "/images/gallery/IMG_7236.jpeg",
  "Loaded Papaya": "/images/gallery/IMG_7240.jpeg",
  "Fresh Fruit Bowl": "/images/gallery/IMG_7244.jpeg",
  "Berry Mojito": "/images/gallery/IMG_7248.jpeg",
  "Classic Mojito": "/images/gallery/IMG_7220.jpeg",
  "Watermelon Mojito": "/images/gallery/IMG_7238.jpeg",
  "Pina Colada": "/images/gallery/IMG_7194.jpeg",
  "Sangria": "/images/gallery/IMG_7192.jpeg",
  "Immunity Boost": "/images/gallery/IMG_7205.jpeg",
  "Revitalizer": "/images/gallery/IMG_7245.jpeg",
  "Sunshine": "/images/gallery/IMG_7207.jpeg",
  "Classic Lemonade": "/images/gallery/IMG_7248.jpeg",
  "Banana Split": "https://static.wixstatic.com/media/67bd81_ccb04afcfa3742af910bb8456e3ec2e5~mv2.jpeg/v1/fill/w_600%2Ch_600%2Cal_c%2Cq_80%2Cenc_avif%2Cquality_auto/67bd81_ccb04afcfa3742af910bb8456e3ec2e5~mv2.jpeg",
  "Sourdough Spread": "https://static.wixstatic.com/media/67bd81_c00deb45fcac4d77adf22d5c8f6ab98c~mv2.jpeg/v1/fill/w_517%2Ch_690%2Cal_c%2Clg_1%2Cq_80%2Cenc_avif%2Cquality_auto/67bd81_c00deb45fcac4d77adf22d5c8f6ab98c~mv2.jpeg",
  "Vegan Cake": "https://static.wixstatic.com/media/67bd81_2de8db576bdd4c51b2ec5af4b5066bdb~mv2.jpeg/v1/fill/w_529%2Ch_705%2Cal_c%2Clg_1%2Cq_85%2Cenc_avif%2Cquality_auto/67bd81_2de8db576bdd4c51b2ec5af4b5066bdb~mv2.jpeg",
};
const cats=["All","Smoothie Bowls","Mini Appetites","Smoothies","Healthy Bites","Mocktails","Fresh Juices","Lemonades","Wellness Shots","Kombucha","Tea & Coffee"];
export default function MenuPage(){
 const [cat,setCat]=useState("All"),[q,setQ]=useState(""),[added,setAdded]=useState("");
 const [aiOpen,setAiOpen]=useState(false);
 const [offerStep,setOfferStep]=useState<"welcome"|"claim"|"closed">("welcome");
 const [offerForm,setOfferForm]=useState({name:"",phone:"",email:"",birthday:""});
 const [offerNotice,setOfferNotice]=useState("");
 const [menuItems,setMenuItems]=useState(items);
 const {addItem,count,subtotal}=useCart();
 useEffect(()=>{let alive=true;const supabase=getSupabaseBrowserClient();if(!supabase)return;supabase.from("menu_items").select("id,name,category,description,price,image_url,image_position,is_available,sort_order").eq("is_available",true).order("sort_order",{ascending:true}).then(({data,error})=>{if(!alive||error||!data?.length)return;setMenuItems(data.map(row=>({cat:row.category||"Other",name:row.name,desc:row.description||"",price:"RM "+Number(row.price||0).toFixed(2).replace(/\\.00$/,""),image:row.image_url||undefined,image_position:row.image_position||"50% 50%"})));});return()=>{alive=false;};},[]);
 const categories=["All",...Array.from(new Set(menuItems.map(item=>item.cat)))];
 const shown=useMemo(()=>menuItems.filter(i=>(cat==="All"||i.cat===cat)&&(`${i.name} ${i.desc}`).toLowerCase().includes(q.toLowerCase())),[cat,q,menuItems]);
 const featured=menuItems.filter(i=>["Natty Coco Bowl","Purple Paradise Bowl","Morning Smoothie"].includes(i.name));
 function add(i:typeof menuItems[number]){
  addItem({id:i.name,name:i.name,price:Number(i.price.replace(/[^0-9.]/g,"")),category:i.cat,image:(i as any).image||itemPhotos[i.name]});
  setAdded(i.name);window.setTimeout(()=>setAdded(current=>current===i.name?"":current),1800);
 }
 return <main className="menu-page menu-experience">
  <header className="site-header"><Link href="/" className="wordmark"><BrandLogo/></Link><nav><Link href="/#story">Our story</Link><Link href="/menu">Menu</Link><Link href="/#boutique">Boutique</Link><Link href="/collaborations">Collaborations</Link><Link href="/loyalty">Loyalty & Rewards</Link><Link href="/#visit">Find us</Link></nav><div className="header-actions"><CartLink/><Link className="header-cta" href="/#visit">Visit us <ArrowUpRight size={15}/></Link></div></header>
  <section className="menu-hero menu-hero-premium"><div className="menu-hero-copy"><span className="menu-overline">FRESH FROM OUR BAR · PUTERI HARBOUR</span><h1>Find your<br/><em>island favourite.</em></h1><p>Fresh blends, feel-good bowls and refreshing sips, made for your moment by the water.</p><a href="#menu-catalogue" className="menu-hero-link">Explore the menu <ArrowUpRight size={15}/></a></div><div className="menu-hero-art"><img src="/images/gallery/IMG_7229.jpeg" alt="Fresh colourful Caribbean smoothie bowl"/></div><div className="menu-hero-foot"><span>MADE FRESH · SERVED WITH GOOD ENERGY</span><span>SCROLL TO EXPLORE ↓</span></div></section>
  {featured.length>0&&<section className="menu-featured"><div className="menu-section-heading"><div><span className="menu-overline">A GOOD PLACE TO START</span><h2>Guest <em>favourites.</em></h2></div><span>THREE PICKS FROM OUR BAR</span></div><div className="menu-featured-grid">{featured.map(i=><article className="menu-feature-card" key={i.name}><div className="menu-feature-image">{(i as any).image||itemPhotos[i.name]?<img src={(i as any).image||itemPhotos[i.name]} alt={i.name} loading="lazy" style={{objectPosition:(i as any).image_position||"50% 50%"}}/>:null}<span>CARIBBEAN FAVOURITE</span></div><div className="menu-feature-info"><div><h3>{i.name}</h3><strong>{i.price}</strong></div><p>{i.desc}</p><button onClick={()=>add(i)}>{added===i.name?"Added ✓":"Add to bag +"} </button></div></article>)}</div></section>}
  <section className="menu-listing menu-listing-premium" id="menu-catalogue"><div className="menu-toolbar menu-toolbar-premium"><div><span className="menu-overline">MADE FOR YOUR MOOD</span><h2>What's on <em>the menu?</em></h2><p>Find something fresh, fruity or a little indulgent.</p></div><label className="search-box menu-search-premium"><Search size={17}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search drinks, bowls and bites"/>{q&&<button type="button" onClick={()=>setQ("")} aria-label="Clear search">×</button>}</label></div>
   <div className="category-list category-list-premium" aria-label="Menu categories">{categories.map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?"category active":"category"}>{c}</button>)}</div>
   <div className="menu-results menu-results-premium"><span>{shown.length} {shown.length===1?"item":"items"} {cat!=="All"?"in "+cat:"to explore"}</span><span>PRICES IN MYR · RM</span></div>
   {shown.length===0?<div className="menu-empty"><span>✳</span><h3>Nothing on the menu by that name.</h3><p>Try another search or choose a different category.</p><button onClick={()=>{setQ("");setCat("All");}}>Show the full menu</button></div>:<div className="items-grid items-grid-premium">{shown.map(i=><article className="item-card item-card-premium" key={i.name}><div className="item-art item-art-premium">{(i as any).image||itemPhotos[i.name]?<img src={(i as any).image||itemPhotos[i.name]} alt={i.name} loading="lazy"/>:<div className="item-art-placeholder"><span>{i.name}</span></div>}<small>{i.cat}</small></div><div className="item-info item-info-premium"><div><h3>{i.name}</h3><strong>{i.price}</strong></div><p>{i.desc}</p><button className="add-to-bag" onClick={()=>add(i)}><Plus size={14}/>{added===i.name?"Added to bag":"Add to bag"} </button></div></article>)}</div>}
   <p className="menu-disclaimer">A 10% service charge applies to items prepared by our team. Menu availability may change; please check with us.</p>
  </section>
  <footer className="footer"><Link href="/" className="wordmark footer-mark"><img className="brand-logo-image" src="/images/caribbean-juice-bar-logo.png" alt="Caribbean Juice Bar"/></Link><p>Slow down. Fuel up. Enjoy the moment.</p><div className="footer-links"><a href="https://www.instagram.com/caribbean.jb/">Instagram</a><a href="mailto:juicebarcaribbean@gmail.com">Email us</a></div><small>© {new Date().getFullYear()} Caribbean Juice Bar · Sandy Beach, Puteri Harbour</small></footer>
  {count>0&&<div className="menu-sticky-cart"><div><strong>{count} {count===1?"item":"items"} in your bag</strong><span>RM {subtotal.toFixed(2)}</span></div><Link href="/cart">View bag <ArrowUpRight size={16}/></Link></div>}
  {offerStep!=="closed"&&<div className="fruit-offer-backdrop" role="dialog" aria-modal="true" aria-labelledby="fruit-offer-title">
   <section className="fruit-offer-modal">
    <button type="button" className="fruit-offer-close" aria-label="Close offer" onClick={()=>{setOfferStep("closed");document.getElementById("menu-catalogue")?.scrollIntoView({behavior:"smooth"});}}>×</button>
    {offerStep==="welcome"?<>
     <span className="fruit-offer-kicker">A LITTLE TREAT FROM US</span>
     <div className="fruit-offer-art">🍉</div>
     <h2 id="fruit-offer-title">Claim a <em>FREE</em><br/>Smoothie!</h2>
     <p>Join our Caribbean Juice Bar community and enjoy a free smoothie on your next visit. The coupon is valid for one month from registration.</p>
     <button type="button" className="fruit-offer-primary" onClick={()=>setOfferStep("claim")}>Claim Now <ArrowUpRight size={16}/></button>
     <button type="button" className="fruit-offer-secondary" onClick={()=>{setOfferStep("closed");document.getElementById("menu-catalogue")?.scrollIntoView({behavior:"smooth"});}}>Not Interested</button>
     <small>One coupon per customer. Valid for one month from registration and redeemable on your next visit.</small>
    </>:<>
     <span className="fruit-offer-kicker">YOUR CARIBBEAN REWARD</span>
     <h2 id="fruit-offer-title">Let's get to <em>know you.</em></h2>
     <p>Enter your details to claim your free smoothie on your next visit. Your coupon will be valid for one month from registration.</p>
     <form className="fruit-offer-form" onSubmit={async e=>{e.preventDefault();setOfferNotice("Registering your reward…");try{const response=await fetch("/api/loyalty/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(offerForm)});const result=await response.json();if(!response.ok)throw new Error(result.error||"Registration could not be completed.");setOfferNotice("Your free smoothie coupon is "+result.coupon.code+". Valid until "+new Date(result.coupon.expiresAt).toLocaleDateString("en-MY",{day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Kuala_Lumpur"})+". Please save this code and show it to our team.");}catch(error){setOfferNotice(error instanceof Error?error.message:"Please try again.");}}}>
      <label>Full name<input required autoComplete="name" value={offerForm.name} onChange={e=>setOfferForm(v=>({...v,name:e.target.value}))} placeholder="Your name"/></label>
      <label>Phone number<input required type="tel" autoComplete="tel" value={offerForm.phone} onChange={e=>setOfferForm(v=>({...v,phone:e.target.value}))} placeholder="+60..."/></label>
      <label>Email address<input required type="email" autoComplete="email" value={offerForm.email} onChange={e=>setOfferForm(v=>({...v,email:e.target.value}))} placeholder="you@example.com"/></label>
      <label>Date of birth<input required type="date" value={offerForm.birthday} onChange={e=>setOfferForm(v=>({...v,birthday:e.target.value}))}/></label>
      <button type="submit" className="fruit-offer-primary">Register & Claim Reward <ArrowUpRight size={16}/></button>{offerNotice&&<small role="status" className="fruit-offer-notice">{offerNotice}</small>}
     </form>
     <button type="button" className="fruit-offer-secondary" onClick={()=>setOfferStep("welcome")}>Back</button>
    </>}
   </section>
  </div>}
  <div className="ai-menu-widget">
   {aiOpen&&<section className="ai-menu-panel" role="dialog" aria-label="AI Ordering Assistant">
    <div className="ai-menu-panel-head"><div className="ai-menu-avatar"><Sparkles size={18}/></div><div><strong>AI Ordering Assistant</strong><small>Caribbean Juice Bar</small></div><button type="button" onClick={()=>setAiOpen(false)} aria-label="Close AI assistant"><X size={19}/></button></div>
    <div className="ai-menu-panel-body"><span className="ai-menu-welcome-icon"><Sparkles size={22}/></span><h3>What would you like to know?</h3><p>Ask about ingredients, menu items or what we recommend. I can help you find something you’ll love.</p><div className="ai-menu-suggestions"><span>What is in the Purple Paradise Bowl?</span><span>Recommend a refreshing drink</span><span>Which items are vegan?</span></div><small className="ai-menu-setup-note">Our AI assistant is being connected. Chat responses will be available soon.</small></div>
   </section>}
   <button type="button" className="ai-menu-launcher" onClick={()=>setAiOpen(open=>!open)} aria-expanded={aiOpen}><span className="ai-menu-launcher-icon"><Sparkles size={19}/></span><span className="ai-menu-launcher-copy"><strong>AI Ordering Assistant</strong><small>Ask AI about what you would like to order</small></span>{aiOpen?<X size={18}/>:<MessageCircle size={19}/>}</button>
  </div>
 </main>;
}
