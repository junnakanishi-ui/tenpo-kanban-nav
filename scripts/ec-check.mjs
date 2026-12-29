// 各ページに、通販・問い合わせ・LINE・電話への案内があるかを調べる
// 使い方: node scripts/ec-check.mjs http://localhost:3200 paths.txt
import fs from 'fs'
const base=process.argv[2],paths=fs.readFileSync(process.argv[3],'utf8').trim().split('\n').filter(p=>!/^\/area\/./.test(p));const urls=new Map();const rows=[]
for(const p of paths){const h=(await(await fetch(base+p)).text()).replace(/<script[\s\S]*?<\/script>/g,'').replace(/<wbr\/?>/g,'');const main=(h.match(/<main[\s\S]*<\/main>/)||[''])[0];const A=[...main.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(m=>[m[1].replace(/&amp;/g,'&'),m[2].replace(/<[^>]+>/g,'').trim()]);const ec=A.filter(a=>/trade-sign\.com/.test(a[0]));for(const [u,t] of ec){if(!urls.has(u))urls.set(u,[t.slice(0,30),0]);urls.get(u)[1]++}
const ct=A.filter(a=>/^\/contact/.test(a[0])).length,line=A.filter(a=>/lin\.ee|line\.me/.test(a[0])).length,tel=A.filter(a=>/^tel:/.test(a[0])).length;const t=main.replace(/<[^>]+>/g,'');rows.push([p,ec.length,ct,line,tel,/ネット最安/.test(t)?'最安○':'最安—',/お気軽にお問い合わせ|お気軽に/.test(t)?'製作の誘い○':'—'])}
console.log('通販へのリンクが無いページ:',rows.filter(r=>!r[1]).map(r=>r[0]).join(' '));console.log('問い合わせリンクが2つ未満:',rows.filter(r=>r[2]<2).map(r=>r[0]+'('+r[2]+')').join(' '));console.log('LINEが無い:',rows.filter(r=>!r[3]).map(r=>r[0]).join(' '),' 電話が無い:',rows.filter(r=>!r[4]).map(r=>r[0]).join(' '));
console.log('記事:');for(const r of rows.filter(r=>/^\/guide\/[^c]|^\/guide\/c[^a]/.test(r[0])))console.log('  ',r.join(' '));console.log('通販のリンク先',urls.size,'種類')
