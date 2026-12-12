"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import CartLink from "../../components/cart-link";
import BrandLogo from "../../components/brand-logo";
import { getSupabaseBrowserClient } from "../../lib/supabase-browser";

import { defaultGalleryPhotos } from "../../lib/default-gallery-items";

const filters = [{id:"all",label:"All moments"},{id:"place",label:"The place"},{id:"food",label:"Food & drinks"},{id:"people",label:"People & moments"}] as const;

export default function GalleryPage(){
  const [galleryPhotos,setGalleryPhotos]=useState<any[]>(defaultGalleryPhotos.map(([file,title,category])=>({media_url:"/images/gallery/"+file,title,category,image_position:"50% 50%"})));
  const [filter,setFilter]=useState("all");
  const [active,setActive]=useState<number|null>(null);
  const [uploading,setUploading]=useState(false);
  const [uploadMessage,setUploadMessage]=useState("");
  const [selectedFile,setSelectedFile]=useState<File|null>(null);
  useEffect(()=>{let alive=true;const supabase=getSupabaseBrowserClient();if(!supabase)return;supabase.from("gallery_items").select("title,caption,media_url,media_type,category,image_position,is_published,sort_order").eq("is_published",true).eq("media_type","image").order("sort_order",{ascending:true}).then(({data,error})=>{if(!alive||error||!data?.length)return;setGalleryPhotos(data.map(row=>({media_url:row.media_url,title:row.title||row.caption||"Caribbean moment",category:row.category||"place",image_position:row.image_position||"50% 50%"})));});return()=>{alive=false;};},[]);
  const visible=galleryPhotos.map((p,i)=>({...p,index:i})).filter(p=>filter==="all"||p.category===filter);
  const current=active===null?null:galleryPhotos[active];
  const move=(direction:number)=>setActive(i=>i===null?null:(i+direction+galleryPhotos.length)%galleryPhotos.length);
  async function submitMoment(event:FormEvent<HTMLFormElement>){event.preventDefault();if(!selectedFile)return;setUploading(true);setUploadMessage("");const form=new FormData(event.currentTarget);form.set("file",selectedFile);try{const response=await fetch("/api/community-moments",{method:"POST",body:form});const result=await response.json();if(!response.ok)throw new Error(result.error||"We could not submit your moment. Please try again.");setUploadMessage("Thank you! Your moment has been sent to our team for review.");setSelectedFile(null);event.currentTarget.reset();}catch(error){setUploadMessage(error instanceof Error?error.message:"Something went wrong. Please try again.");}finally{setUploading(false);}}
  return <main className="editorial-page gallery-page">
    <header className="editorial-header"><Link href="/" className="editorial-brand"><BrandLogo/></Link><nav><Link href="/">Home</Link><Link href="/menu">Menu</Link><Link href="/events">Events</Link><Link href="/collaborations">Collaborations</Link><CartLink/></nav></header>
    <section className="editorial-hero gallery-hero"><p className="kicker">LIFE AT CARIBBEAN ✳</p><h1>Little moments.<br/><em>Caribbean memories.</em></h1><p>A glimpse of life at Caribbean Juice Bar — fresh flavours, easy afternoons, good people and moments by the harbour.</p><div className="gallery-count"><strong>{galleryPhotos.length}</strong><span>moments to explore</span></div></section>
    <section className="gallery-explore" aria-label="Gallery filters"><div className="gallery-filter-row">{filters.map(f=><button key={f.id} className={filter===f.id?"active":""} onClick={()=>setFilter(f.id)}>{f.label}</button>)}</div><p>Showing {visible.length} {visible.length===1?"photo":"photos"}</p></section>
    <section className="photo-gallery" aria-label="Caribbean Juice Bar photo gallery">{visible.map((photo,i)=><button type="button" className={i%7===0?"gallery-card gallery-tall":"gallery-card"} key={photo.media_url} onClick={()=>setActive(photo.index)} aria-label={"Open photo: "+photo.title}><img src={photo.media_url} alt={photo.title} style={{objectPosition:photo.image_position||"50% 50%"}} loading={i<6?"eager":"lazy"}/><span className="gallery-card-overlay"><span>{photo.title}</span><span className="gallery-open-icon"><ArrowUpRight size={17}/></span></span></button>)}</section>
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
    {current&&<div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={()=>setActive(null)}><button className="gallery-lightbox-close" onClick={()=>setActive(null)} aria-label="Close photo"><X/></button><button className="gallery-lightbox-arrow prev" onClick={e=>{e.stopPropagation();move(-1)}} aria-label="Previous photo"><ArrowLeft/></button><figure onClick={e=>e.stopPropagation()}><img src={current.media_url} alt={current.title} style={{objectPosition:current.image_position||"50% 50%"}}/><figcaption><span>{current.title}</span><small>{active!+1} / {galleryPhotos.length}</small></figcaption></figure><button className="gallery-lightbox-arrow next" onClick={e=>{e.stopPropagation();move(1)}} aria-label="Next photo"><ArrowRight/></button></div>}
  </main>
}
