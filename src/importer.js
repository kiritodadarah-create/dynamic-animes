import {load} from 'cheerio/slim';
import {createHash} from 'node:crypto';
import {context} from './shared.js';
export function make(env){const {read,store,auth,json}=context(env);

const base='https://meusanimes.blog';
function parse(html){const $=load(html),out=new Map();$('h3 a').each((_,a)=>{try{const u=new URL($(a).attr('href'),base),name=$(a).text().trim();if(u.origin!==base||!/^\/a\/[^/]+\/?$/.test(u.pathname)||!name)return;u.search='';u.hash='';const parent=$(a).closest('article').length?$(a).closest('article'):$(a).parent().parent();const img=parent.find('img').first();let cover='';try{const c=new URL(img.attr('data-src')||img.attr('src'),base);if(c.protocol==='https:')cover=c.href}catch{}out.set(u.href,{id:parseInt(createHash('sha256').update(u.href).digest('hex').slice(0,12),16),name,source:u.href,cover,genre:'Não informado',lang:/dublado/i.test(name)?'Dublado':/legendado/i.test(name)?'Legendado':'Não informado',color:'#1558b9'})}catch{}});return [...out.values()]}
async function run(maxPages=1){const s=store(),state=await read('status',{});if(state.running&&Date.now()-state.started<600000)return;let cursor=await read('cursor',1),items=await read('catalog',[]),map=new Map(items.map(x=>[x.source,x]));const status={running:true,started:Date.now(),pages:cursor-1,error:''};await s.setJSON('status',status);try{for(let i=0;i<maxPages;i++){const r=await fetch(base+'/a/'+(cursor>1?`page/${cursor}/`:''),{redirect:'error',signal:AbortSignal.timeout(6500),headers:{'User-Agent':'DynamicAnimesCatalog/4.2'}});if(r.status===404&&cursor>1){cursor=1;break}if(!r.ok)throw Error('Fonte HTTP '+r.status);const html=await r.text(),found=parse(html);if(!found.length)throw Error('Nenhum título encontrado; verificar estrutura da fonte.');for(const x of found)map.set(x.source,x);status.pages=cursor;const m=load(html).text().match(/Página\s+\d+\s+de\s+([\d.]+)/i);const limit=m?Number(m[1].replaceAll('.','')):300;cursor=cursor>=limit?1:cursor+1;await s.setJSON('catalog',found);await s.setJSON('cursor',cursor);if(cursor===1)break}}catch(e){status.error=e.message}finally{await s.setJSON('status',{...status,running:false,nextPage:cursor,total:map.size})}}

return run;
}
