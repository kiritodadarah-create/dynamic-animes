import {context} from './shared.js';
import {make as importer} from './importer.js';
import {make as admin} from './admin.js';
import {make as catalog} from './catalog.js';
import {make as episodes} from './episodes.js';
import {make as player} from './player.js';
import {make as status} from './status.js';
const handlers={admin,catalog,episodes,player,status};
export async function route(request,env){const {auth,json}=context(env);try{const key=new URL(request.url).pathname.split('/').pop();if(key==='sync'){if(request.method!=='POST'||!auth(request))return json({error:'Não autorizado'},401);await importer(env)(1);return json({ok:true});}if(!Object.hasOwn(handlers,key))return json({error:'Não encontrado'},404);return await handlers[key](env)(request);}catch(e){return json({error:'Falha no banco ou serviço: '+e.message},500)}}
export default {fetch:route,async scheduled(event,env,ctx){ctx.waitUntil(importer(env)(1));}};
