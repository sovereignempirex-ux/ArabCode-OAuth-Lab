const root="https://arabcode-oauth-lab.sovereign-empirex.workers.dev", callback=root+"/oauth/callback";
const random=()=>crypto.randomUUID().replaceAll("-","")+crypto.randomUUID().replaceAll("-","");
async function challenge(v){
 const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(v));
 return btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
}
export default {async fetch(req,env){
 const url=new URL(req.url), p=url.pathname, q=url.searchParams;
 const headers={"Cache-Control":"no-store","Referrer-Policy":"same-origin","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'","Content-Type":"text/html;charset=utf-8"};
 const cookie=(value,age)=>headers["Set-Cookie"]="__Host-flow="+value+"; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age="+age;
 const redirect=location=>new Response(null,{status:303,headers:{...headers,Location:location}});
 const live=env.CLIENT_ID && env.AUTH_URL?.startsWith("https://") && env.TOKEN_URL?.startsWith("https://");
 const page=(title,body,status=200)=>new Response(`<!doctype html><html dir="rtl" lang="ar"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Arab Code · OAuth Lab</title><style>body{background:#091525;color:#edf6ff;font:17px/1.8 Tahoma;margin:0}main{max-width:580px;margin:9vh auto;padding:30px}small,a{color:#61e8ca}article{background:#12243a;border:1px solid #294159;padding:24px;border-radius:20px}button{background:#61e8ca;color:#092331;font:bold 16px Tahoma;border:none;border-radius:10px;padding:14px 22px;cursor:pointer}code{display:block;direction:ltr;overflow-wrap:anywhere;background:#091525;padding:12px;color:#bee1ff}p{color:#bfd0e1}</style><main><small dir="ltr">VANITAS / OAUTH LAB</small><h1>${title}</h1><article>${body}</article><p><a href="/">صفحة التجربة</a> · <a href="https://arabcode.bmg-inc.web.id/ar/login">دخول عرب كود الرسمي ↗</a></p></main></html>`,{headers,status});
 const form=(path,label)=>`<form action="${path}" method="post"><button>${label}</button></form>`;
 if(req.method==="POST" && req.headers.get("Origin")!==root) return page("طلب غير صالح","",403);
 if(p==="/" && req.method==="GET"){
 const n=await env.DB.prepare("SELECT COALESCE(SUM(total),0) AS n FROM runs").first("n");
 return page(q.has("done")?"رجعت لصفحة التجربة":"تجربة تسجيل الدخول",`<p>${live?"تم إعداد مزوّد المصادقة.":"المحاكاة بتختبر الرجوع والتحقق من الطلب من غير استخدام حساب حقيقي. الربط بعرب كود لسه مش مفعّل."}</p>${form("/start",live?"بدء المصادقة":"ابدأ المحاكاة")}<p>رابط الرجوع · Redirect URI</p><code>${callback}</code><p>التجارب المكتملة: ${n} · بنحفظ العدد فقط.</p>`);
 }
 if(p==="/start" && req.method==="POST"){
 const state=random(),v=random(),c=await challenge(v);
 cookie([state,v,Date.now(),live?"live":"demo"].join("."),300);
 const dest=new URL(live?env.AUTH_URL:root+"/demo");
 const params={client_id:live?env.CLIENT_ID:"demo",redirect_uri:callback,response_type:"code",state,code_challenge:c,code_challenge_method:"S256"};
 if(live && env.SCOPE)params.scope=env.SCOPE;
 for(const [k,val] of Object.entries(params))dest.searchParams.set(k,val);
 return redirect(dest.href);
 }
 const [state,v,time,mode]=(req.headers.get("Cookie")?.match(/(?:^|; *)__Host-flow=([^;]+)/)?.[1]||"").split(".");
 const fail=()=>page("تعذّر التحقق","ارجع لصفحة التجربة وابدأ طلب جديد.",400);
 if(!state||!v||state!==q.get("state")||!(Date.now()-Number(time)<300000)||mode!==(live?"live":"demo"))return fail();
 if(p==="/demo"&&!live&&q.get("code_challenge")===await challenge(v)){
 if(req.method==="GET")return page("حساب تجريبي","<p>الموافقة هترجعك للمشروع من غير مشاركة أي بيانات.</p>"+form("","موافقة تجريبية"));
 if(req.method==="POST")return redirect(callback+"?"+new URLSearchParams({state,code:await challenge(v+state)}));
 }
 if(p!=="/oauth/callback"||req.method!=="GET")return fail();
 cookie("",0);
 const code=q.get("code");
 if(!code||q.has("error"))return fail();
 if(live){
 const fields={client_id:env.CLIENT_ID,grant_type:"authorization_code",redirect_uri:callback,code,code_verifier:v};
 if(env.CLIENT_SECRET)fields.client_secret=env.CLIENT_SECRET;
 const response=await fetch(env.TOKEN_URL,{method:"POST",body:new URLSearchParams(fields),headers:{Accept:"application/json"},redirect:"error"}).catch(()=>null);
 if(!response?.ok||!(await response.json().catch(()=>null))?.access_token)return fail();
 }else if(code!==await challenge(v+state))return fail();
 await env.DB.prepare("INSERT INTO runs(kind,total) VALUES (?,1) ON CONFLICT(kind) DO UPDATE SET total=total+1").bind(mode).run();
 return page(live?"نجح تبادل الكود":"نجحت المحاكاة","تم التحقق من الطلب وتحديث العدّاد.");
}};
