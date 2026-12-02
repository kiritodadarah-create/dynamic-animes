
import {context} from './shared.js';
export function make(env){const {read,store,auth,json}=context(env);

return async()=>json(await read('status',{running:false,pages:0,error:'Importação ainda não iniciada.'}));
}
