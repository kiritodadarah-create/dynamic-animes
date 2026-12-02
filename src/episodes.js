import {load} from 'cheerio/slim';
import {context} from './shared.js';
export function make(env){const {read,store,auth,json}=context(env);

function parseLinks(html,source){const $=load(html),out=new Map();$('a[href]').each((_,a)=>{try{const u=new URL($(a).attr('href'),source),title=$(a).text().trim().replace(/\s+/g,' ');if(u.origin!==new URL(source).origin||u.href===source||!/(epis[oó]dio|episode|\bep\.?\s*\d)/i.test(title+' '+u.pathname)||!title||title.length>180)return;u.hash='';out.set(u.href,{title,url:u.href})}catch{}});return [...out.values()].slice(0,500)}
return async req=>{try{const id=new URL(req.url).searchParams.get('id');const [catalog,episodes]=await Promise.all([read('catalog',[]),read('episodes',{})]);const items=episodes[id]||[],x=catalog.find(x=>String(x.id)===id);let links=[];if(x?.source){const u=new URL(x.source);if(u.origin==='https://meusanimes.blog'&&/^\/a\/[^/]+\/?$/.test(u.pathname)){const r=await fetch(u,{redirect:'error',signal:AbortSignal.timeout(5000)});if(r.ok)links=parseLinks(await r.text(),u.href)}}return json({items,links})}catch{return json({error:'Fonte indisponível'},502)}};
}
