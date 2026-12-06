import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
const MAX_VIDEO_BYTES = 40 * 1024 * 1024;
const allowedTypes: Record<string,string> = {
  "image/jpeg":"jpg",
  "image/png":"png",
  "image/webp":"webp",
  "video/mp4":"mp4",
  "video/quicktime":"mov"
};

export async function POST(request: NextRequest) {
  const form = await request.formData();
  if (String(form.get("website") || "").trim()) return NextResponse.json({ ok: true });
  const name = String(form.get("name") || "").trim().slice(0,80);
  const instagram = String(form.get("instagram") || "").trim().replace(/^@/,"").slice(0,80);
  const caption = String(form.get("caption") || "").trim().slice(0,300);
  const permission = form.get("permission") === "yes";
  const file = form.get("file");
  if (!name || !permission || !(file instanceof File)) return NextResponse.json({error:"Please add your name, choose a file and agree to the permission statement."},{status:400});
  const extension = allowedTypes[file.type];
  if (!extension) return NextResponse.json({error:"Please upload a JPG, PNG, WEBP, MP4 or MOV file."},{status:400});
  const isVideo = file.type.startsWith("video/");
  if (file.size < 1 || file.size > (isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES)) return NextResponse.json({error:isVideo?"Videos must be 40 MB or smaller.":"Photos must be 15 MB or smaller."},{status:400});
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) return NextResponse.json({error:"Photo submissions are not configured yet. Please contact the team directly."},{status:503});
  const path = `${new Date().toISOString().slice(0,10)}/${crypto.randomUUID()}.${extension}`;
  const bytes = await file.arrayBuffer();
  const upload = await fetch(`${supabaseUrl}/storage/v1/object/community-moments/${path}`,{
    method:"POST",
    headers:{"Authorization":`Bearer ${serviceKey}`,"apikey":serviceKey,"Content-Type":file.type,"x-upsert":"false"},
    body:bytes
  });
  if(!upload.ok) return NextResponse.json({error:"We couldn't store that file. Please try again later."},{status:502});
  const record = await fetch(`${supabaseUrl}/rest/v1/community_moments`,{
    method:"POST",
    headers:{"Authorization":`Bearer ${serviceKey}`,"apikey":serviceKey,"Content-Type":"application/json","Prefer":"return=minimal"},
    body:JSON.stringify({name,instagram:instagram||null,caption:caption||null,storage_path:path,media_type:isVideo?"video":"image",status:"pending",permission_granted:true})
  });
  if(!record.ok){
    await fetch(`${supabaseUrl}/storage/v1/object/community-moments/${path}`,{method:"DELETE",headers:{"Authorization":`Bearer ${serviceKey}`,"apikey":serviceKey}});
    return NextResponse.json({error:"Your file was received but the submission could not be registered. Please try again."},{status:502});
  }
  return NextResponse.json({ok:true});
}
