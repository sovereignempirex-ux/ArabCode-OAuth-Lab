import app from './worker.mjs';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const db=new DatabaseSync(':memory:');
db.exec('CREATE TABLE accounts(subject TEXT PRIMARY KEY); CREATE TABLE runs(kind TEXT PRIMARY KEY,total INTEGER);');
db.exec(readFileSync(new URL('./sessions.sql',import.meta.url),'utf8'));
const env={CLIENT_ID:'a'.repeat(43),CLIENT_SECRET:'b'.repeat(43),DB:{
 prepare:s=>({bind:(...v)=>({first:()=>db.prepare(s).get(...v),run:()=>db.prepare(s).run(...v)})}),
 batch:items=>items.map(x=>x.run())
}};
const root='https://arabcode-oauth-lab.sovereign-empirex.workers.dev';
let auth,calls=0;
global.fetch=async(url,opt)=>{
 calls++;
 if(url.endsWith('/token')){
 const body=new URLSearchParams(opt.body);
 assert.equal(opt.headers.Authorization,'Basic '+btoa(env.CLIENT_ID+':'+env.CLIENT_SECRET));
 assert(!body.has('client_secret')&&!body.has('client_id'));
 assert.equal(Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(body.get('code_verifier')))).toString('base64url'),auth.get('code_challenge'));
 return Response.json({access_token:'t'.repeat(43),token_type:'Bearer',scope:'profile'});
 }
 assert.equal(opt.headers.Authorization,'Bearer '+'t'.repeat(43));
 return Response.json({id:'i'.repeat(43),name:'<tester>',username:'user'});
};
const visit=(path,cookie='',method='GET')=>app.fetch(new Request(root+path,{method,headers:{Cookie:cookie,Origin:root}}),env);
const start=async()=>{
 const r=await visit('/start','','POST');
 auth=new URL(r.headers.get('Location')).searchParams;
 return r.headers.get('Set-Cookie').split(';')[0];
};
let cookie=await start();
const finish=()=>visit('/oauth/callback?state='+auth.get('state')+'&code='+'c'.repeat(43),cookie);
assert.equal((await visit('/oauth/callback?state='+auth.get('state')+'&error=access_denied',cookie)).status,200);
assert.equal((await finish()).status,400);
cookie=await start();
assert.equal((await visit('/oauth/callback?state='+'f'.repeat(64),cookie)).status,400);
assert.equal(calls,0);
const result=await finish();
assert.equal(result.headers.get('Location'),'/me');
assert.equal((await finish()).status,400);
const session=result.headers.getSetCookie().find(c=>c.startsWith('__Host-lab=')).split(';')[0];
assert.match(await (await visit('/me',session)).text(),/&lt;tester&gt;/);
await visit('/logout',session,'POST');
assert.equal((await visit('/me',session)).status,401);
console.log('OAuth, PKCE, state, denial, replay, session and logout passed');
