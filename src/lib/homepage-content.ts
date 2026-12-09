import { createClient } from "@supabase/supabase-js";

export const homepageContentKeys = [
  "story_lead","story_intro","story_image_main","story_image_detail",
  "community_title","community_text","sustainability_title","sustainability_text",
  "quality_title","quality_text","serving_intro","serving_image_juices","serving_image_bowls",
  "serving_coldpress_title","serving_coldpress_text","serving_sugar_title","serving_sugar_text",
  "serving_ice_title","serving_ice_text"
] as const;

export async function getHomepageContent(): Promise<Record<string,string>> {
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!key) {
    console.error("[homepage-content] Missing Supabase server environment variables.");
    return {};
  }

  // Always fetch the latest published content. Next.js must not cache the
  // Supabase REST response, otherwise newly uploaded image URLs can stay stale.
  const db=createClient(url,key,{
    auth:{persistSession:false,autoRefreshToken:false},
    global:{
      fetch:(input,init)=>fetch(input,{...init,cache:"no-store"})
    }
  });
  const {data,error}=await db.from("site_content")
    .select("content_key,content_value")
    .in("content_key",[...homepageContentKeys]);

  if(error) {
    console.error("[homepage-content] Could not load published homepage content:",error.message);
    return {};
  }
  return Object.fromEntries((data||[]).map((row:any)=>[
    row.content_key,
    String(row.content_value??"")
  ]));
}
