import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MessageCircle, Music2, Users, Sparkles, CalendarDays } from "lucide-react";
import CartLink from "../../components/cart-link";
import BrandLogo from "../../components/brand-logo";

const partners = [
  { number:"01", type:"COFFEE ROASTERY", name:"Vamos", suffix:"COFFEE ROASTERY", image:"https://1.bp.blogspot.com/-X_5ILvYUT3s/XseJQD0CuvI/AAAAAAACoM8/uwbveY7x018_1osjscl9QrewZFGOgjiJwCLcBGAsYHQ/s1600/Annotation%2B2020-05-22%2B1408191111.jpg", imageAlt:"Vamos Coffee Roastery coffee bag", description:"Our supplier for locally roasted coffee and homemade cold brew, bottled plastic-free.", url:"https://www.vamoscoffeestore.com/", action:"Visit website", mark:"V" },
  { number:"02", type:"HANDMADE JEWELRY", name:"Tangan", suffix:"JEWELRY", image:"https://tanganjewellery.com/cdn/shop/files/IMG_4344_jpg.jpg?v=1714139534", imageAlt:"Handmade Tangan Jewellery earrings", description:"Originated with the Malay word Tangan, meaning hand. Every piece is handmade by Malaysian artisans in small batches.", url:"https://www.instagram.com/tanganjewelry/", action:"Explore on Instagram", mark:"T" },
  { number:"03", type:"KOMBUCHA", name:"Muunchew", suffix:"", image:"https://static.wixstatic.com/media/6740d9_e97b3503d5d54242b8cc914a0991d5e7~mv2.jpg/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/6740d9_e97b3503d5d54242b8cc914a0991d5e7~mv2.jpg", imageAlt:"Muunchew kombucha bottles", description:"Our supplier for locally crafted kombucha — vegan, raw and glass bottled.", url:"https://www.muunchew.com/", action:"Visit website", mark:"M" },
  { number:"04", type:"COMMUNITY MOVEMENT", name:"Trash Hero", suffix:"", image:"https://static.wixstatic.com/media/5b4bfb_449b1a66f2824ac182f906d55a69a7e3~mv2.jpg/v1/fill/w_1000%2Ch_662%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01/5b4bfb_449b1a66f2824ac182f906d55a69a7e3~mv2.jpg", imageAlt:"Trash Hero beach cleanup volunteers in Langkawi", description:"A movement that motivates and supports people around the world to clean up and prevent plastic waste. We are part of its bottle refill programme, with Trash Hero bottles available in store.", url:"https://trashhero.org/", action:"Discover the movement", mark:"TH" },
  { number:"05", type:"ZERO WASTE", name:"Minus Zero", suffix:"WASTE", image:"https://zerowastemalaysia.org/zerowaste/wp-content/uploads/2022/02/Screenshot-2020-05-23-at-4.01.53-PM-1024x1019.png", imageAlt:"Minus Zero Waste reusable low-waste parcel packaging", description:"Find a range of their zero-waste and eco-friendly products in our shop.", url:"https://www.minuszerowaste.com/", action:"Visit website", mark:"−" },
  { number:"06", type:"DESARU COAST", name:"Desaru", suffix:"SURFARIS", image:"https://dh7n5x4o1fca6.cloudfront.net/api/v1/loka/download/optimize/assets_loka/attraction/desaru-surfaris/image/d4.jpg?format=jpeg&quality=85&width=1200", imageAlt:"Surfer riding a wave at Desaru Surfaris", description:"Experience the beach vibes along Desaru Coast with activities like surfing, skating, camping and BBQ at Desaru Beach.", url:"https://www.instagram.com/desaru_surfaris/", action:"Explore on Instagram", mark:"D" }
];

const opportunities = [
  { icon:Sparkles, title:"Brand partnerships", text:"Product collaborations, pop-ups, sampling and creative activations." },
  { icon:CalendarDays, title:"Events & experiences", text:"Music nights, workshops, launches, private gatherings and more." },
  { icon:Users, title:"Creators & community", text:"Connect with local creators, artists, photographers and community groups." },
  { icon:Music2, title:"Food, drinks & lifestyle", text:"Guest menus, tasting sessions and lifestyle concepts." }
];

