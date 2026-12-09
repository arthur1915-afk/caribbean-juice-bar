"use client";
import {useEffect,useState,type ChangeEvent} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {getSupabaseBrowserClient} from "../../../lib/supabase-browser";
import {ArrowLeft,ImagePlus,Save,RefreshCw,CheckCircle2} from "lucide-react";

type Entry={id?:string;content_value:string};
const groups=[
 {title:"Our Caribbean Story",description:"Main heading, introduction and the two photographs shown beside the story.",fields:[
  {key:"story_lead",label:"Short introductory line",kind:"text"},
  {key:"story_intro",label:"Story paragraph",kind:"textarea"},
  {key:"story_image_main",label:"Main story photograph",kind:"image"},
  {key:"story_image_detail",label:"Second story photograph",kind:"image"}
 ]},
 {title:"Our values",description:"Edit the three value cards shown below the story photographs.",fields:[
  {key:"community_title",label:"01 · Community title",kind:"text"},{key:"community_text",label:"01 · Community description",kind:"textarea"},
  {key:"sustainability_title",label:"02 · Planet title",kind:"text"},{key:"sustainability_text",label:"02 · Planet description",kind:"textarea"},
  {key:"quality_title",label:"03 · Quality title",kind:"text"},{key:"quality_text",label:"03 · Quality description",kind:"textarea"}
 ]},
 {title:"What we're serving",description:"Edit the serving introduction, photographs and the three product highlights.",fields:[
  {key:"serving_intro",label:"Serving introduction",kind:"textarea"},
  {key:"serving_image_juices",label:"Juices & smoothies photograph",kind:"image"},
  {key:"serving_image_bowls",label:"Bowls & bites photograph",kind:"image"},
  {key:"serving_coldpress_title",label:"Highlight 01 · Title",kind:"text"},{key:"serving_coldpress_text",label:"Highlight 01 · Description",kind:"textarea"},
  {key:"serving_sugar_title",label:"Highlight 02 · Title",kind:"text"},{key:"serving_sugar_text",label:"Highlight 02 · Description",kind:"textarea"},
  {key:"serving_ice_title",label:"Highlight 03 · Title",kind:"text"},{key:"serving_ice_text",label:"Highlight 03 · Description",kind:"textarea"}
 ]}
] as const;
const defaults:Record<string,string>={
 story_lead:"A little island spirit, poured fresh in Puteri Harbour.",
 story_intro:"At Caribbean Juice Bar, we bring vibrant flavours and colour to your day. We use locally sourced produce whenever possible, choosing fresh ingredients that capture the bright, feel-good spirit of the islands.",
 story_image_main:"https://static.wixstatic.com/media/67bd81_63c90b3ec92c48c89430cf183712fb34~mv2.jpeg/v1/crop/x_72,y_0,w_935,h_1221/fill/w_900,h_900,al_c,q_85/WhatsApp%20Image%202024-05-30%20at%2013_27_58.jpeg",
 story_image_detail:"https://static.wixstatic.com/media/67bd81_0b46c4506333411286ed1357675ff925~mv2.jpeg/v1/crop/x_20,y_0,w_982,h_1280/fill/w_750,h_900,al_c,q_85/WhatsApp%20Image%202024-09-10%20at%2012_56_59%20%281%29.jpeg",
 community_title:"Island Community",community_text:"More than a place to grab a drink, we're a relaxed meeting point where locals and visitors can come together, share a moment and savour a taste of the tropics.",
 sustainability_title:"Sustainable Practices",sustainability_text:"We aim to make thoughtful choices, from eco-conscious packaging to supporting local producers whenever we can. Better habits make a difference.",
 quality_title:"Pure Integrity",quality_text:"We believe in keeping things honest. Every ingredient is chosen with care, so the natural flavour of what goes into your glass can shine through.",
 serving_intro:"From vibrant vegan juices and creamy smoothies to wellness shots, smoothie bowls and delicious vegan snacks, there's something for a quick pick-me-up, a light meal or a little treat.",
 serving_image_juices:"https://static.wixstatic.com/media/67bd81_0b46c4506333411286ed1357675ff925~mv2.jpeg/v1/crop/x_20,y_0,w_982,h_1280/fill/w_700,h_850,al_c,q_85/WhatsApp%20Image%202024-09-10%20at%2012_56_59%20%281%29.jpeg",
 serving_image_bowls:"https://static.wixstatic.com/media/67bd81_63c90b3ec92c48c89430cf183712fb34~mv2.jpeg/v1/crop/x_72,y_0,w_935,h_1221/fill/w_700,h_850,al_c,q_85/WhatsApp%20Image%202024-05-30%20at%2013_27_58.jpeg",
 serving_coldpress_title:"Cold-pressed, made in-house",serving_coldpress_text:"Our own juices, freshly prepared in daily batches.",
 serving_sugar_title:"No added sugar",serving_sugar_text:"Fresh flavour without adding sugar to our juices.",
 serving_ice_title:"No ice fillers",serving_ice_text:"Our smoothies and bowls are made without ice fillers."
};
export default function HomepageEditor(){
 const router=useRouter();const supabase=getSupabaseBrowserClient();
 const [entries,setEntries]=useState<Record<string,Entry>>({});
 const [loading,setLoading]=useState(true);const [saving,setSaving]=useState(false);const [uploading,setUploading]=useState<string|null>(null);const [message,setMessage]=useState("");
 async function getToken(){const {data:{session}}=await supabase?.auth.getSession()??{data:{session:null}};return session?.access_token||"";}
 async function load(){
  if(!supabase){setMessage("Supabase is not configured.");setLoading(false);return;}
  const token=await getToken();if(!token){router.replace("/admin");return;}
  const {data:{user}}=await supabase.auth.getUser();if(!user){router.replace("/admin");return;}
  const r=await fetch("/api/admin/content?table=site_content",{headers:{Authorization:"Bearer "+token}});
  const j=await r.json();if(!r.ok){setMessage(j.error||"Could not load homepage content.");setLoading(false);return;}
  const next:Record<string,Entry>={};(j.items||[]).forEach((row:any)=>{next[row.content_key]={id:row.id,content_value:String(row.content_value??"")};});
  setEntries(next);setLoading(false);setMessage("");
 }
 useEffect(()=>{void load();},[]);
 function current(key:string){return entries[key]?.content_value??defaults[key]??"";}
 function change(key:string,value:string){setEntries(old=>({...old,[key]:{...old[key],content_value:value}}));}
 async function upload(key:string,file?:File){
  if(!file||!supabase)return;setUploading(key);setMessage("");
  const ext=file.name.split(".").pop()?.toLowerCase()||"jpg";const path="homepage/"+key+"-"+Date.now()+"."+ext;
  const {error}=await supabase.storage.from("caribbean-media").upload(path,file,{upsert:false,contentType:file.type});
  if(error){setMessage("Upload failed: "+error.message);setUploading(null);return;}
  const {data}=supabase.storage.from("caribbean-media").getPublicUrl(path);change(key,data.publicUrl);setUploading(null);setMessage("Image uploaded. Remember to save your changes.");
 }
 async function save(){
  setSaving(true);setMessage("");const token=await getToken();if(!token){setMessage("Your session expired. Sign in again.");setSaving(false);return;}
  try{
   for(const group of groups)for(const field of group.fields){
    const key=field.key;const value=current(key);const existing=entries[key];
    const method=existing?.id?"PATCH":"POST";
    const body=existing?.id?{table:"site_content",id:existing.id,item:{content_key:key,content_value:value}}:{table:"site_content",item:{content_key:key,content_value:value}};
    const response=await fetch("/api/admin/content",{method,headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify(body)});
    const result=await response.json();if(!response.ok)throw new Error(result.error||"Could not save "+field.label);
    if(result.item?.id)setEntries(old=>({...old,[key]:{id:result.item.id,content_value:value}}));
   }
   setMessage("Homepage content saved and published.");router.refresh();
  }catch(error){setMessage(error instanceof Error?error.message:"Could not save homepage content.");}
  setSaving(false);
 }
 return <main className="homepage-editor-page">
  <header className="homepage-editor-header"><Link href="/admin"><ArrowLeft size={16}/> Back to admin</Link><div><span>CARIBBEAN JUICE BAR · CONTENT STUDIO</span><h1>Homepage <em>editor.</em></h1><p>Choose the exact photo or wording you want to change. Save once to publish all your edits.</p></div></header>
  <div className="homepage-editor-body">
   <div className="homepage-editor-toolbar"><div><strong>Homepage story & serving</strong><small>Changes apply to the live homepage after saving.</small></div><button onClick={()=>void load()} disabled={loading||saving}><RefreshCw size={15}/> Refresh</button></div>
   {message&&<p className="homepage-editor-message">{message}</p>}
   {loading?<div className="homepage-editor-loading">Loading your existing homepage content…</div>:groups.map(group=><section className="homepage-editor-group" key={group.title}><div className="homepage-editor-group-heading"><span>EDIT SECTION</span><h2>{group.title}</h2><p>{group.description}</p></div><div className="homepage-editor-fields">{group.fields.map(field=><div className={"homepage-editor-field "+(field.kind==="image"?"is-image":"")} key={field.key}>
    <label htmlFor={field.key}>{field.label}</label>
    {field.kind==="image"?<><div className="homepage-editor-image-preview">{current(field.key)?<img src={current(field.key)} alt={field.label}/>:<div>No image selected</div>}</div><input id={field.key} value={current(field.key)} onChange={e=>change(field.key,e.target.value)} placeholder="Image URL (or upload below)"/><label className="homepage-editor-upload"><ImagePlus size={16}/>{uploading===field.key?"Uploading…":"Replace this picture"}<input type="file" accept="image/*" disabled={!!uploading} onChange={(e:ChangeEvent<HTMLInputElement>)=>void upload(field.key,e.target.files?.[0])}/></label></>:field.kind==="textarea"?<textarea id={field.key} rows={4} value={current(field.key)} onChange={e=>change(field.key,e.target.value)}/>:<input id={field.key} value={current(field.key)} onChange={e=>change(field.key,e.target.value)}/>}
   </div>)}</div></section>)}
   {!loading&&<div className="homepage-editor-savebar"><span>Review your changes before publishing.</span><button onClick={()=>void save()} disabled={saving||!!uploading}><Save size={16}/>{saving?"Saving…":"Save & publish homepage"}</button></div>}
  </div>
 </main>;
}
