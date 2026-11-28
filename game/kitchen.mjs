// Each square is a beat of travel. O and K are traversable danger squares; # is solid.
export const kitchens = [
 {name:'The Scullery',note:'Past the wash line',plan:['..#..C.E','....K...','F.#..#..','..S.O.C.','..#.....'],offset:0},
 {name:'The Carvery',note:'Across the chopping block',plan:['..C..#..','..#K..CE','F...#K..','S.O...#.','...#C...'],offset:1},
 {name:'The Back Hatch',note:'Out into the orchard',plan:['C..#...E','..C.K#O.','F.#...K.','S.O#....','..C..#..'],offset:2}
];
export const vectors={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]};
export const key=p=>p.x+','+p.y;
export const same=(a,b)=>a.x===b.x&&a.y===b.y;
export function cell(s,p){return kitchens[s.room].plan[p.y]?.[p.x]??'#'}
function locate(room,c){const rows=kitchens[room].plan,y=rows.findIndex(r=>r.includes(c));return {x:rows[y].indexOf(c),y}}
function enter(s,room){return {...s,room,p:locate(room,'S'),farmer:locate(room,'F'),grain:[],feather:1,decoy:null,beat:0,last:'door',message:kitchens[room].note+'. Find the green hatch.'}}
export function newRun(){return enter({phase:'play',turns:0,cobs:0,hops:0,fooled:0,cause:''},0)}
export function hazard(s,p){const c=cell(s,p);if(c!=='O'&&c!=='K')return null;const cycle=c==='O'?4:3;const phase=(s.beat+p.x+2*p.y+kitchens[s.room].offset)%cycle;
 return {kind:c==='O'?'oven':'knife',active:phase===0||(c==='O'&&phase===1),soon:phase===cycle-1}}
function toward(p,dir,n=1){const [dx,dy]=vectors[dir];return {x:p.x+dx*n,y:p.y+dy*n}}
// A breadth-first first step lets the farmer round benches instead of walking through them.
export function track(s,target){const q=[{p:s.farmer,first:s.farmer}],seen=new Set([key(s.farmer)]);for(let i=0;i<q.length;i++){const n=q[i];if(same(n.p,target))return n.first;for(const dir of ['right','up','down','left']){const p=toward(n.p,dir),k=key(p);if(cell(s,p)==='#'||seen.has(k))continue;seen.add(k);q.push({p,first:i===0?p:n.first})}}return s.farmer}
export const farmerMoves=s=>s.room===2||(s.beat+s.room)%3!==0;
export function aim(s,dir,hop){if(!vectors[dir])return null;const mid=toward(s.p,dir),end=toward(s.p,dir,hop?2:1);return cell(s,mid)!=='#'&&cell(s,end)!=='#'&&(!hop||s.feather)?end:null}
export function playBeat(state,dir,hop=false){if(state.phase!=='play')return state;const wait=dir==='wait',p=wait?state.p:aim(state,dir,hop);if(!p)return state;
 let s={...state,p,turns:state.turns+1,last:wait?'wait':hop?'hop':'step',message:wait?'One beat held.':'Keep moving.'};
 if(hop&&!wait){s.feather=0;s.hops++;s.decoy={...state.p,ttl:2};s.message='Loose feather! He follows the rustle.'}
 function caught(cause){return {...s,phase:'caught',cause,message:cause}} const danger=hazard(state,p);
 if(danger?.active)return caught(danger.kind==='oven'?'A blast from the oven':'The carving knife fell');if(same(s.p,s.farmer))return caught('Straight into the farmer');
 if(cell(s,p)==='C'&&!s.grain.includes(key(p))){s.grain=[...s.grain,key(p)];s.feather=1;s.cobs++;s.last='corn';s.message='Corn pocketed. Feather restored.'}
 if(cell(s,p)==='E'){if(s.room===kitchens.length-1)return {...s,phase:'escaped',last:'win',message:'The orchard is yours.'};return enter(s,s.room+1)}
 if(farmerMoves(state)){s.farmer=track(s,s.decoy??s.p);if(s.decoy)s.fooled++;if(same(s.farmer,s.p))return caught('Caught by the farmer')}
 if(s.decoy)s.decoy=s.decoy.ttl===1?null:{...s.decoy,ttl:s.decoy.ttl-1};s.beat++;return s}
export function score(s){return (s.room+(s.phase==='escaped'?1:0))*150+s.cobs*25+s.fooled*8+Math.max(0,100-s.turns)}
