export function context(env){
 const store=()=>({get:async k=>{if(k==='catalog'){const rows=await env.DB.prepare('SELECT value FROM catalog ORDER BY id').all();return rows.results.map(r=>JSON.parse(r.value))}const r=await env.DB.prepare('SELECT value FROM kv WHERE key=?').bind(k).first();return r?JSON.parse(r.value):null},setJSON:async(k,v)=>{if(k==='catalog'){for(let i=0;i<v.length;i+=50){await env.DB.batch(v.slice(i,i+50).map(x=>env.DB.prepare('INSERT INTO catalog(id,value) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET value=excluded.value').bind(x.id,JSON.stringify(x))))}return}await env.DB.prepare('INSERT INTO kv(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(k,JSON.stringify(v)).run()}});
 const read=async(k,d)=>await store().get(k)??d;
 const auth=req=>{const a=req.headers.get('authorization')||'',b='Bearer '+(env.ADMIN_TOKEN||'');if(!env.ADMIN_TOKEN||a.length!==b.length)return false;let n=0;for(let i=0;i<a.length;i++)n|=a.charCodeAt(i)^b.charCodeAt(i);return n===0};
 const json=(x,status=200)=>Response.json(x,{status,headers:{'Cache-Control':'no-store'}});
 return {store,read,auth,json};
}