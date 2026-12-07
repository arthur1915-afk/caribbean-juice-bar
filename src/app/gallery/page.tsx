"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import CartLink from "../../components/cart-link";
import BrandLogo from "../../components/brand-logo";

const photos = [
  ["IMG_7190.jpeg","Harbour views","place"],["IMG_7191.jpeg","A taste of the good life","food"],["IMG_7192.jpeg","A little refreshment","food"],["IMG_7193.jpeg","Under the palms","place"],["IMG_7194.jpeg","Sips by the sea","food"],["IMG_7195.jpeg","Our little harbour hideaway","place"],["IMG_7196.jpeg","Freshly blended","food"],["IMG_7197.jpeg","Easy afternoons","people"],["IMG_7198.jpeg","Colour in every bowl","food"],["IMG_7199.jpeg","A closer look at our place","place"],["IMG_7200.jpeg","Good people, good energy","people"],["IMG_7201.jpeg","Right by the water","place"],["IMG_7202.jpeg","A seat with a view","place"],["IMG_7203.jpeg","A little corner of Caribbean","place"],["IMG_7204.jpeg","A place to slow down","place"],["IMG_7205.jpeg","Made for sunny days","food"],["IMG_7206.jpeg","Harbour-side moments","place"],["IMG_7207.jpeg","Fresh flavours","food"],["IMG_7208.jpeg","The Caribbean welcome","place"],["IMG_7209.jpeg","A quiet corner","place"],["IMG_7210.jpeg","Take in the view","place"],["IMG_7211.jpeg","A moment in the sunshine","people"],["IMG_7212.jpeg","The view from our deck","place"],["IMG_7213.jpeg","The place we call home","place"],["IMG_7214.jpeg","Little details","place"],["IMG_7215.jpeg","A taste of the tropics","food"],["IMG_7216.jpeg","Island-inspired details","place"],["IMG_7217.jpeg","Good vibes all around","people"],["IMG_7219.jpeg","Fresh from the bar","food"],["IMG_7220.jpeg","Cheers to the moment","food"],["IMG_7221.jpeg","A peek inside the boutique","place"],["IMG_7222.jpeg","After the sun goes down","place"],["IMG_7223.jpeg","The people make the place","people"],["IMG_7224.jpeg","Make yourself at home","people"],["IMG_7225.jpeg","Golden-hour views","place"],["IMG_7226.jpeg","A bowl full of goodness","food"],["IMG_7227.jpeg","A little treat","food"],["IMG_7228.jpeg","Welcome to Caribbean","place"],["IMG_7229.jpeg","Fresh, colourful and delicious","food"],["IMG_7230.jpeg","A refreshing pick-me-up","food"],["IMG_7231.jpeg","Good food, great views","food"],["IMG_7232.jpeg","Made to brighten your day","food"],["IMG_7233.jpeg","Music and memories","people"],["IMG_7234.jpeg","Evenings by the harbour","place"],["IMG_7235.jpeg","Something refreshing","food"],["IMG_7236.jpeg","Fresh fruit, island mood","food"],["IMG_7237.jpeg","A sunny welcome","place"],["IMG_7238.jpeg","A little tropical colour","food"],["IMG_7239.jpeg","Freshly made","food"],["IMG_7240.jpeg","Nature's colours","food"],["IMG_7241.jpeg","A moment to unwind","people"],["IMG_7242.jpeg","Tropical goodness","food"],["IMG_7243.jpeg","The little details","place"],["IMG_7244.jpeg","A feast for the eyes","food"],["IMG_7245.jpeg","A drink in the sunshine","food"],["IMG_7246.jpeg","Caribbean details","place"],["IMG_7247.jpeg","A little brand love","place"],["IMG_7248.jpeg","Cheers, Caribbean style","food"]
] as const;

const filters = [{id:"all",label:"All moments"},{id:"place",label:"The place"},{id:"food",label:"Food & drinks"},{id:"people",label:"People & moments"}] as const;

