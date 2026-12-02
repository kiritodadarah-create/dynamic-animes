import {run} from './importer.mjs';
export const config={schedule:'*/15 * * * *'};
export default async()=>{await run(1);return new Response('ok')};
