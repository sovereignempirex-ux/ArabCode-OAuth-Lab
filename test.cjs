const fs = require("node:fs");
const assert = require("node:assert/strict");
JSON.parse(fs.readFileSync("manifest.json","utf8"));
const classify = require("node:vm").runInNewContext(fs.readFileSync("result.js","utf8")+"\nclassify");
for (const [path,error,ms,expected] of [
  ["/ar/home",null,100,"home"],["/en/home/",null,100,"home"],
  ["/ar/login","oauth",200,"error"],["/en/appeals",null,200,"appeal"],
  ["/ar/login",null,300,"unknown"],["/ar/home",null,600001,"expired"]
]) assert.equal(classify(path,error,ms),expected);
console.log("6 checks passed");
