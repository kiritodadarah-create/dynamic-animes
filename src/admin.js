
import {context} from './shared.js';
export function make(env){const {read,store,auth,json}=context(env);

return async req=>{if(req.method!=='POST'||!auth(req))return json({error:'Não autorizado'},401);try{const b=await req.json(),s=store();if(b.action==='anime'){const a=await read('custom',[]);a.push({id:Date.now(),name:String(b.name).slice(0,200),genre:String(b.genre).slice(0,100),lang:String(b.lang),color:'#1558b9'});await s.setJSON('custom',a)}else if(b.action==='episode'){const u=new URL(b.url);if(u.protocol!=='https:'||!['video','embed'].includes(b.type))throw Error('URL ou tipo inválido');const a=await read('episodes',{}),id=String(Number(b.id));(a[id]??=[]).push({title:String(b.title).slice(0,200),addedAt:Date.now(),url:u.href,type:b.type});await s.setJSON('episodes',a)}else if(b.action==='ad'){await s.setJSON('ad',String(b.ad).slice(0,300))}else throw Error('Ação inválida');return json({ok:true})}catch(e){return json({error:e.message},400)}};
}
