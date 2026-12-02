import {getStore} from '@netlify/blobs';
import {timingSafeEqual} from 'node:crypto';
export const store=()=>getStore({name:'dynamic-catalog',consistency:'strong'});
export const json=(x,status=200)=>Response.json(x,{status,headers:{'Cache-Control':'no-store'}});
export const read=async(k,d)=>await store().get(k,{type:'json'})??d;
export const auth=req=>{const a=Buffer.from(req.headers.get('authorization')||''), b=Buffer.from('Bearer '+(process.env.ADMIN_TOKEN||''));return !!process.env.ADMIN_TOKEN&&a.length===b.length&&timingSafeEqual(a,b)};
