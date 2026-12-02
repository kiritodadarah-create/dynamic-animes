import {auth,json} from './shared.mjs';import {run} from './importer.mjs';
export default async req=>{if(req.method!=='POST'||!auth(req))return json({error:'Não autorizado'},401);await run(30);return json({ok:true})};
