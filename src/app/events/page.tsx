"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "../../lib/supabase-browser";
import { CalendarDays, Music2, ArrowUpRight, Instagram } from "lucide-react";
import CartLink from "../../components/cart-link";
import BrandLogo from "../../components/brand-logo";

type EventItem = { title:string; tag:string; description:string; images:string[]; date:string; partner:string };

const goodVibes: EventItem = {
  title: "Good Vibes Fest",
  tag: "GOOD VIBES · PUTERI HARBOUR",
  description: "A weekend of surfskate, beach volleyball, flea market finds, food trucks and DJ music at Caribbean Juice Bar. Saturday brought a live DJ session with JB Soul, followed by a Sunday sunset session with DJ JU-C.",
  images: ["/images/events/IMG_7345.jpeg", "/images/events/IMG_7346.jpeg", "/images/events/IMG_7347.jpeg", "/images/events/IMG_7343.jpeg", "/images/events/IMG_7348.jpeg", "/images/events/IMG_7344.jpeg"],
  date: "3–4 June · 3:00 PM–1:00 AM",
  partner: "Ocean Tribe Surfskate · Mindful Johor · Pasta by Sin · Vamos Coffee · JB Soul"
};

const otherEvents: EventItem[] = [
  { title: "Beach Volleyball", tag: "PLAY BY THE WATER", description: "Get active, bring your friends and enjoy a game by the harbour. Ball and net rental are available at Caribbean JB during opening hours. Ask our team for the equipment, leave a cash or ID deposit, and return everything before closing.", images: ["/images/events/IMG_7278.jpeg", "/images/events/IMG_7279.jpeg"], date: "Available during opening hours", partner: "Provided by Mindful Johor" },
  { title: "Karaoke Night", tag: "SING. CHEER. CONNECT.", description: "Your stage, your moment, your vibes. Enjoy refreshing juices, smoothies and special mocktails while sharing a song with friends. One complimentary song per person; sign up with our team on arrival. More songs? Just ask.", images: ["/images/events/IMG_7280.jpeg"], date: "Saturday, August 8 · 7:00 PM until close", partner: "In collaboration with Swell by Vamos" },
  { title: "New Year Vibes Bration", tag: "RING IN THE NEW YEAR", description: "Celebrate with reggae-inspired vibes, a free BBQ, a free fire dance and live performances featuring artists and sound crews from Malaysia and beyond.", images: ["/images/events/IMG_7282.jpeg"], date: "Date and time to be confirmed", partner: "Caribbean Juice Bar JB" },
  { title: "Food Truck Day", tag: "GOOD FOOD · GOOD COMPANY", description: "Caribbean Juice Bar teams up with Pasta by Sin for a relaxed food truck pop-up. Browse the setup, meet the team and enjoy freshly prepared pasta alongside the harbour.", images: ["/images/events/IMG_7340.jpeg", "/images/events/IMG_7339.jpeg", "/images/events/IMG_7341.jpeg"], date: "Date and time to be announced", partner: "In collaboration with Pasta by Sin" },
  { title: "Desaru Surfaris", tag: "CARIBBEAN OUT BY THE COAST", description: "A day out at Desaru Surfaris with the Caribbean Juice Bar crew, surf culture and good company.", images: ["/images/events/IMG_7349.jpeg"], date: "Past event", partner: "Caribbean Juice Bar JB" },
  { title: "Christmas at Caribbean", tag: "A LITTLE SEASONAL CHEER", description: "A little festive sparkle, tropical surroundings and good company. We love dressing up the bar for the season and sharing those special moments with our Caribbean community.", images: ["/images/events/IMG_7281.jpeg"], date: "Seasonal moments", partner: "Caribbean Juice Bar JB" }
];

function EventMeta({event}:{event:EventItem}) {
  return <div className="events-meta-clean"><span><CalendarDays size={14}/>{event.date}</span><span><Music2 size={14}/>{event.partner}</span></div>;
}