export default function CollaborationsPage() {
  const email = "mailto:juicebarcaribbean@gmail.com?subject=Collaboration%20with%20Caribbean%20Juice%20Bar";
  return <main className="editorial-page collaborations-page collab-v2">
    <header className="editorial-header">
      <Link href="/" className="editorial-brand"><BrandLogo/></Link>
      <nav><Link href="/">Home</Link><Link href="/menu">Menu</Link><Link href="/gallery">Gallery</Link><Link href="/events">Events</Link><Link href="/collaborations">Collaborations</Link><CartLink/></nav>
    </header>

    <section className="collab-hero-v2">
      <div className="collab-hero-copy">
        <p className="kicker">CARIBBEAN JUICE BAR · PUTERI HARBOUR</p>
        <h1>Good things<br/>happen <em>together.</em></h1>
        <p>We team up with local businesses, makers and organisations who share our love for good experiences and a more thoughtful community.</p>
        <a className="collab-hero-link" href="#our-partners">MEET OUR COLLABORATORS <span>↓</span></a>
      </div>
      <div className="collab-hero-visual">
        <img src="https://static.wixstatic.com/media/67bd81_c9f9ec231db3498e982fea464d098939~mv2.jpg/v1/fill/w_1200,h_900,al_c,q_85/67bd81_c9f9ec231db3498e982fea464d098939~mv2.jpg" alt="Surfers enjoying the waves by the coast"/>
        <span>LOCAL CONNECTIONS. SHARED VALUES.</span>
      </div>
      <div className="collab-hero-bottom"><span>GOOD PEOPLE, GOOD ENERGY</span><span>JOHOR · MALAYSIA</span></div>
    </section>

    <section className="collab-statement">
      <p className="kicker">BETTER TOGETHER ✳</p>
      <h2>Local talent. Shared values.<br/><em>A community that grows together.</em></h2>
      <p>From locally made drinks and handmade pieces to environmental initiatives and beach experiences, these are some of the people and organisations we’re happy to be connected with.</p>
    </section>

    <section className="collab-partners-v2" id="our-partners">
      <div className="collab-section-heading">
        <div><p className="kicker">OUR COLLABORATORS</p><h2>Good company.</h2></div>
        <span>01 — 06 / PARTNERS</span>
      </div>
      <div className="collab-partner-grid-v2">
        {partners.map(partner => <article className="collab-partner-card-v2" key={partner.number}>
          <div className="collab-partner-photo"><img src={partner.image} alt={partner.imageAlt} loading="lazy"/><span>{partner.number} / {partner.type}</span></div>
          <div className="collab-partner-name"><h3>{partner.name}</h3>{partner.suffix && <small>{partner.suffix}</small>}</div>
          <p>{partner.description}</p>
          <a href={partner.url} target="_blank" rel="noreferrer">{partner.action} <ArrowUpRight size={15}/></a>
        </article>)}
      </div>
    </section>

    <section className="collab-feature">
      <div className="collab-feature-image"><img src="https://static.wixstatic.com/media/67bd81_4413175270dc4e538022310f4fd13dcf~mv2.jpeg/v1/fill/w_1200,h_900,al_c,q_85/67bd81_4413175270dc4e538022310f4fd13dcf~mv2.jpeg" alt="Caribbean Juice Bar by the harbour"/></div>
      <div className="collab-feature-copy"><p className="kicker">MADE FOR THE HARBOUR</p><h2>More than a<br/><em>place to meet.</em></h2><p>We love turning good ideas into shared experiences — from food and drink pop-ups to music, creative events and community initiatives.</p><a href="https://www.instagram.com/caribbean.jb/" target="_blank" rel="noreferrer">See what’s happening <ArrowUpRight size={15}/></a></div>
    </section>

    <section className="collab-opportunities">
      <div className="collab-section-heading"><div><p className="kicker">WAYS TO WORK TOGETHER</p><h2>Have an idea?</h2></div><span>OPEN TO GOOD IDEAS</span></div>
      <div className="collab-opportunity-grid">{opportunities.map((item,i) => <article key={item.title}><span>0{i+1}</span><item.icon size={20}/><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>

    <section className="collab-contact-v2">
      <p className="kicker">LET’S CREATE SOMETHING</p>
      <h2>Your idea could be<br/><em>the next good thing.</em></h2>
      <p>Tell us a little about yourself and what you have in mind. We’d love to hear from you.</p>
      <div className="collab-actions"><a href={email}><Mail size={15}/> Send us an email <ArrowUpRight size={14}/></a><a href="https://wa.me/601111456022?text=Hi%20Caribbean%20Juice%20Bar%2C%20I%27d%20like%20to%20discuss%20a%20collaboration." target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp us</a></div>
    </section>
    <footer className="editorial-footer"><Link href="/">← Back to Caribbean Juice Bar</Link><a href="https://www.instagram.com/caribbean.jb/" target="_blank" rel="noreferrer"><Instagram size={14}/> Follow along ↗</a></footer>
  </main>;
}
