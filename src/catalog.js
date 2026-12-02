
import {context} from './shared.js';
export function make(env){const {read,store,auth,json}=context(env);

return async()=>{const [items,custom,episodes,ad]=await Promise.all([read('catalog',[]),read('custom',[]),read('episodes',{}),read('ad','ESPAÇO PUBLICITÁRIO • 970 × 90')]);return json({items:[...items,...custom].map(x=>({...x,episodes:episodes[x.id]||[]})),ad})};
}
