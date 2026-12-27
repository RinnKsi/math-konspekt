// Deploy separately to Cloudflare Workers with an AI binding and a private
// MATHNOTE_ACCESS_CODE secret. Never put that code in the public repository.
const ORIGIN='https://rinnksi.github.io';
const MODEL='@cf/meta/llama-3.3-70b-instruct-fp8-fast';
const recent=new Map();
export default {
 async fetch(request,env){
  const origin=request.headers.get('Origin');
  const headers={'Content-Type':'application/json','Cache-Control':'no-store','Vary':'Origin','Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Allow-Methods':'POST, OPTIONS'};
  const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
  if(origin!==ORIGIN)return json({error:'Origin not allowed'},403);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(request.method!=='POST')return json({error:'Method not allowed'},405);
  if(!env.MATHNOTE_ACCESS_CODE||env.MATHNOTE_ACCESS_CODE.length<24||request.headers.get('Authorization')!=='Bearer '+env.MATHNOTE_ACCESS_CODE)return json({error:'Unauthorized'},401);
  try{
   if(Number(request.headers.get('Content-Length')||0)>64000)return json({error:'Payload too large'},413);
   const raw=await request.text();if(raw.length>64000)return json({error:'Payload too large'},413);
   const body=JSON.parse(raw);
   if(body.health===true)return json({ok:Boolean(env.AI)});
   if(!Array.isArray(body.messages)||body.messages.length>10||!body.messages.every(m=>['system','user','assistant'].includes(m.role)&&typeof m.content==='string'&&m.content.length<=16000))return json({error:'Invalid messages'},400);
   const now=Date.now();const previous=recent.get('account')||[];const window=previous.filter(t=>now-t<60000);if(window.length>=8)return json({error:'Too many requests'},429);window.push(now);recent.set('account',window);
   const result=await env.AI.run(MODEL,{messages:body.messages,max_tokens:1600,temperature:0.25});
   const answer=result.response??result.choices?.[0]?.message?.content;
   if(typeof answer!=='string'||!answer.trim())return json({error:'Model unavailable'},502);
   return json({answer});
  }catch(e){return json({error:'Request failed'},502)}
 }
};