export default function GalleryPage(){
  const [filter,setFilter]=useState("all");
  const [active,setActive]=useState<number|null>(null);
  const [uploading,setUploading]=useState(false);
  const [uploadMessage,setUploadMessage]=useState("");
  const [selectedFile,setSelectedFile]=useState<File|null>(null);
  const visible=photos.map((p,i)=>({...p,index:i})).filter(p=>filter==="all"||p[2]===filter);
  const current=active===null?null:photos[active];
  const move=(direction:number)=>setActive(i=>i===null?null:(i+direction+photos.length)%photos.length);
  async function submitMoment(event:FormEvent<HTMLFormElement>){event.preventDefault();if(!selectedFile)return;setUploading(true);setUploadMessage("");const form=new FormData(event.currentTarget);form.set("file",selectedFile);try{const response=await fetch("/api/community-moments",{method:"POST",body:form});const result=await response.json();if(!response.ok)throw new Error(result.error||"We could not submit your moment. Please try again.");setUploadMessage("Thank you! Your moment has been sent to our team for review.");setSelectedFile(null);event.currentTarget.reset();}catch(error){setUploadMessage(error instanceof Error?error.message:"Something went wrong. Please try again.");}finally{setUploading(false);}}
  return <main className="editorial-page gallery-page">
    <header className="editorial-header"><Link href="/" className="editorial-brand"><BrandLogo/></Link><nav><Link href="/">Home</Link><Link href="/menu">Menu</Link><Link href="/events">Events</Link><Link href="/collaborations">Collaborations</Link><CartLink/></nav></header>
    <section className="editorial-hero gallery-hero"><p className="kicker">LIFE AT CARIBBEAN ✳</p><h1>Little moments.<br/><em>Caribbean memories.</em></h1><p>A glimpse of life at Caribbean Juice Bar — fresh flavours, easy afternoons, good people and moments by the harbour.</p><div className="gallery-count"><strong>{photos.length}</strong><span>moments to explore</span></div></section>
    <section className="gallery-explore" aria-label="Gallery filters"><div className="gallery-filter-row">{filters.map(f=><button key={f.id} className={filter===f.id?"active":""} onClick={()=>setFilter(f.id)}>{f.label}</button>)}</div><p>Showing {visible.length} {visible.length===1?"photo":"photos"}</p></section>
    <section className="photo-gallery" aria-label="Caribbean Juice Bar photo gallery">{visible.map((photo,i)=><button type="button" className={i%7===0?"gallery-card gallery-tall":"gallery-card"} key={photo[0]} onClick={()=>setActive(photo.index)} aria-label={"Open photo: "+photo[1]}><img src={"/images/gallery/"+photo[0]} alt={photo[1]} loading={i<6?"eager":"lazy"}/><span className="gallery-card-overlay"><span>{photo[1]}</span><span className="gallery-open-icon"><ArrowUpRight size={17}/></span></span></button>)}</section>
    <section className="community-submit" id="share-a-moment">
      <div className="community-submit-copy"><p className="kicker">A LITTLE SPACE FOR YOU ✳</p><h2>Be part of<br/><em>our moments.</em></h2><p>Have a lovely photo or video from your time at Caribbean Juice Bar? Share it with us. With your permission, our team may feature it in our community gallery.</p><p className="community-note">Every submission is reviewed by our team before it can appear publicly.</p></div>
      <form className="community-form" onSubmit={submitMoment}>
        <label>Your name<input name="name" type="text" required maxLength={80} placeholder="How should we credit you?"/></label>
        <label>Instagram handle <span>(optional)</span><input name="instagram" type="text" maxLength={80} placeholder="@yourhandle"/></label>
        <label>A little caption <span>(optional)</span><textarea name="caption" rows={3} maxLength={300} placeholder="Tell us about this moment…"/></label>
        <label className="community-file-label">Choose a photo or video<input type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime" required onChange={event=>setSelectedFile(event.target.files?.[0]||null)}/><small>{selectedFile?selectedFile.name:"JPG, PNG, WEBP, MP4 or MOV · up to 40 MB"}</small></label>
        <label className="community-consent"><input name="permission" type="checkbox" required value="yes"/><span>I confirm this is my content (or I have permission to share it) and give Caribbean Juice Bar permission to use it in its website and social media if approved. I understand it will be reviewed before publication.</span></label>
        <input name="website" type="text" tabIndex={-1} autoComplete="off" className="community-honeypot" aria-hidden="true"/>
        <button className="button button-dark community-submit-button" type="submit" disabled={uploading||!selectedFile}>{uploading?"Sending…":"Send your moment ↗"}</button>
        {uploadMessage&&<p className="community-feedback" role="status">{uploadMessage}</p>}
      </form>
    </section>
    <section className="gallery-bottom"><p>YOUR LITTLE CARIBBEAN ESCAPE</p><h2>Come make a moment with us.</h2><Link className="button button-dark" href="/menu">Explore the menu <ArrowUpRight size={15}/></Link></section>
    <footer className="editorial-footer"><Link href="/">← Back to Caribbean Juice Bar</Link><Link href="https://www.instagram.com/caribbean.jb/" target="_blank">Follow along on Instagram ↗</Link></footer>
    {current&&<div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={()=>setActive(null)}><button className="gallery-lightbox-close" onClick={()=>setActive(null)} aria-label="Close photo"><X/></button><button className="gallery-lightbox-arrow prev" onClick={e=>{e.stopPropagation();move(-1)}} aria-label="Previous photo"><ArrowLeft/></button><figure onClick={e=>e.stopPropagation()}><img src={"/images/gallery/"+current[0]} alt={current[1]}/><figcaption><span>{current[1]}</span><small>{active!+1} / {photos.length}</small></figcaption></figure><button className="gallery-lightbox-arrow next" onClick={e=>{e.stopPropagation();move(1)}} aria-label="Next photo"><ArrowRight/></button></div>}
  </main>
}
