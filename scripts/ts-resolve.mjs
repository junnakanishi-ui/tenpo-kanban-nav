// node --experimental-strip-types --import ./tsresolve.mjs file.mts … 「@/」と拡張子なしの import を解決する
import { register } from "node:module"
const src = `
import { existsSync } from "node:fs"; import { fileURLToPath, pathToFileURL } from "node:url"; import path from "node:path"
const ROOT=${JSON.stringify(process.cwd())}
export async function resolve(s, c, n){
  let p=null
  if(s.startsWith("@/")) p=path.join(ROOT,s.slice(2)); else if((s.startsWith("./")||s.startsWith("../"))&&c.parentURL?.startsWith("file:")) p=path.resolve(path.dirname(fileURLToPath(c.parentURL)),s)
  if(p) for(const e of ["",".ts",".tsx",".mts","/index.ts"]) { const f=p+e; if(existsSync(f)&&/\\.[a-z]+$/.test(f)) return n(pathToFileURL(f).href,c) }
  return n(s,c)
}`
register("data:text/javascript," + encodeURIComponent(src))