export default function PastEventsPage() {
  const [displayEvents,setDisplayEvents]=useState(otherEvents);
  useEffect(()=>{let alive=true;const supabase=getSupabaseBrowserClient();if(!supabase)return;supabase.from("events").select("title,description,event_date,image_url,event_type,location,is_published,sort_order").eq("is_published",true).order("sort_order",{ascending:true}).then(({data,error})=>{if(!alive||error||!data?.length)return;setDisplayEvents(data.map((row,index)=>({title:row.title,tag:(row.event_type||"EVENT").toUpperCase()+" · CARIBBEAN JUICE BAR",description:row.description||"",images:row.image_url?[row.image_url]:[],date:row.event_date?new Date(row.event_date).toLocaleString("en-MY",{dateStyle:"medium",timeStyle:"short"}):"Date to be announced",partner:row.location||"Caribbean Juice Bar JB"})));});return()=>{alive=false;};},[]);
  return <main className="editorial-page events-page-clean">
    <header className="editorial-header">
      <Link href="/" className="editorial-brand" aria-label="Caribbean Juice Bar home"><BrandLogo/></Link>
      <nav><Link href="/">Home</Link><Link href="/menu">Menu</Link><Link href="/gallery">Gallery</Link><Link href="/collaborations">Collaborations</Link><CartLink/></nav>
    </header>

    <section className="events-clean-hero">
      <div className="events-clean-hero-copy">
        <p className="kicker">CARIBBEAN JUICE BAR · PUTERI HARBOUR</p>
        <h1>Good people.<br/><em>Great moments.</em></h1>
        <p>Music, movement, food and a little time by the water. This is what our community gets up to.</p>
        <a href="#good-vibes" className="events-clean-scroll">SCROLL TO THE GOOD STUFF <span>↓</span></a>
      </div>
      <div className="events-clean-hero-image">
        <img src="/images/events/IMG_7345.jpeg" alt="DJ performing at Good Vibes Fest"/>
        <div className="events-clean-image-caption"><span>LIVE DJ SESSIONS</span><span>GOOD VIBES FEST</span></div>
      </div>
    </section>

    <section className="good-vibes-feature" id="good-vibes">
      <div className="good-vibes-heading">
        <div><p className="kicker">EVENT SPOTLIGHT · 01</p><h2>Good Vibes<br/><em>Fest.</em></h2></div>
        <p>Two days of music, surfskate, beach volleyball, flea market finds, food trucks and harbour-side energy.</p>
      </div>
      <div className="good-vibes-gallery">
        <figure className="gv-photo gv-dj-main"><img src={goodVibes.images[0]} alt="DJ performing live at Good Vibes Fest"/><figcaption>Live DJ session</figcaption></figure>
        <figure className="gv-photo gv-dj-second"><img src={goodVibes.images[1]} alt="DJ performing at the decks"/><figcaption>Behind the decks</figcaption></figure>
        <figure className="gv-photo gv-poster"><img src={goodVibes.images[3]} alt="Good Vibes Fest Saturday poster featuring JB Soul"/></figure>
        <figure className="gv-photo gv-dj-third"><img src={goodVibes.images[2]} alt="Good Vibes Fest event setup"/></figure>
        <figure className="gv-photo gv-poster"><img src={goodVibes.images[4]} alt="Good Vibes Fest Sunday poster featuring DJ JU-C"/></figure>
        <figure className="gv-photo gv-poster gv-main-poster"><img src={goodVibes.images[5]} alt="Good Vibes Fest event programme poster"/></figure>
      </div>
      <div className="good-vibes-footer"><p>{goodVibes.description}</p><EventMeta event={goodVibes}/></div>
    </section>

    <section className="events-other-clean">
      <div className="events-other-heading"><p className="kicker">MORE FROM OUR COMMUNITY</p><h2>And the memories<br/><em>keep coming.</em></h2></div>
      <div className="events-other-grid">
        {displayEvents.map((event,index)=><article className={"event-clean-card"+(event.title==="Food Truck Day"?" event-food-truck":"")} key={event.title}>
          {event.title==="Food Truck Day" && event.images.length>1 ? <div className="food-truck-photo-grid">
            <figure className="food-truck-photo food-truck-photo-main"><img src={event.images[0]} alt="Pasta by Sin food truck pop-up at Caribbean Juice Bar"/><span>0{index+2}</span></figure>
            {event.images.slice(1).map((src,photoIndex)=><figure className="food-truck-photo" key={src}><img src={src} alt={"Food Truck Day photo "+(photoIndex+2)}/></figure>)}
          </div> : <div className="event-clean-card-image">{event.images[0] ? <img src={event.images[0]} alt={event.title+" at Caribbean Juice Bar"}/> : <div className="event-image-placeholder"/>}<span>0{index+2}</span></div>}
          <div className="event-clean-card-body"><p className="kicker">{event.tag}</p><h3>{event.title}</h3><p>{event.description}</p><EventMeta event={event}/></div>
        </article>)}
      </div>
    </section>

    <section className="events-clean-cta">
      <p className="kicker">BE PART OF THE NEXT ONE</p>
      <h2>See you at<br/><em>the next gathering.</em></h2>
      <p>Follow along for upcoming events, music nights and community get-togethers.</p>
      <a href="https://www.instagram.com/caribbean.jb/" target="_blank" rel="noreferrer">Follow Caribbean on Instagram <ArrowUpRight size={15}/></a>
    </section>
    <footer className="editorial-footer"><Link href="/">← Back to Caribbean Juice Bar</Link><Link href="/gallery">View gallery ↗</Link></footer>
  </main>;
}
