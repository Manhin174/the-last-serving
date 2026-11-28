import {ink,paper,gold,mint,red,path,oval,box,label,place,quill,turkey,farmer,cob,cleaver,oven,bench} from './press.mjs';
import {kitchens,key,same,cell,aim,hazard,farmerMoves,score} from './kitchen.mjs';
export const board={x:40,y:182,w:94,h:73};
export function square(x,y){return {x:board.x+(x+.5)*board.w,y:board.y+(y+.5)*board.h}}
export function atPoint(x,y){return {x:Math.floor((x-board.x)/board.w),y:Math.floor((y-board.y)/board.h)}}
const cartouche=(c,x,y,w,text,color)=>{box(c,x,y,w,18,color);label(c,text,x+w/2,y+13,12,paper,'mono','center')};
function rule(c,x,y,w,color=ink){box(c,x,y,w,1,color)}
function hatchLines(c,x,y,w,h,color){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.strokeStyle=color;c.lineWidth=1;for(let i=-h;i<w;i+=8){c.beginPath();c.moveTo(x+i,y+h);c.lineTo(x+i+h,y);c.stroke()}c.restore()}
function mast(c,num,section){box(c,0,0,1120,630,'#eedcb3');box(c,0,0,1120,41,ink);label(c,'THE LAST SERVING',29,28,21,paper,'serif');label(c,'A THANKSGIVING ESCAPE',285,26,14,mint);label(c,section,1090,26,15,paper,'mono','right');box(c,23,52,5,15,red);label(c,'FOLIO  /  '+num,36,65,13,ink);}
function scenery(c){ // A letterpress orchard, printed as the cover and the final exit.
 box(c,0,77,1120,420,'#ebd6a6');oval(c,849,262,144,144,'#e7a04d');hatchLines(c,795,142,94,168,'#f3ba64');
 for(let i=0;i<3;i++){const y=312+38*i;path(c,'M0 '+(y+10)+' Q160 '+(y-110)+' 366 '+y+' T702 '+(y-16)+' Q880 '+(y-120)+' 1120 '+(y-16)+' L1120 509 L0 509Z',['#9ba59a','#78958b','#517b75'][i],null)}
 for(let i=0;i<25;i++){const x=(i*97)%1200,y=315+(i*23)%103,z=.36+(i%5)*.12;place(c,x,y,z,()=>{path(c,'M0 25 L0 -28 M0 -4 L-15 -18 M0 -2 L14 -21',null,ink,4);for(const [a,b,r] of [[-12,-24,12],[13,-27,13],[1,-39,15]])oval(c,a,b,r,r,i%3===0?'#be7951':'#648274',ink,1.5)})}
 path(c,'M0 415 Q270 382 533 434 Q796 468 1120 391 L1120 513 L0 513Z','#365b58',null);for(let x=0;x<1120;x+=27){path(c,'M'+x+' 470 l9 -14 m-2 9 l9 -4',null,'#779886',1.2)}
}
function wall(c,s){box(c,34,104,764,78,'#446966');for(let i=0;i<17;i++){box(c,35+i*45,105,1,76,'#527670');box(c,35+i*45,142,45,1,'#527670')}
 // copper pans, hanging ladles, shelf and an orchard window behind the tiled floor
 path(c,'M56 114 L272 114',null,'#bcaa80',4);for(let i=0;i<5;i++){let x=73+i*44;path(c,'M'+x+' 114 q-4 17 0 22',null,'#e0bc7c',2);if(i%2===0){oval(c,x,150,13,15,'#b97a49',ink);oval(c,x,150,9,11,'#ca925b',ink,1)}else{oval(c,x,152,7,9,'#a5b4a3',ink)}}
 for(let i=0;i<3;i++){let x=351+i*40;box(c,x,137,24,22,'#bc9267');box(c,x-1,134,26,5,ink);box(c,x+4,142,16,9,paper)}box(c,333,163,150,6,'#d7ae71');
 box(c,588,109,178,62,ink);box(c,592,113,170,54,'#e6bf77');oval(c,715,129,11,11,paper);path(c,'M592 153 Q639 123 673 151 T762 145 L762 167 L592 167Z','#7e9c80',null);path(c,'M592 161 Q631 146 684 159 T762 153 L762 167 L592 167Z','#487970',null);box(c,673,111,5,58,ink);box(c,589,139,175,4,ink);box(c,34,176,764,8,'#a37a57');
}
function floor(c,s,armed,t,anim,hover){const {x,y,w,h}=board;box(c,x-6,y-5,w*8+12,h*5+12,ink);
 for(let j=0;j<5;j++)for(let i=0;i<8;i++){const a=x+i*w,b=y+j*h,p={x:i,y:j},type=cell(s,p),hz=hazard(s,p);let color=(i+j)%2?'#e7d8b2':'#f4e6c2';if(type==='E')color='#8ec5aa';if(hz)color=hz.active?'#ce6251':hz.soon?'#ddb16a':'#b3c5b0';box(c,a+1,b+1,w-2,h-2,color);path(c,'M'+(a+4)+' '+(b+h-8)+' l0 4 l16 0 M'+(a+w-5)+' '+(b+10)+' l0 -5 l-9 0',null,'#a89c7e',1);if(hz?.active)hatchLines(c,a+1,b+h-18,w-2,15,'#a84440');
 if(type==='E'){let q=square(i,j);path(c,'M-1 0',null,ink);box(c,q.x-31,b+9,62,53,'#467a6b');box(c,q.x-26,b+13,52,44,'#a9d8b6');path(c,'M'+(q.x-12)+' '+(b+35)+' h17 l-6 -7 m6 7 l-6 7',null,ink,3);cartouche(c,a+22,b+h-20,50,'EXIT',ink)}
 }
 const pp=anim?.p??s.p,ff=anim?.f??s.farmer;const actors=[];
 for(let j=0;j<5;j++)for(let i=0;i<8;i++){const p={x:i,y:j},q=square(i,j),type=cell(s,p),hz=hazard(s,p);if(type==='#')actors.push([j+.06,()=>bench(c,q.x,q.y+21,1,(i+j))]);
 if(type==='C'&&!s.grain.includes(key(p)))actors.push([j,()=>{oval(c,q.x,q.y+12,16,4,'#acaa85');cob(c,q.x,q.y-1,.88)}]);
 if(hz)actors.push([j-.05,()=>{if(hz.kind==='oven')oven(c,q.x,q.y+7,.89,hz.active);else cleaver(c,q.x,q.y+9,.84,hz.active?.36:hz.soon?-.24:-.6);cartouche(c,q.x-37,q.y+16,74,hz.active?(hz.kind==='oven'?'! BLAST':'! CHOP'):hz.soon?'~ PRIMED':'= CLEAR',hz.active?red:hz.soon?'#785732':'#42665c')}]);}
 for(const d of ['up','right','down','left']){const p=aim(s,d,armed);if(!p)continue;let q=square(p.x,p.y);const hot=hover&&same(p,hover);c.strokeStyle=hot?ink:armed?'#28695e':'#988c6e';c.lineWidth=hot?4:2;c.setLineDash(armed?[6,4]:[2,5]);c.strokeRect(q.x-42,q.y-31,84,62);c.setLineDash([])}
 if(s.decoy){const q=square(s.decoy.x,s.decoy.y);actors.push([s.decoy.y,()=>{oval(c,q.x,q.y+12,22,6,'#a9ae8b');quill(c,q.x,q.y,.86);label(c,'LURE',q.x,q.y+25,10,ink,'mono','center')}])}
 const a=square(pp.x,pp.y),b=square(ff.x,ff.y);actors.push([pp.y+.15,()=>{oval(c,a.x,a.y+23,25,7,'#aaa784');turkey(c,a.x+4,a.y+23-(anim?.lift??0),.82,anim?.stride??0,anim?.facing??1)}],[ff.y+.12,()=>{oval(c,b.x,b.y+23,19,6,'#a69a79');farmer(c,b.x,b.y+23,.78,(anim?.stride??0)+.2,s.p.x<s.farmer.x?-1:1)}]);actors.sort((a,b)=>a[0]-b[0]);for(const [,fn] of actors)fn();
}
export function playScene(c,s,ui,t,anim){mast(c,'0'+(s.room+1),'KITCHEN  0'+(s.room+1)+' / 03');label(c,kitchens[s.room].name,33,95,30,ink,'serif');label(c,'FLOOR PLAN   /   N ↑',794,92,14,ink,'mono','right');wall(c,s);floor(c,s,ui.armed,t,anim,ui.hover);
 box(c,821,92,270,464,'#283f40');label(c,'PURSUIT REPORT',842,121,21,paper,'serif');rule(c,842,133,226,'#78958a');label(c,'FARMER',842,156,12,mint);label(c,s.decoy?'Following lure':farmerMoves(s)?'On your trail':'Taking a breath',842,184,23,paper,'serif');label(c,'NEXT BEAT: '+(farmerMoves(s)?'WALKS':'RESTS'),842,207,14,gold);rule(c,842,221,226,'#78958a');
 label(c,'TAIL FEATHER',842,246,12,mint);quill(c,864,277,.9,s.feather?gold:'#a7ada0');label(c,ui.armed?'AIMING':s.feather?'READY':'SPENT',901,283,25,paper,'serif');label(c,'Corn restores one feather.',842,314,14,paper,'body');rule(c,842,330,226,'#78958a');
 label(c,'SCORE',842,354,12,mint);label(c,String(score(s)),842,394,34,paper,'serif');label(c,'BEATS',936,354,12,mint);label(c,String(s.turns),936,394,34,paper,'serif');label(c,'CORN',1022,354,12,mint);label(c,String(s.cobs),1022,394,34,gold,'serif');rule(c,842,411,226,'#78958a');
 label(c,'LANDING FORECAST',842,435,12,mint);for(const [i,[mark,desc,color]] of [['!','Lethal now','#f18c73'],['~','Safe this beat, then live',gold],['=','Clear this beat',mint]].entries()){label(c,mark,845,460+i*23,18,color);label(c,desc,870,459+i*23,14,paper,'body')}
 label(c,s.message,40,578,18,ink,'serif');label(c,'KITCHEN ALMANAC     •     THANKSGIVING EDITION',1091,578,12,ink,'mono','right');rule(c,27,589,1065);}
