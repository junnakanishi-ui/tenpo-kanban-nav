// 題名・説明文・h1・canonical・構造化データ・OG画像の抜けと重複を調べる
// 使い方: node scripts/seo-check.mjs http://localhost:3200 paths.txt   （paths.txt は scripts/list-paths.mjs で作る）
import fs from 'fs'
const base=process.argv[2], paths=fs.readFileSync(process.argv[3],'utf8').trim().split('\n'); const out=[],titles=new Map(),descs=new Map(),types={},og=new Set(); let n=0
const work=async(p)=>{const r=await fetch(base+p); const h=await r.text(); n++; const g=(re)=>(h.match(re)||[])[1]
 const t=g(/<title>([^<]*)<\/title>/),d=g(/<meta name="description" content="([^"]*)"/),c=g(/<link rel="canonical" href="([^"]*)"/),o=g(/<meta property="og:image" content="([^"]*)"/),rb=g(/<meta name="robots" content="([^"]*)"/)
 const ld=[...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]); const ty=[]; for(const x of ld){try{const j=JSON.parse(x); const L=Array.isArray(j)?j:j['@graph']||[j]; for(const e of L){ty.push(e['@type']); if(e['@type']==='FAQPage'&&!(e.mainEntity||[]).every(q=>q.name&&q.acceptedAnswer?.text)) out.push([p,'FAQの中身が空'])}}catch(e){out.push([p,'JSON-LD壊れ '+e.message])}}
 for(const k of ty) types[k]=(types[k]||0)+1
 if(ty.filter(k=>k==='FAQPage').length>1) out.push([p,'FAQPageが'+ty.filter(k=>k==='FAQPage').length+'個'])
 const main=h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,''); const h1=(main.match(/<h1[\s>]/g)||[]).length
 if(r.status!==200) out.push([p,'status '+r.status]); if(!t) out.push([p,'titleなし']); if(!d) out.push([p,'descriptionなし']); if(h1!==1) out.push([p,'h1='+h1]); if(!c&&!/noindex/.test(rb||'')) out.push([p,'canonicalなし']); else if(c&&new URL(c).pathname.replace(/\/$/,'')!==p.replace(/\/$/,'')) out.push([p,'canonicalが違う '+c]); if(!o) out.push([p,'og:imageなし']); else og.add(o)
 if(t){titles.set(t,[...(titles.get(t)||[]),p])} if(d){descs.set(d,[...(descs.get(d)||[]),p]); if(d.length>170||d.length<60) out.push([p,'description '+d.length+'字'])} if(t&&t.length>62) out.push([p,'title '+t.length+'字'])}
const q=[...paths]; await Promise.all(Array.from({length:8},async()=>{while(q.length) await work(q.shift())}))
for(const [t,ps] of titles) if(ps.length>1) out.push([ps.join(' '),'title重複 '+t]); for(const [t,ps] of descs) if(ps.length>1) out.push([ps.join(' '),'description重複'])
let bad=0; for(const u of og){const r=await fetch(base+new URL(u).pathname+new URL(u).search); if(r.status!==200||!/image/.test(r.headers.get('content-type')||'')){bad++;out.push([u,'og画像 '+r.status])}}
console.log('pages',n,'og画像',og.size,'種類',JSON.stringify(types)); console.log(out.length?out.map(x=>x.join('  ')).join('\n'):'問題なし')
