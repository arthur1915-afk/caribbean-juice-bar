import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MessageCircle, Music2, Users, Sparkles, CalendarDays } from "lucide-react";
import CartLink from "../../components/cart-link";
import BrandLogo from "../../components/brand-logo";

const opportunities = [
  { icon: Sparkles, number: "01", title: "Brand partnerships", text: "Bring your brand to Caribbean. We’re open to thoughtful product collaborations, pop-ups, sampling and creative activations that feel right for our community." },
  { icon: CalendarDays, number: "02", title: "Events & experiences", text: "Have an idea for a music night, workshop, launch, private gathering or something a little different? Let’s make the space part of the experience." },
  { icon: Users, number: "03", title: "Creators & community", text: "We love connecting with local creators, artists, photographers and people who bring good energy. Let’s create something worth sharing." },
  { icon: Music2, number: "04", title: "Food, drinks & lifestyle", text: "From guest menus and tasting sessions to lifestyle and wellness concepts, we’re happy to explore collaborations that complement the Caribbean spirit." }
];

export default function CollaborationsPage() {
  const email = "mailto:juicebarcaribbean@gmail.com?subject=Collaboration%20with%20Caribbean%20Juice%20Bar";
  return <main className="editorial-page collaborations-page">
    <header className="editorial-header">
      <Link href="/" className="editorial-brand"><BrandLogo/></Link>
      <nav><Link href="/">Home</Link><Link href="/menu">Menu</Link><Link href="/gallery">Gallery</Link><Link href="/events">Events</Link><Link href="/collaborations">Collaborations</Link><CartLink/></nav>
    </header>
    <section className="collab-hero">
      <p className="kicker">GOOD PEOPLE. GOOD IDEAS. ✳</p>
      <h1>Let’s make<br/><em>something happen.</em></h1>
      <p>We’re always up for meeting good people and exploring ideas that bring the community together. If you have a collaboration in mind, we’d love to hear about it.</p>
    </section>
    <section className="collab-intro">
      <div><p className="kicker">BETTER TOGETHER ✳</p><h2>Different ideas.<br/><em>Shared moments.</em></h2></div>
      <div><p>Caribbean Juice Bar is more than a place to grab a refreshing drink. It’s a relaxed space by the water for people to connect, discover something new and enjoy the moment.</p><p>Whether you’re a brand, creator, artist, event organiser or a member of our local community, tell us what you’re thinking. We’re open to ideas that feel authentic, creative and fun.</p></div>
    </section>
    <section className="collab-intro">
      <div><p className="kicker">A RECENT COLLABORATION ✳</p><h2>Food Truck Day<br/><em>with Pasta by Sin.</em></h2></div>
      <div><p>We’re bringing a little extra flavour to the harbour with Pasta by Sin. Our Food Truck Day collaboration celebrates good food, creative local businesses and the kind of relaxed moments that bring people together.</p><p>Dates and timings will be announced through our Instagram Stories. Follow along so you don’t miss the update.</p><a className="home-text-link" href="https://www.instagram.com/caribbean.jb/" target="_blank" rel="noreferrer">Follow our updates <ArrowUpRight size={15}/></a></div>
    </section>
    <section className="collab-partners" aria-label="Our collaborators">
      <div className="collab-partners-heading">
        <p className="kicker">GOOD COMPANY ✳</p>
        <h2>People we’re<br/><em>happy to share the table with.</em></h2>
        <p>We’re proud to have connected with local makers, independent businesses and organisations whose ideas reflect the spirit of our community.</p>
      </div>
      <div className="collab-partners-grid">
        <article className="collab-partner"><span>01 / COFFEE</span><h3>Vamos Coffee Roastery</h3><p>Our supplier for locally roasted coffee and homemade cold brew, bottled plastic-free.</p><a href="https://www.vamoscoffeestore.com/" target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={14}/></a></article>
        <article className="collab-partner"><span>02 / HANDMADE</span><h3>Tangan Jewelry</h3><p>Inspired by the Malay word “Tangan”, meaning hand. Handmade by Malaysian artisans in small batches.</p><a href="https://www.instagram.com/tanganjewellery/" target="_blank" rel="noreferrer">Explore on Instagram <ArrowUpRight size={14}/></a></article>
        <article className="collab-partner"><span>03 / KOMBUCHA</span><h3>Muunchew</h3><p>Locally crafted kombucha that is vegan and raw, served in glass bottles.</p><a href="https://www.muunchew.com/" target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={14}/></a></article>
        <article className="collab-partner"><span>04 / COMMUNITY</span><h3>Trash Hero</h3><p>A volunteer-led movement inspiring communities to clean up and prevent plastic waste. Caribbean Juice Bar has been part of its bottle refill programme.</p><a href="https://trashhero.org/" target="_blank" rel="noreferrer">Discover Trash Hero <ArrowUpRight size={14}/></a></article>
        <article className="collab-partner"><span>05 / LOW WASTE</span><h3>Minus Zero Waste</h3><p>A range of zero-waste and eco-friendly products featured in our shop.</p><a href="https://www.minuszerowaste.com/" target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={14}/></a></article>
        <article className="collab-partner"><span>06 / DESARU COAST</span><h3>Desaru Surfaris</h3><p>Beach experiences along Desaru Coast, including surfing, skating, camping and BBQ by the beach.</p><a href="https://www.instagram.com/desaru_surfaris/" target="_blank" rel="noreferrer">Explore on Instagram <ArrowUpRight size={14}/></a></article>
      </div>
    </section>
    <section className="collab-types" aria-label="Collaboration opportunities">
      {opportunities.map(item => <article className="collab-type" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
    </section>
    <section className="collab-contact">
      <div><p className="kicker">HAVE AN IDEA? ✳</p><h2>Let’s start with<br/><em>a conversation.</em></h2><p>Share a little about yourself, your idea and what you’d like to create together. Our team will be happy to hear from you.</p>
        <div className="collab-actions"><a href={email}><Mail size={15}/> Send an email <ArrowUpRight size={14}/></a><a href="https://wa.me/601111456022?text=Hi%20Caribbean%20Juice%20Bar%2C%20I%27d%20like%20to%20discuss%20a%20collaboration." target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp us</a></div>
      </div>
    </section>
    <footer className="editorial-footer"><Link href="/">← Back to Caribbean Juice Bar</Link><a href="https://www.instagram.com/caribbean.jb/" target="_blank" rel="noreferrer"><Instagram size={14}/> Follow along ↗</a></footer>
  </main>;
}
