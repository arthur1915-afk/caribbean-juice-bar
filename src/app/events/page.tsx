import Link from "next/link";
import { CalendarDays, Music2, ArrowUpRight, Images } from "lucide-react";
import CartLink from "../../components/cart-link";
import BrandLogo from "../../components/brand-logo";

type EventItem = { title:string; tag:string; description:string; images:string[]; date:string; partner:string };

const events: EventItem[] = [
  { title: "Beach Volleyball", tag: "PLAY BY THE WATER", description: "Get active, bring your friends and enjoy a game by the harbour. Ball and net rental are available at Caribbean JB during opening hours. Ask our team for the equipment, leave a cash or ID deposit, and return everything before closing.", images: ["/images/events/IMG_7278.jpeg", "/images/events/IMG_7279.jpeg"], date: "Available during opening hours", partner: "Provided by Mindful Johor" },
  { title: "Karaoke Night", tag: "SING. CHEER. CONNECT.", description: "Your stage, your moment, your vibes. Enjoy refreshing juices, smoothies and special mocktails while sharing a song with friends. One complimentary song per person; sign up with our team on arrival. More songs? Just ask.", images: ["/images/events/IMG_7280.jpeg"], date: "Saturday, August 8 · 7:00 PM until close", partner: "In collaboration with Swell by Vamos" },
  { title: "New Year Vibes Bration", tag: "RING IN THE NEW YEAR", description: "Celebrate with reggae-inspired vibes, a free BBQ, a free fire dance and live performances. The lineup features Aru Peruzza Rob (JM), Jahvalion (MY), Tribe Sakai (SLK), Juzzthin & Aali.3GP (MY), Zam Ala Kazam (TH), Aman Damai Soundz (MY), Cukin “Riddim C” (MY), Rangga Muffin (MY), Selekta P (SG), Plus Six O (MY) and A Million Town (MY).", images: ["/images/events/IMG_7282.jpeg"], date: "Date and time to be confirmed", partner: "Caribbean Juice Bar JB" },
  { title: "Good Vibes Fest", tag: "GOOD VIBES · PUTERI HARBOUR", description: "A weekend of surfskate, beach volleyball, flea market finds, food trucks and DJ music at Caribbean Juice Bar. The Sunday sunset session featured DJ JU-C, while Saturday's live DJ session featured JB Soul.", images: ["/images/events/IMG_7344.jpeg", "/images/events/IMG_7343.jpeg", "/images/events/IMG_7348.jpeg", "/images/events/IMG_7347.jpeg", "/images/events/IMG_7346.jpeg", "/images/events/IMG_7345.jpeg"], date: "3–4 June · 3:00 PM–1:00 AM", partner: "Ocean Tribe Surfskate · Mindful Johor · Pasta by Sin · Vamos Coffee · JB Soul" },
  { title: "Food Truck Day", tag: "GOOD FOOD · GOOD COMPANY", description: "Caribbean Juice Bar teams up with Pasta by Sin for a relaxed food truck pop-up. Browse the setup, meet the team and enjoy freshly prepared pasta alongside the harbour.", images: ["/images/events/IMG_7340.jpeg", "/images/events/IMG_7339.jpeg", "/images/events/IMG_7341.jpeg"], date: "Date and time to be announced", partner: "In collaboration with Pasta by Sin" },
  { title: "Desaru Surfaris", tag: "CARIBBEAN OUT BY THE COAST", description: "A day out at Desaru Surfaris with the Caribbean Juice Bar crew, surf culture and good company.", images: ["/images/events/IMG_7349.jpeg"], date: "Past event", partner: "Caribbean Juice Bar JB" },
  { title: "Christmas at Caribbean", tag: "A LITTLE SEASONAL CHEER", description: "A little festive sparkle, tropical surroundings and good company. We love dressing up the bar for the season and sharing those special moments with our Caribbean community.", images: ["/images/events/IMG_7281.jpeg"], date: "Seasonal moments", partner: "Caribbean Juice Bar JB" }
];

