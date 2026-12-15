export type RecordEntry={correct:number;attempts:number;due:number;streak?:number;independent?:number;assessed?:number};
export type Progress=Record<string,RecordEntry>;
export function parseProgress(raw:unknown):Progress{
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new Error('Invalid progress');
 const result:Progress=Object.create(null);
 for(const [id,value] of Object.entries(raw)){
 if(!/^[a-z0-9-]{1,80}$/.test(id)||!value||typeof value!=='object')throw new Error('Invalid entry');
 const p=value as RecordEntry;
 if(![p.correct,p.attempts,p.due].every(n=>Number.isSafeInteger(n)&&n>=0)||p.correct>p.attempts)throw new Error('Invalid counters');
 for(const n of [p.streak,p.independent,p.assessed])if(n!==undefined&&(!Number.isSafeInteger(n)||n<0||n>p.attempts))throw new Error('Invalid assessment');
 if((p.independent??0)>(p.assessed??0)||(p.independent??0)>p.correct)throw new Error('Invalid assessment totals');
 result[id]={correct:p.correct,attempts:p.attempts,due:p.due,streak:p.streak??0,independent:p.independent??0,assessed:p.assessed??0};
 }return result;
}
const day=86400000;
export function recordAnswer(prev:RecordEntry|undefined,ok:boolean,assisted:boolean,now:number):RecordEntry{
 const p=prev??{correct:0,attempts:0,due:0};
 const streak=ok&&!assisted?(p.streak??0)+1:0;
 const intervals=[1,3,7,14,30,60];
 const delay=!ok?10*60000:assisted?60*60000:intervals[Math.min(streak-1,intervals.length-1)]*day;
 return {correct:p.correct+Number(ok),attempts:p.attempts+1,due:now+delay,streak,independent:(p.independent??0)+Number(ok&&!assisted),assessed:(p.assessed??0)+Number(!assisted)};
}
export function selectNext<T extends {id:string}>(pool:T[],p:Progress,now:number,current?:string):T|undefined{
 const candidates=pool.filter(x=>x.id!==current);
 const list=candidates.length?candidates:pool;
 return [...list].sort((a,b)=>{
 const priority=(id:string)=>p[id]?.due<=now?0:!p[id]?1:2;
 return priority(a.id)-priority(b.id)||(p[a.id]?.due??0)-(p[b.id]?.due??0);
 })[0];
}
