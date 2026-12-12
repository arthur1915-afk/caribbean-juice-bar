import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, Instagram, MapPin, MessageCircle, ShoppingBag } from "lucide-react";
import CartLink from "../components/cart-link";
import BrandLogo from "../components/brand-logo";
import { getHomepageContent } from "../lib/homepage-content";

const hours=[["Monday","3pm – 10pm"],["Tuesday","3pm – 10pm"],["Wednesday","3pm – 10pm"],["Thursday","3pm – 10pm"],["Friday","3pm – 11pm"],["Saturday","12pm – 12am"],["Sunday","12pm – 11pm"]];

export const dynamic = "force-dynamic";

export default async function Home(){
const content=await getHomepageContent();
const value=(key:string,fallback:string)=>content[key]?.trim()||fallback;
const image=(key:string,fallback:string)=>content[key]?.trim()||fallback;
return <main className="home-redesign">
<div className="topline">SLOW DOWN <span>✳</span> FUEL UP <span>✳</span> ENJOY THE MOMENT</div>
<header className="site-header"><Link href="/" className="wordmark"><BrandLogo/></Link><nav aria-label="Main navigation"><a href="#story">Our place</a><Link href="/menu">Menu</Link><a href="#boutique">Boutique</a><Link href="/gallery">Gallery</Link><Link href="/events">Events</Link><Link href="/collaborations">Collaborations</Link><Link href="/my-orders">My Orders</Link><Link href="/loyalty">Loyalty & Rewards</Link><a href="#visit">Find us</a></nav><div className="header-actions"><Link className="home-orders-cta" href="/my-orders">My Orders <ArrowUpRight size={14}/></Link><CartLink/><Link className="header-cta" href="/menu">Explore menu <ArrowUpRight size={15}/></Link></div></header>

<section className="home-hero">
<div className="home-hero-image" role="img" aria-label="Caribbean Juice Bar at Puteri Harbour"/>
<div className="home-hero-shade"/>
<div className="home-hero-copy"><p className="home-eyebrow">CARIBBEAN JUICE BAR · PUTERI HARBOUR</p><h1>Your little<br/><em>escape by</em><br/>the water.</h1><p>Fresh flavours, feel-good bites and easygoing island energy. Come find your moment at Sandy Beach, Puteri Harbour.</p><div className="home-hero-actions"><Link className="home-button-light" href="/menu">Explore the menu <ArrowUpRight size={16}/></Link><a className="home-button-outline" href="https://wa.me/601111456022" target="_blank" rel="noreferrer"><MessageCircle size={16}/> Chat with us</a></div></div>
<div className="home-hero-bottom"><span>SANDY BEACH · ISKANDAR PUTERI</span><a href="#story">DISCOVER MORE <ArrowDown size={13}/></a></div></section>

<div className="home-ribbon"><span>FRESHLY MADE</span><i>✳</i><span>ISLAND INSPIRED</span><i>✳</i><span>GOOD PEOPLE</span><i>✳</i><span>HARBOUR VIEWS</span></div>

<section className="home-intro" id="story"><div className="home-section-kicker">WELCOME TO CARIBBEAN <span>✳</span></div><div className="home-intro-grid"><h2>Come as you are.<br/><em>Stay for the feeling.</em></h2><div><p>A relaxed spot to recharge, catch up and enjoy something refreshing. Drop in for a juice or smoothie, share a bite, browse our little boutique or simply take in the harbour breeze.</p><Link className="home-text-link" href="/gallery">Get to know our place <ArrowUpRight size={15}/></Link></div></div></section>

<section className="home-story-v2" aria-labelledby="caribbean-story-title">
  <div className="story-v2-top">
    <div className="story-v2-title">
      <div className="home-section-kicker">ROOTED IN THE ISLANDS <span>✳</span></div>
      <h2 id="caribbean-story-title">Our Caribbean<br/><em>Story.</em></h2>
    </div>
    <div className="story-v2-intro">
      <p className="story-v2-lead">{value("story_lead","A little island spirit, poured fresh in Puteri Harbour.")}</p>
      <p>{value("story_intro","At Caribbean Juice Bar, we bring vibrant flavours and colour to your day. We use locally sourced produce whenever possible, choosing fresh ingredients that capture the bright, feel-good spirit of the islands.")}</p>
    </div>
  </div>
  <div className="story-v2-gallery" aria-label="Fresh produce and Caribbean Juice Bar">
    <div className="story-v2-photo story-v2-photo-main" style={{backgroundImage: "url(" + image("story_image_main","https://static.wixstatic.com/media/67bd81_63c90b3ec92c48c89430cf183712fb34~mv2.jpeg/v1/crop/x_72,y_0,w_935,h_1221/fill/w_900,h_900,al_c,q_85/WhatsApp%20Image%202024-05-30%20at%2013_27_58.jpeg") + ")"}}><span>FRESHNESS IN EVERY POUR</span></div>
    <div className="story-v2-photo story-v2-photo-detail" style={{backgroundImage: "url(" + image("story_image_detail","https://static.wixstatic.com/media/67bd81_0b46c4506333411286ed1357675ff925~mv2.jpeg/v1/crop/x_20,y_0,w_982,h_1280/fill/w_750,h_900,al_c,q_85/WhatsApp%20Image%202024-09-10%20at%2012_56_59%20%281%29.jpeg") + ")"}}><span>MADE FOR THE MOMENT</span></div>
    <div className="story-v2-note"><span className="story-v2-note-star">✳</span><p>Good ingredients.<br/><em>Good energy.</em></p><small>THE CARIBBEAN WAY</small></div>
  </div>
  <div className="story-v2-pillars">
    <article><span>01 <i>/</i> COMMUNITY</span><h3>{value("community_title","Island Community")}</h3><p>{value("community_text","More than a place to grab a drink, we're a relaxed meeting point where locals and visitors can come together, share a moment and savour a taste of the tropics.")}</p></article>
    <article><span>02 <i>/</i> PLANET</span><h3>{value("sustainability_title","Sustainable Practices")}</h3><p>{value("sustainability_text","We aim to make thoughtful choices, from eco-conscious packaging to supporting local producers whenever we can. Better habits make a difference.")}</p></article>
    <article><span>03 <i>/</i> QUALITY</span><h3>{value("quality_title","Pure Integrity")}</h3><p>{value("quality_text","We believe in keeping things honest. Every ingredient is chosen with care, so the natural flavour of what goes into your glass can shine through.")}</p></article>
  </div>
  <div className="serving-v2">
    <div className="serving-v2-visual">
      <div className="serving-v2-photo serving-v2-photo-one" style={{backgroundImage: "url(" + image("serving_image_juices","https://static.wixstatic.com/media/67bd81_0b46c4506333411286ed1357675ff925~mv2.jpeg/v1/crop/x_20,y_0,w_982,h_1280/fill/w_700,h_850,al_c,q_85/WhatsApp%20Image%202024-09-10%20at%2012_56_59%20%281%29.jpeg") + ")"}}><span>JUICES & SMOOTHIES</span></div>
      <div className="serving-v2-photo serving-v2-photo-two" style={{backgroundImage: "url(" + image("serving_image_bowls","https://static.wixstatic.com/media/67bd81_63c90b3ec92c48c89430cf183712fb34~mv2.jpeg/v1/crop/x_72,y_0,w_935,h_1221/fill/w_700,h_850,al_c,q_85/WhatsApp%20Image%202024-05-30%20at%2013_27_58.jpeg") + ")"}}><span>BOWLS & BITES</span></div>
      <div className="serving-v2-stamp">FRESH<br/>DAILY <b>✳</b></div>
    </div>
    <div className="serving-v2-copy">
      <div className="home-section-kicker">FRESH FROM OUR BAR <span>✳</span></div>
      <h2>What we're<br/><em>serving.</em></h2>
      <p>{value("serving_intro","From vibrant vegan juices and creamy smoothies to wellness shots, smoothie bowls and delicious vegan snacks, there's something for a quick pick-me-up, a light meal or a little treat.")}</p>
      <div className="serving-v2-points">
        <div><b>01</b><span><strong>{value("serving_coldpress_title","Cold-pressed, made in-house")}</strong><small>{value("serving_coldpress_text","Our own juices, freshly prepared in daily batches.")}</small></span></div>
        <div><b>02</b><span><strong>{value("serving_sugar_title","No added sugar")}</strong><small>{value("serving_sugar_text","Fresh flavour without adding sugar to our juices.")}</small></span></div>
        <div><b>03</b><span><strong>{value("serving_ice_title","No ice fillers")}</strong><small>{value("serving_ice_text","Our smoothies and bowls are made without ice fillers.")}</small></span></div>
      </div>
      <Link className="serving-v2-link" href="/menu">EXPLORE THE MENU <ArrowUpRight size={16}/></Link>
    </div>
  </div>
</section>

<section className="home-menu-feature"><div className="home-menu-photo" role="img" aria-label="Fresh smoothie bowl at Caribbean Juice Bar"/><div className="home-menu-copy"><div className="home-section-kicker">FRESH FLAVOURS, GOOD MOOD <span>✳</span></div><h2>A little colour.<br/><em>A lot of goodness.</em></h2><p>Explore refreshing juices, smoothies, wellness shots, smoothie bowls, mocktails and tasty bites. Made for a quick pick-me-up or a slow afternoon.</p><div className="home-menu-tags"><span>JUICES & SMOOTHIES</span><span>BOWLS & BITES</span><span>MOCKTAILS</span></div><Link className="home-button-dark" href="/menu">Discover the menu <ArrowRight size={16}/></Link></div></section>

<section className="home-experience"><div className="home-experience-head"><div><div className="home-section-kicker">A PLACE TO PAUSE <span>✳</span></div><h2>Harbour views.<br/><em>Caribbean state of mind.</em></h2></div><p>Good company, easy afternoons and a setting that makes you want to stay a little longer.</p></div><div className="home-experience-grid"><div className="home-experience-main"><div className="home-experience-photo"/><span className="home-image-caption">YOUR LITTLE HARBOUR HIDEAWAY</span></div><div className="home-experience-side"><div className="home-evening-photo" role="img" aria-label="Caribbean Juice Bar in the evening"/><div><span className="home-mini-label">THE HARBOUR FEELING</span><h3>A little sunshine.<br/><em>A lot of soul.</em></h3><p>From slow afternoons to evenings by the water, Caribbean is a place to unwind, share good moments and enjoy the little things.</p><span className="home-mini-label">SANDY BEACH · PUTERI HARBOUR</span></div></div></div><div className="home-gallery-link"><span>REAL PEOPLE. REAL MOMENTS. YOUR PLACE BY THE WATER.</span><Link className="home-text-link" href="/gallery">See Caribbean moments <ArrowUpRight size={15}/></Link></div></section>

<section className="home-boutique" id="boutique"><div className="home-boutique-copy"><div className="home-section-kicker">MORE TO DISCOVER <span>✳</span></div><h2>Good finds.<br/><em>Good people.</em></h2><p>Take a look around our in-store boutique, with thoughtful finds, eco-friendly essentials and pieces from local makers.</p><a className="home-text-link" href="mailto:juicebarcaribbean@gmail.com?subject=Caribbean%20Juice%20Bar%20boutique">Ask us about the boutique <ArrowUpRight size={15}/></a></div><div className="home-boutique-photo" role="img" aria-label="Caribbean Juice Bar boutique"/></section>

<section className="home-quote"><div className="home-section-kicker">THE CARIBBEAN WAY <span>✳</span></div><div className="home-quote-mark">“</div><blockquote>Good things happen when you slow down and enjoy the moment.</blockquote><Link className="home-text-link" href="/menu">Make a visit of it <ArrowUpRight size={15}/></Link></section>

<section className="home-visit" id="visit"><div className="home-visit-photo"/><div className="home-visit-content"><div className="home-section-kicker">COME FIND US <span>✳</span></div><h2>Meet us by<br/><em>the water.</em></h2><p>Caribbean Juice Bar<br/>Sandy Beach, Puteri Harbour<br/>79100 Iskandar Puteri, Johor, Malaysia</p><div className="home-visit-actions"><a className="home-button-dark" href="https://www.google.com/maps/search/?api=1&query=Caribbean+Juice+Bar+Sandy+Beach+Puteri+Harbour" target="_blank" rel="noreferrer">Get directions <MapPin size={16}/></a><a className="home-text-link" href="https://wa.me/601111456022" target="_blank" rel="noreferrer">WhatsApp us <MessageCircle size={15}/></a></div><div className="home-hours"><h3><Clock3 size={17}/> Opening hours</h3>{hours.map(([d,t])=><div className="hours-row" key={d}><span>{d}</span><strong>{t}</strong></div>)}</div></div></section>

<footer className="footer home-footer"><Link href="/" className="wordmark footer-mark"><BrandLogo/></Link><p>Slow down. Fuel up. Enjoy the moment.</p><div className="footer-links"><a href="https://www.instagram.com/caribbean.jb/" target="_blank" rel="noreferrer"><Instagram size={16}/> Instagram</a><a href="mailto:juicebarcaribbean@gmail.com">Email us <ArrowUpRight size={14}/></a><Link href="/menu"><ShoppingBag size={15}/> Menu</Link></div><small>© {new Date().getFullYear()} Caribbean Juice Bar · Sandy Beach, Puteri Harbour</small></footer>
</main>}