export function coverScene(c,phase,s,best,t){const win=phase==='escaped',fail=phase==='caught';mast(c,win?'04':fail?'X':'00',win?'AFTER SERVICE':fail?'RUN REPORT':'AUTUMN FIELD GUIDES    /    NO. 01');scenery(c);
 // Print a pale editorial field directly on the landscape. Rough slanted edge is a torn page.
 path(c,'M0 76 L630 76 L601 124 L622 146 L583 206 L601 235 L562 287 L585 326 L543 396 L560 416 L501 497 L0 497Z','#f4e5bd',null);
 label(c,win?'THE ORCHARD EDITION':fail?'THE KITCHEN EDITION':'A TACTICAL TURKEY TALE',48,124,16,red);label(c,win?'Out of the':fail?'Caught for':'The Last',43,224,83,ink,'display');label(c,win?'Kitchen.':fail?'Dinner.':'Serving.',43,312,101,ink,'display');rule(c,49,340,412);label(c,win?'The farmer serves squash instead.':fail?s.cause+'.':'One feather between you and dinner.',50,377,24,ink,'serif');label(c,win||fail?'RUN SCORE   '+score(s)+'     BEST   '+best:'THREE KITCHENS  /  ONE BACK HATCH',50,420,15,red);
 if(win){for(let i=0;i<13;i++){let x=645+(i*31)%390,y=147+(i*49)%193;quill(c,x,y,.32,['#efbc56','#fcddb3','#cf7763'][i%3])}turkey(c,830,413,2.64,0);cob(c,980,419,1.45)}else if(fail){farmer(c,861,427,2.85);turkey(c,716,438,1.12);quill(c,975,407,1.3)}else{farmer(c,652,414,1.43,0);turkey(c,920,421,2.78,Math.sin(t/500));quill(c,716,367,.76)}
 box(c,0,493,1120,137,ink);label(c,win||fail?'SERVICE RECEIPT':'HOUSE RULE',48,521,13,gold);label(c,win||fail?(s.turns+' beats   /   '+s.cobs+' corn   /   '+s.fooled+' fooled steps'):'Walk one tile. Shed a feather to leap two.',48,554,25,paper,'serif');label(c,win||fail?'Try a shorter route, or bring home more corn.':'The farmer follows the dropped feather for two beats.',48,586,17,mint,'body');}
