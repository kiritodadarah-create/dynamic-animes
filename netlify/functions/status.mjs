import {read,json} from './shared.mjs';
export default async()=>json(await read('status',{running:false,pages:0,error:'Importação ainda não iniciada.'}));
