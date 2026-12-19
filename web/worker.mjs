const root="https://arabcode-oauth-lab.sovereign-empirex.workers.dev";
const random=()=>crypto.randomUUID().replaceAll("-","")+crypto.randomUUID().replaceAll("-","");
async function challenge(v){
 const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(v));
 return btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
}
export default {async fetch(req,env){
 const url=new URL(req.url), p=url.pathname, q=url.searchParams;
 const headers={"Cache-Control":"no-store","Referrer-Policy":"same-origin","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'self' https://vanitasx.com https://arabcode.bmg-inc.web.id; base-uri 'none'","Content-Type":"text/html;charset=utf-8"};
 const cookie=(value,age)=>headers["Set-Cookie"]="__Host-flow="+value+"; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age="+age;
 const redirect=location=>new Response(null,{status:303,headers:{...headers,Location:location}});
 const van=p==="/vanitas"||p==="/vanitas/start"||p==="/vanitas/callback";
 const callback=root+(van?"/vanitas/callback":"/oauth/callback");
 const provider=van?"https://vanitasx.com":"https://arabcode.bmg-inc.web.id";
 const key=/^[A-Za-z0-9_-]{43}$/;
 const live=van||key.test(env.CLIENT_ID)&&key.test(env.CLIENT_SECRET)&&env.CLIENT_ID!==env.CLIENT_SECRET;
 const escapeText=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
 const nonce=random();
 headers["Content-Security-Policy"]+="; script-src 'nonce-"+nonce+"'";
 const page=(title,body,status=200)=>new Response(`<!doctype html>
<html dir="rtl" lang="ar"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title.replace(/<[^>]*>/g,' ')} | OAuth Lab</title><style>
*{box-sizing:border-box}body{margin:0;color:#f6f5ff;background:radial-gradient(ellipse at 23% 42%,#201746,transparent 48%),#090911;font:16px/1.85 Tahoma,Arial,sans-serif;min-height:100vh}
main{width:min(1080px,90%);margin:auto}header,footer,.line,.brand,.uri,.button{display:flex;align-items:center;justify-content:space-between;gap:12px}
header,footer{padding:24px 0;color:#aaa8c2;font-size:14px}header{border-bottom:1px solid #ffffff17}
.brand{font:bold 21px Arial;color:white;letter-spacing:-.6px}.brand b{background:#7855f2;padding:8px;border-radius:11px;font:bold 18px monospace}
a{color:#cec6f9;text-decoration:none}a:hover{text-decoration:underline}
section{display:grid;grid-template-columns:1.12fr 1fr;align-items:center;padding:52px 0;min-height:56vh;gap:24px}
small{display:inline-flex;align-items:center;gap:9px;color:#cdbdff;background:#211a39;border:1px solid #443270;border-radius:30px;padding:4px 14px}
small:before{content:"";width:7px;height:7px;border-radius:50%;background:#b296ff;box-shadow:0 0 10px #af83ff}
h1{font-size:clamp(34px,4vw,58px);line-height:1.45;margin:16px 0}p{color:#b8b7cc;margin:0 0 25px;max-width:460px;font-size:17px}

/* From Uiverse.io by rrr63 - Tags: button, hover, outlined, bootsrap button */
.button {
  font-size: 17px;
  padding: 15px 35px;
  border-radius: 14px;
  outline: 2px solid #7554ef;
  outline-offset: 0px;
  background: #7554ef;
  border: 0;
  font-weight: bolder;
  color: white;
  transition: all .1s ease-in-out;
  cursor: pointer;
}

.button:hover {
  outline-offset: 3px;
  outline: 3px solid #7554ef;
}

.button{justify-content:center;gap:28px;min-height:54px;font-family:inherit;box-shadow:0 10px 36px #6845ee38}
.button:after{content:"←";font:24px Arial}form{margin:0}
figure{margin:0;position:relative;background:radial-gradient(#8676d642 1px,transparent 1.4px) center/17px 17px;mask-image:radial-gradient(ellipse,black 54%,transparent 74%)}
figure svg{display:block;width:100%;max-height:420px}
.orbit{transform-origin:200px 200px;animation:spin 32s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
/* React Bits ShinyText by David Haz, adapted to fixed CSS stops */
em{font-style:normal;color:#b19aff}
@supports(color:color-mix(in srgb,red,blue)){em{background:linear-gradient(110deg,color-mix(in srgb,#b19aff,white 0%) 32%,color-mix(in srgb,#b19aff,white 10%) 35.2%,color-mix(in srgb,#b19aff,white 35%) 38.4%,color-mix(in srgb,#b19aff,white 65%) 41.6%,color-mix(in srgb,#b19aff,white 90%) 44.8%,color-mix(in srgb,#b19aff,white 100%) 48%,color-mix(in srgb,#b19aff,white 100%) 52%,color-mix(in srgb,#b19aff,white 90%) 55.2%,color-mix(in srgb,#b19aff,white 65%) 58.4%,color-mix(in srgb,#b19aff,white 35%) 61.6%,color-mix(in srgb,#b19aff,white 10%) 64.8%,color-mix(in srgb,#b19aff,white 0%) 68%) 100% 0/260% 100%;background-clip:text;color:transparent;animation:shine 6s ease-in-out infinite}}
@keyframes shine{0%,25%{background-position:100% 0}75%,100%{background-position:0 0}}
aside{padding:22px 26px;background:#151423e6;border:1px solid #302d45;border-radius:20px}
.line span{color:#aaa6c1;font:13px monospace}.uri{margin-top:13px;background:#0c0c16;border:1px solid #302e46;border-radius:12px;padding:10px 14px}
code{overflow-wrap:anywhere;font:14px/1.7 monospace;color:#d0ccea}
#copy{display:flex;align-items:center;gap:7px;border:1px solid #484065;background:#26203d;color:#e3daff;padding:9px 14px;border-radius:9px;font:14px Tahoma;cursor:pointer;white-space:nowrap}
#copy:hover{background:#392b65}footer{flex-wrap:wrap}footer strong{color:#cabaff}
@media(max-width:720px){header,footer{font-size:12px;padding:16px 0}.brand{font-size:17px}section{grid-template-columns:1fr;padding:16px 0 28px;gap:0;text-align:center}figure{grid-row:1}figure svg{height:185px}h1{margin:10px 0}p{margin:0 auto 20px;font-size:15px}.button{width:100%}aside{padding:15px}.uri{flex-wrap:wrap}code{font-size:12px}.line span{font-size:11px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style><main>
<header><a class="brand" dir="ltr" href="/"><b>&lt;/&gt;</b> OAuth Lab</a><a href="${van?"/":"/vanitas"}">${van?"تجربة عرب كود":"تجربة Vanitas API"} ↗</a></header>
<section><div><small>${live?"اتصال بالمزوّد":"وضع المحاكاة"}</small><h1>${title}</h1>${body}</div>
<figure aria-hidden="true"><svg viewBox="0 0 400 400" fill="none">
<defs><radialGradient id="halo"><stop stop-color="#7546ff" stop-opacity=".65"/><stop offset="1" stop-color="#6737fa" stop-opacity="0"/></radialGradient>
<linearGradient id="face" x2=".65" y2="1"><stop stop-color="#eee5ff"/><stop offset=".36" stop-color="#9b80ff"/><stop offset="1" stop-color="#4322b3"/></linearGradient>
<linearGradient id="edge"><stop stop-color="#ab94ff"/><stop offset=".5" stop-color="#3c239f"/><stop offset="1" stop-color="#967cff"/></linearGradient></defs>
<circle cx="200" cy="200" r="200" fill="url(#halo)"/>
<g class="orbit" stroke="#a68aff" stroke-opacity=".42"><circle cx="200" cy="200" r="168" stroke-dasharray="3 6"/><circle cx="200" cy="200" r="138"/><ellipse cx="200" cy="200" rx="188" ry="87" transform="rotate(-30 200 200)"/><circle cx="62" cy="200" r="6" fill="#d6caff"/><circle cx="368" cy="200" r="8" fill="#855bff"/><circle cx="200" cy="62" r="4" fill="white"/></g>
<path id="shield" d="M200 88 Q244 117 293 125 V193 Q293 268 200 319 Q107 268 107 193 V125 Q156 117 200 88Z" fill="url(#edge)" transform="translate(0 7)"/>
<path d="M200 88 Q244 117 293 125 V193 Q293 268 200 319 Q107 268 107 193 V125 Q156 117 200 88Z" fill="url(#face)" stroke="#e3d9ff" stroke-width="2"/>
<path d="M200 104 Q239 128 278 137 V193 Q278 259 200 301 Q122 259 122 193 V137 Q161 128 200 104Z" stroke="#fff" stroke-opacity=".5" fill="#3716a6" fill-opacity=".28"/>
<g stroke="white" stroke-width="12" stroke-linecap="round"><circle cx="200" cy="184" r="24"/><path d="M200 209V253M201 242H215M201 226H211"/></g></svg></figure></section>
<aside><div class="line"><strong>رابط الرجوع</strong><span>REDIRECT URI</span></div>
<div class="uri" dir="ltr"><code>${callback}</code><button id="copy" dir="rtl"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="7" width="11" height="11" rx="2"/><path d="M4 13H2V2H13V4"/></svg><span aria-live="polite">نسخ</span></button></div></aside>
<footer><span>${live?"بنحفظ بصمة الحساب وعدد التجارب، واسم العرض في الجلسة لمدة ٨ ساعات.":"قاعدة البيانات بتحفظ عدد التجارب فقط."}</span><span dir="ltr">VANITAS / OAuth 2.0</span></footer></main>
<script nonce="${nonce}">const copy=document.querySelector('#copy');copy.onclick=async()=>{const label=copy.querySelector('span');try{await navigator.clipboard.writeText(document.querySelector('code').textContent);label.textContent='تم النسخ'}catch{label.textContent='انسخ يدويًا';window.getSelection().selectAllChildren(document.querySelector('code'))}setTimeout(()=>label.textContent='نسخ',2200)}</script></html>`,{headers,status});
 const form=(path,label)=>`<form action="${path}" method="post"><button class="button">${label}</button></form>`;
 if(req.method==="POST" && req.headers.get("Origin")!==root) return page("طلب غير صالح","",403);
 const db=(sql,...args)=>env.DB.prepare(sql).bind(...args);
 const readCookie=name=>(req.headers.get("Cookie")||"").split(/; */).find(x=>x.startsWith(name+"="))?.slice(name.length+1)||"";
 const sessionKey=await challenge(readCookie("__Host-lab"));
 const sessionCookie=(value,age)=>"__Host-lab="+value+"; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age="+age;
 if(p==="/logout"&&req.method==="POST"){
   await db("DELETE FROM lab_sessions WHERE sid=?",sessionKey).run();
   headers["Set-Cookie"]=sessionCookie("",0);
   return redirect("/");
 }
 if(p==="/me"&&req.method==="GET"){
   const row=await db("SELECT label,source FROM lab_sessions WHERE sid=? AND expires>?",sessionKey,Date.now()).first();
   if(!row)return page("مفيش جلسة نشطة",'<a href="/">تسجيل الدخول</a>',401);
   return page("تم التحقق من حسابك",`<p>أهلًا، <bdi>${escapeText(row.label)}</bdi><br>تسجيل الدخول عبر ${row.source==="vanitas"?"Vanitas":"عرب كود"}</p>`+form("/logout","تسجيل الخروج"));
 }
 const validClient=id=>/^vnt_oa_(?!sec_)[A-Za-z0-9_-]{4,150}$/.test(id);
 if(p==="/vanitas"&&req.method==="GET")return page("تسجيل الدخول<br><em>مع Vanitas API</em>",`<p>سجّل تطبيق Public في <a href="https://vanitasx.com/">منصة فانيتاس</a> برابط الرجوع أدناه وصلاحية profile. أدخل المعرّف العام فقط.</p>
 <form method="post" action="/vanitas/start"><label>Client ID<input required autocomplete="off" name="client" dir="ltr" maxlength="157" pattern="vnt_oa_(?!sec_)[A-Za-z0-9_\\-]{4,150}" placeholder="vnt_oa_…" style="display:block;width:100%;margin:10px 0 24px;padding:16px;background:#151423;color:white;border:1px solid #7561b8;border-radius:12px"></label><button class="button">الدخول بحساب فانيتاس</button></form>`);
 if(p==="/" && req.method==="GET"){
 const n=await env.DB.prepare("SELECT COALESCE(SUM(total),0) AS n FROM runs").first("n");
 return page("جرّب تسجيل الدخول<br><em>مع عرب كود</em>",`<p>${live?"هتنتقل لعرب كود للموافقة على مشاركة ملفك الشخصي.":"اختبر الموافقة والرجوع للتطبيق من غير حساب حقيقي. الربط المباشر بعرب كود لسه مش مفعّل."}</p>${form("/start",live?"الدخول بحساب عرب كود":"ابدأ المحاكاة")}<div style="margin-top:18px;color:#bbb4d3;font-size:14px">التجارب المكتملة: ${n}</div>`);
 }
 if((p==="/start"||p==="/vanitas/start") && req.method==="POST"){
 const client=van?new URLSearchParams((await req.text()).slice(0,256)).get("client"):env.CLIENT_ID;
 if(van&&!validClient(client))return page("معرّف غير صالح",'<a href="/vanitas">استخدم المعرّف العام فقط</a>',400);
 const state=random(),v=random(),c=await challenge(v);
 const flow=random(), now=Date.now();
 await env.DB.batch([
   db("DELETE FROM pending_auth WHERE expires<=?",now),
   db("DELETE FROM lab_sessions WHERE expires<=?",now),
   db("INSERT INTO pending_auth VALUES (?,?,?,?,?,?)",await challenge(flow),state,v,van?"vanitas":live?"live":"demo",client||"",now+300000)
 ]);
 cookie(flow,300);
 const dest=new URL(van?provider+"/oauth/consent":live?provider+"/ar/oauth/authorize":root+"/demo");
 const params={client_id:live?client:"demo",redirect_uri:callback,response_type:"code",state,code_challenge:c,code_challenge_method:van?"s256":"S256"};
 if(live)params.scope="profile";
 for(const [k,val] of Object.entries(params))dest.searchParams.set(k,val);
 return redirect(dest.href);
 }
 const flowKey=await challenge(readCookie("__Host-flow"));
 const fail=(reason="انتهت صلاحية الطلب أو بياناته غير صحيحة.")=>page("تعذّر التحقق",`<p>${reason}</p><a href="${van?"/vanitas":"/"}">ابدأ من جديد ←</a>`,400);
 if(q.getAll("state").length!==1||!(/^[a-f0-9]{64}$/).test(q.get("state")))return fail();
 const isDemo=p==="/demo"&&!live;
 if(!isDemo&&(p!==(van?"/vanitas/callback":"/oauth/callback")||req.method!=="GET"))return fail();
 const clause=" WHERE sid=? AND state=? AND expires>? AND mode=?";
 const pending=await db(isDemo?"SELECT * FROM pending_auth"+clause:"DELETE FROM pending_auth"+clause+" RETURNING *",flowKey,q.get("state"),Date.now(),van?"vanitas":live?"live":"demo").first();
 if(!pending||(!isDemo&&pending.client!==(van?pending.client:env.CLIENT_ID||"")))return fail();
 const {state,verifier:v,mode,client:publicId}=pending;
 if(p==="/demo"&&!live&&q.get("code_challenge")===await challenge(v)){
 if(req.method==="GET")return page("حساب تجريبي","<p>الموافقة هترجعك للمشروع من غير مشاركة أي بيانات.</p>"+form("","موافقة تجريبية")+'<a href="/">إلغاء</a>');
 if(req.method==="POST")return redirect(callback+"?"+new URLSearchParams({state,code:await challenge(v+state)}));
 }
 if(p!==(van?"/vanitas/callback":"/oauth/callback")||req.method!=="GET")return fail();
 cookie("",0);
 const code=q.get("code");
 if(q.get("error")==="access_denied")return page("اتلغى طلب الدخول",'<a href="/">الرجوع للتجربة</a>');
 if(!code||q.getAll("code").length!==1||q.has("error"))return fail();
 let display="";
 if(live){
 const fields={client_id:van?publicId:env.CLIENT_ID,grant_type:"authorization_code",redirect_uri:callback,code,code_verifier:v};
 const auth={};
 if(!van){
   if(!key.test(code))return fail();
   delete fields.client_id;
   auth.Authorization="Basic "+btoa(env.CLIENT_ID+":"+env.CLIENT_SECRET);
 }
 const request=async(stage,endpoint,options)=>{
   try{
     const result=await fetch(endpoint,{...options,signal:AbortSignal.timeout(8000),redirect:"manual"});
     if(!result.ok)console.warn(stage,result.status);
     return result;
   }catch(e){
     const kind=e.name==="TimeoutError"?"timeout":"network";
     console.warn(stage,kind);
     return {ok:false,status:kind,json:async()=>null};
   }
 };
 const response=await request("token",provider+(van?"/api/v1/oauth/token":"/api/oauth/token"),{method:"POST",body:van?JSON.stringify(fields):new URLSearchParams(fields).toString(),headers:{...auth,"Content-Type":van?"application/json":"application/x-www-form-urlencoded",Accept:"application/json"},redirect:"error"}).catch(()=>null);
 const token=await response?.json().catch(()=>null);
 if(!response?.ok)return fail("تعذّر تبادل الكود · "+(response?.status||0)+" "+(["invalid_client","invalid_grant","invalid_request","temporarily_unavailable"].includes(token?.error)?token.error:""));
 if(!token||token.token_type!=="Bearer"||(van?!/^vnt_at_[A-Za-z0-9._~-]+$/.test(token.access_token):(!key.test(token.access_token)||token.scope!=="profile")))return fail("استجابة التوكن غير مطابقة.");
 const info=await request("userinfo",provider+(van?"/api/v1/oauth/userinfo":"/api/oauth/userinfo"),{
   headers:{Authorization:"Bearer "+token.access_token,Accept:"application/json"},redirect:"error"
 }).catch(()=>null);
 const user=info?.ok?await info.json().catch(()=>null):null;
 if(van&&user)user.id=user.sub;
 if(!van&&info?.ok&&(!key.test(user?.id)||typeof user?.name!=="string"||typeof user?.username!=="string"))return fail("بيانات الحساب غير مطابقة.");
 if(typeof user?.id!=="string"||!user.id.trim()||user.id.length>256)return fail("تعذّر جلب الملف الشخصي · "+(info?.status||0));
 const subject=await challenge(provider+"|"+publicId+"|"+user.id);
 const sid=random();
 const label=String(user.name||user.preferred_username||user.username||"مستخدم").slice(0,128);
 await env.DB.batch([
   db("INSERT INTO accounts(subject) VALUES (?) ON CONFLICT(subject) DO NOTHING",subject),
   db("DELETE FROM lab_sessions WHERE sid=?",sessionKey),
   db("INSERT INTO lab_sessions VALUES (?,?,?,?,?)",await challenge(sid),subject,label,mode,Date.now()+28800000),
   db("INSERT INTO runs(kind,total) VALUES (?,1) ON CONFLICT(kind) DO UPDATE SET total=total+1",mode)
 ]);
 const out=redirect("/me");
 out.headers.append("Set-Cookie",sessionCookie(sid,28800));
 return out;
 }else if(code!==await challenge(v+state))return fail();
 await env.DB.prepare("INSERT INTO runs(kind,total) VALUES (?,1) ON CONFLICT(kind) DO UPDATE SET total=total+1").bind(mode).run();
 return page(live?"تم التحقق من حسابك":"نجحت المحاكاة",display+'<p>تم التحقق من الطلب وتحديث العدّاد.</p><a href="/">العودة لصفحة التجربة ←</a>');
}};