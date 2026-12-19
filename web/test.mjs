import app from "./worker.mjs";
import assert from "node:assert/strict";
const root="https://arabcode-oauth-lab.sovereign-empirex.workers.dev";
const records=new Set();
const env={CLIENT_ID:"a".repeat(43),CLIENT_SECRET:"b".repeat(43),DB:{prepare:sql=>({bind:value=>({run:async()=>{if(sql.includes("accounts"))records.add(value)}})})}};
let id="one", auth;
global.fetch=async(url,options)=>{
 if(url.endsWith("/token")){
  assert.equal(options.body.get("client_secret"),env.CLIENT_SECRET);
  assert.equal(Buffer.from(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(options.body.get("code_verifier")))).toString("base64url"),auth.get("code_challenge"));
  return Response.json({access_token:"t".repeat(43),scope:"profile",token_type:"Bearer"});
 }
 assert.equal(options.headers.Authorization,"Bearer "+"t".repeat(43));
 return Response.json({id,name:"<test>",username:"shared"});
};
for(id of ["one","one","two",""]){
 const r=await app.fetch(new Request(root+"/start",{method:"POST",headers:{Origin:root}}),env);
 auth=new URL(r.headers.get("location")).searchParams;
 assert.equal(auth.get("scope"),"profile");
 assert.equal(auth.get("code_challenge_method"),"S256");
 assert(!auth.has("client_secret"));
 const finish=state=>app.fetch(new Request(auth.get("redirect_uri")+"?code="+"c".repeat(43)+"&state="+state,{headers:{Cookie:r.headers.get("Set-Cookie").split(";")[0]}}),env);
 assert.equal((await finish("invalid")).status,400);
 const result=await finish(auth.get("state"));
 assert.equal(result.status,id?200:400);
 if(id)assert.match(await result.text(),/&lt;test&gt;/);
}
assert.equal(records.size,2);
console.log("OAuth mock OK");
