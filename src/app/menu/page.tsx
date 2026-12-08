"use client";
import Link from "next/link";
import {useEffect,useMemo,useState} from "react";
import {ArrowLeft,ArrowUpRight,Search,Plus} from "lucide-react";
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
 const [menuItems,setMenuItems]=useState(items);
 const {addItem,count,subtotal}=useCart();
 useEffect(()=>{let alive=true;const supabase=getSupabaseBrowserClient();if(!supabase)return;supabase.from("menu_items").select("id,name,category,description,price,image_url,is_available,sort_order").eq("is_available",true).order("sort_order",{ascending:true}).then(({data,error})=>{if(!alive||error||!data?.length)return;setMenuItems(data.map(row=>({cat:row.category||"Other",name:row.name,desc:row.description||"",price:"RM "+Number(row.price||0).toFixed(2).replace(/\\.00$/,""),image:row.image_url||undefined})));});return()=>{alive=false;};},[]);
 const categories=["All",...Array.from(new Set(menuItems.map(item=>item.cat)))];
 const shown=useMemo(()=>menuItems.filter(i=>(cat==="All"||i.cat===cat)&&(`${i.name} ${i.desc}`).toLowerCase().includes(q.toLowerCase())),[cat,q,menuItems]);
 function add(i:typeof menuItems[number]){
  addItem({id:i.name,name:i.name,price:Number(i.price.replace(/[^0-9.]/g,"")),category:i.cat,image:(i as any).image||itemPhotos[i.name]});
  setAdded(i.name);window.setTimeout(()=>setAdded(current=>current===i.name?"":current),1600);
 }
 return <main className="menu-page menu-ordering-page">
  <header className="site-header"><Link href="/" className="wordmark"><BrandLogo/></Link><nav><Link href="/#story">Our story</Link><Link href="/menu">Menu</Link><Link href="/#boutique">Boutique</Link><Link href="/collaborations">Collaborations</Link><Link href="/#visit">Find us</Link></nav><div className="header-actions"><CartLink/><Link className="header-cta" href="/#visit">Visit us <ArrowUpRight size={15}/></Link></div></header>
  <section className="order-menu-intro"><div><span className="menu-overline">CARIBBEAN JUICE BAR · PUTERI HARBOUR</span><h1>Good things,<br/><em>made fresh.</em></h1><p>Choose your favourites and add them to your bag. Made fresh when you order.</p></div><div className="order-menu-note"><span>✳</span><strong>Fresh, feel-good<br/>food & drinks.</strong><small>TAKE A MOMENT. PICK YOUR FAVOURITE.</small></div></section>
  <section className="order-menu-body" id="menu-catalogue">
   <div className="order-menu-heading"><div><span className="menu-overline">EXPLORE THE MENU</span><h2>What are you <em>in the mood for?</em></h2></div><label className="order-menu-search"><Search size={17}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search menu"/>{q&&<button type="button" onClick={()=>setQ("")} aria-label="Clear search">×</button>}</label></div>
   <div className="order-menu-layout"><aside className="order-menu-categories" aria-label="Menu categories">{categories.map((c,i)=><button key={c} onClick={()=>setCat(c)} className={cat===c?"active":""}><span>{c}</span><small>{c==="All"?menuItems.length:menuItems.filter(x=>x.cat===c).length}</small></button>)}</aside>
    <div className="order-menu-products"><div className="order-menu-results"><strong>{cat==="All"?"Everything fresh":cat}</strong><span>{shown.length} {shown.length===1?"item":"items"} · PRICES IN RM</span></div>
     {shown.length===0?<div className="menu-empty"><span>✳</span><h3>No matches found</h3><p>Try a different search or browse another category.</p><button onClick={()=>{setQ("");setCat("All");}}>View all items</button></div>:<div className="order-product-grid">{shown.map(i=><article className="order-product-card" key={i.name}><div className="order-product-photo">{(i as any).image||itemPhotos[i.name]?<img src={(i as any).image||itemPhotos[i.name]} alt={i.name} loading="lazy"/>:<div className="order-product-placeholder">CARIBBEAN<br/>JUICE BAR</div>}<span>{i.cat}</span></div><div className="order-product-info"><div className="order-product-title"><h3>{i.name}</h3><strong>{i.price}</strong></div><p>{i.desc}</p><button onClick={()=>add(i)}><Plus size={14}/>{added===i.name?"Added ✓":"Add to bag"}</button></div></article>)}</div>}
    </div>
   </div>
   <p className="menu-disclaimer">A 10% service charge applies to items prepared by our team. Menu availability may change; please check with us.</p>
  </section>
  <footer className="footer"><Link href="/" className="wordmark footer-mark"><img className="brand-logo-image" src="/images/caribbean-juice-bar-logo.png" alt="Caribbean Juice Bar"/></Link><p>Slow down. Fuel up. Enjoy the moment.</p><div className="footer-links"><a href="https://www.instagram.com/caribbean.jb/">Instagram</a><a href="mailto:juicebarcaribbean@gmail.com">Email us</a></div><small>© {new Date().getFullYear()} Caribbean Juice Bar · Sandy Beach, Puteri Harbour</small></footer>
  {count>0&&<div className="menu-sticky-cart"><div><strong>{count} {count===1?"item":"items"} in your bag</strong><span>RM {subtotal.toFixed(2)}</span></div><Link href="/cart">View bag <ArrowUpRight size={16}/></Link></div>}
 </main>;
}