function EventDetails({ event }: { event: EventItem }) {
  return <div className="events-card-details">
    <span><CalendarDays size={14}/>{event.date}</span>
    <span><Music2 size={14}/>{event.partner}</span>
  </div>;
}

export default function PastEventsPage() {
  const featured = events[0];
  const archive = events.slice(1);
  return <main className="editorial-page events-page">
    <header className="editorial-header">
      <Link href="/" className="editorial-brand" aria-label="Caribbean Juice Bar home"><BrandLogo/></Link>
      <nav><Link href="/">Home</Link><Link href="/menu">Menu</Link><Link href="/gallery">Gallery</Link><Link href="/collaborations">Collaborations</Link><CartLink/></nav>
    </header>
    <section className="events-hero-v2">
      <div className="events-hero-copy">
        <p className="kicker">GOOD TIMES, SHARED <span>✳</span> PUTERI HARBOUR</p>
        <h1>More than a<br/><em>place to hang.</em></h1>
        <p>Little moments, big sounds and good people. Take a look at what’s happening and the memories we’ve made together.</p>
        <a className="events-hero-link" href="#event-highlights">Explore the events <span>↓</span></a>
      </div>
      <div className="events-hero-art" aria-label="Beach volleyball at Caribbean Juice Bar">
        <img className="events-hero-photo-main" src={featured.images[0]} alt="Beach volleyball by the harbour"/>
        <img className="events-hero-photo-small" src={featured.images[1]} alt="Volleyball activity at Caribbean Juice Bar"/>
        <span className="events-photo-note">SUNSHINE. SEA BREEZE. GOOD COMPANY.</span>
      </div>
      <div className="events-hero-bottom"><span>THE CARIBBEAN COMMUNITY</span><span>EVENTS · MUSIC · EXPERIENCES</span></div>
    </section>
    <section className="events-featured-wrap" id="event-highlights">
      <div className="events-section-heading">
        <div><p className="kicker">MAKE A DAY OF IT</p><h2>At the bar<span>.</span></h2></div>
        <p>There’s always room for one more on the court, by the water or around the table.</p>
      </div>
      <article className="events-featured-card">
        <div className="events-featured-image"><img src={featured.images[0]} alt="Beach volleyball at Caribbean Juice Bar"/><span>ONGOING EXPERIENCE</span></div>
        <div className="events-featured-copy">
          <p className="kicker">{featured.tag}</p><h3>{featured.title}</h3><p>{featured.description}</p>
          <EventDetails event={featured}/>
        </div>
      </article>
    </section>
    <section className="events-archive">
      <div className="events-section-heading">
        <div><p className="kicker">A LOOK BACK</p><h2>Good times, <em>on repeat.</em></h2></div>
        <p>From live music and pop-ups to festive get-togethers, here are a few highlights from our community.</p>
      </div>
      <div className="events-card-grid">
        {archive.map((event, index) => <article className="events-card" key={event.title}>
          <div className="events-card-image"><img src={event.images[0]} alt={event.title+" event"}/>
            {event.images.length > 1 && <span className="events-image-count"><Images size={13}/>{event.images.length} photos</span>}
            <span className="events-card-number">0{index+2}</span>
          </div>
          <div className="events-card-copy"><p className="kicker">{event.tag}</p><h3>{event.title}</h3><p>{event.description}</p><EventDetails event={event}/></div>
        </article>)}
      </div>
    </section>
    <section className="events-contact-v2">
      <p className="kicker">THE NEXT GOOD THING IS AROUND THE CORNER</p>
      <h2>Save a little room<br/><em>for the unexpected.</em></h2>
      <p>Want to join the next gathering or bring an idea to life with us?</p>
      <a href="https://www.instagram.com/caribbean.jb/" target="_blank" rel="noreferrer">Follow us on Instagram <ArrowUpRight size={15}/></a>
    </section>
    <footer className="editorial-footer"><Link href="/">← Back to Caribbean Juice Bar</Link><Link href="/gallery">View gallery ↗</Link></footer>
  </main>;
}
