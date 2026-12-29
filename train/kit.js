/* 수학 사이트(index.html)와 같은 인형 그림, 소리, 폭죽입니다. 한쪽을 고치면 다른 쪽도 맞춰 주세요. */
const RBC=['#FF4F7B','#FF8A00','#E2A400','#1FB596','#3D8BFF','#9B5DE5'];
const $=s=>document.querySelector(s);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad2=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const today=()=>dkey(new Date());
const parseD=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1);return(c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28)?a:b};
const sleep=ms=>new Promise(r=>setTimeout(r,RM?Math.min(ms,60):ms));
const tw=(ms,fn)=>new Promise(r=>{if(RM)ms=Math.min(ms,80);const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/ms);fn(k);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)});
const eo=k=>1-(1-k)**3;
const eio=k=>k<.5?4*k*k*k:1-((-2*k+2)**3)/2;
const INK='#5a3a4a';
const DOLLS=[
{n:'말랑토',k:'bunny',c:'#FFC2D4',r:0,d:'딸기 우유를 좋아하는 토끼. 귀가 말랑말랑해요.',x:'berry'},
{n:'민트냥',k:'cat',c:'#A8EBD6',r:0,d:'민트 사탕을 모으는 고양이.'},
{n:'버터곰',k:'bear',c:'#FFE08A',r:0,d:'버터 쿠키 냄새가 나는 곰.'},
{n:'구름양',k:'sheep',c:'#EDE4FF',r:0,d:'푹신한 털 속에 별을 숨겨 둔 양.'},
{n:'퐁퐁멍',k:'dog',c:'#FFD3B0',r:0,d:'꼬리를 퐁퐁 흔드는 강아지.'},
{n:'개굴링',k:'frog',c:'#C8F09A',r:0,d:'비 오는 날 노래하는 개구리.'},
{n:'삐약솜',k:'chick',c:'#FFF09A',r:0,d:'솜사탕처럼 가벼운 병아리.'},
{n:'꽁꽁펭',k:'penguin',c:'#B5DCFF',r:0,d:'아이스크림을 천천히 먹는 펭귄.'},
{n:'볼볼햄',k:'hamster',c:'#FFCFA0',r:0,d:'볼에 해바라기씨를 가득 넣은 햄스터.'},
{n:'우파핑',k:'axolotl',c:'#FFB8D9',r:0,d:'항상 웃고 있는 우파루파.'},
{n:'뽀롱룡',k:'dino',c:'#B8F0C8',r:0,d:'작지만 용감한 아기 공룡.'},
{n:'몽실범',k:'seal',c:'#DAD3F5',r:0,d:'얼음 위에서 낮잠 자는 물범.'},
{n:'코코알',k:'koala',c:'#CFD8E8',r:0,d:'나뭇잎 이불을 덮는 코알라.'},
{n:'단단다',k:'panda',c:'#FFFFFF',r:0,d:'대나무 과자를 좋아하는 판다.'},
{n:'꽥꽥이',k:'duck',c:'#FFFFFF',r:0,d:'물웅덩이를 찾아다니는 오리.'},
{n:'찍찍콩',k:'mouse',c:'#F5D6E0',r:0,d:'치즈 케이크를 굽는 생쥐.'},
{n:'별꿈콘',k:'unicorn',c:'#E7DBFF',r:1,d:'꿈속을 날아다니는 유니콘.'},
{n:'푸른래',k:'whale',c:'#9FD0FF',r:1,d:'물보라로 무지개를 만드는 고래.'},
{n:'포근름',k:'cloud',c:'#FFFFFF',r:1,d:'하늘에서 내려온 구름 친구.'},
{n:'노을여',k:'fox',c:'#FFC09A',r:1,d:'노을빛 꼬리를 가진 여우.'},
{n:'부우엉',k:'owl',c:'#D9C9F2',r:1,d:'밤마다 별을 세는 부엉이.'},
{n:'젤리링',k:'jelly',c:'#FFC6E5',r:1,d:'반짝반짝 빛나는 해파리.'},
{n:'반짝별',k:'star',c:'#FFE27A',r:2,d:'소원을 들어준다는 전설의 별.'},
{n:'무지냥',k:'rainbow',c:'#FFD1E8',r:2,d:'무지개 털을 가진 전설의 고양이.'}];
let uid=0;
function dollSvg(i,o={}){const D=DOLLS[i],c=D.c,k=D.k,id='g'+(uid++),O=INK,sw=3;let back='',front='',body='',face='',extra='';
 const E=(x,y,rx,ry,f,st=true,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${st?` stroke="${O}" stroke-width="${sw}"`:''}${t?` transform="${t}"`:''}/>`;
 const fill=k==='rainbow'?`url(#${id})`:c;
 let eyes=[[47,68],[73,68]],mouth='w',blush=true,feet=true;
 switch(k){
 case'bunny':back=E(46,24,9,23,fill,1,'rotate(-12 46 24)')+E(74,24,9,23,fill,1,'rotate(12 74 24)')+E(46,26,4,15,'#FF9EBB',0,'rotate(-12 46 26)')+E(74,26,4,15,'#FF9EBB',0,'rotate(12 74 26)');break;
 case'cat':case'rainbow':back=`<path d="M28 52 L34 22 L54 38 Z M92 52 L86 22 L66 38 Z" fill="${fill}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M34 44 L37 30 L47 38 Z M86 44 L83 30 L73 38 Z" fill="#FF9EBB"/>`;front=`<path d="M22 72 h-10 M22 78 h-9 M98 72 h10 M98 78 h9" stroke="${O}" stroke-width="2" stroke-linecap="round"/>`;break;
 case'bear':back=`<circle cx="32" cy="40" r="12" fill="${c}" stroke="${O}" stroke-width="${sw}"/><circle cx="88" cy="40" r="12" fill="${c}" stroke="${O}" stroke-width="${sw}"/><circle cx="32" cy="40" r="5" fill="#F4B860"/><circle cx="88" cy="40" r="5" fill="#F4B860"/>`;front=E(60,80,10,7,'#FFF4D0',0);mouth='bear';break;
 case'dog':front=E(26,58,10,19,'#F2B48A',1,'rotate(22 26 58)')+E(94,58,10,19,'#F2B48A',1,'rotate(-22 94 58)');mouth='dog';break;
 case'sheep':back=[[34,40],[50,32],[70,32],[86,40],[96,56],[24,56]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="${c}" stroke="${O}" stroke-width="${sw}"/>`).join('');front=E(60,72,26,22,'#FFF8F0',0);break;
 case'frog':back=`<circle cx="42" cy="40" r="14" fill="${c}" stroke="${O}" stroke-width="${sw}"/><circle cx="78" cy="40" r="14" fill="${c}" stroke="${O}" stroke-width="${sw}"/>`;eyes=[[42,40],[78,40]];mouth='wide';break;
 case'chick':back=`<path d="M56 36 q-4 -14 4 -16 q-2 8 4 10 q4 -8 10 -4 q-8 2 -8 10" fill="${c}" stroke="${O}" stroke-width="2.5"/>`;mouth='beak';break;
 case'penguin':front=E(60,82,24,22,'#FFFFFF',0);mouth='beak';break;
 case'hamster':back=`<circle cx="34" cy="42" r="9" fill="${c}" stroke="${O}" stroke-width="${sw}"/><circle cx="86" cy="42" r="9" fill="${c}" stroke="${O}" stroke-width="${sw}"/>`;front=E(60,82,22,16,'#FFF4E6',0);break;
 case'axolotl':back=[-1,1].map(s=>[0,1,2].map(j=>`<path d="M${60+s*36} ${52+j*10} q${s*18} ${-10+j*6} ${s*24} ${-4+j*8}" stroke="#FF7FAE" stroke-width="7" stroke-linecap="round" fill="none"/>`).join('')).join('');mouth='wide';break;
 case'dino':back=[30,44,60,76,90].map((x,j)=>`<path d="M${x-8} ${44-(j===2?8:j%2?4:0)+ (j===0||j===4?10:0)} l8 -14 l8 14 z" fill="#7FD49A" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`).join('');break;
 case'seal':front=`<circle cx="60" cy="76" r="3" fill="${O}"/><path d="M46 78 h-12 M46 82 h-11 M74 78 h12 M74 82 h11" stroke="${O}" stroke-width="2" stroke-linecap="round"/>`;mouth='none';break;
 case'koala':back=`<circle cx="26" cy="48" r="16" fill="${c}" stroke="${O}" stroke-width="${sw}"/><circle cx="94" cy="48" r="16" fill="${c}" stroke="${O}" stroke-width="${sw}"/><circle cx="26" cy="48" r="8" fill="#F7E6EE"/><circle cx="94" cy="48" r="8" fill="#F7E6EE"/>`;front=E(60,76,7,9,'#6F6A86',0);mouth='none';break;
 case'panda':back=`<circle cx="32" cy="40" r="12" fill="#4D4552" stroke="${O}" stroke-width="${sw}"/><circle cx="88" cy="40" r="12" fill="#4D4552" stroke="${O}" stroke-width="${sw}"/>`;extra=E(45,68,9,11,'#4D4552',0,'rotate(20 45 68)')+E(75,68,9,11,'#4D4552',0,'rotate(-20 75 68)');break;
 case'duck':back=`<path d="M58 36 q0 -14 8 -14 q-4 6 0 14" fill="${c}" stroke="${O}" stroke-width="2.5"/>`;mouth='bill';break;
 case'mouse':back=`<circle cx="28" cy="38" r="17" fill="${c}" stroke="${O}" stroke-width="${sw}"/><circle cx="92" cy="38" r="17" fill="${c}" stroke="${O}" stroke-width="${sw}"/><circle cx="28" cy="38" r="9" fill="#FFB3C8"/><circle cx="92" cy="38" r="9" fill="#FFB3C8"/>`;break;
 case'unicorn':back=`<path d="M52 38 L60 6 L68 38 Z" fill="#FFE27A" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M55 28 l10 -4 M54 34 l12 -4 M57 20 l7 -3" stroke="#E3A900" stroke-width="2"/>`+[[38,40,'#FFB8D9'],[30,52,'#B5DCFF'],[84,40,'#C8F09A']].map(([x,y,f])=>`<circle cx="${x}" cy="${y}" r="10" fill="${f}" stroke="${O}" stroke-width="2.5"/>`).join('');break;
 case'whale':back=`<path d="M98 84 q18 -6 16 -26 q-8 8 -16 4" fill="${c}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M60 34 q-6 -14 -14 -14 M60 34 q0 -16 0 -20 M60 34 q6 -14 14 -14" stroke="#6FB8FF" stroke-width="4" stroke-linecap="round" fill="none"/>`;front=E(60,88,26,10,'#E3F2FF',0);feet=false;break;
 case'cloud':back=[[30,62],[44,44],[66,40],[86,50],[94,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${O}" stroke-width="${sw}"/>`).join('')+`<path d="M20 100 a40 40 0 0 1 80 0" stroke="#FF9EBB" stroke-width="5" fill="none"/><path d="M26 100 a34 34 0 0 1 68 0" stroke="#FFE27A" stroke-width="5" fill="none"/><path d="M32 100 a28 28 0 0 1 56 0" stroke="#9FD0FF" stroke-width="5" fill="none"/>`;feet=false;break;
 case'fox':back=`<path d="M26 54 L30 20 L54 38 Z M94 54 L90 20 L66 38 Z" fill="${c}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M30 20 l4 10 l-6 2 Z M90 20 l-4 10 l6 2 Z" fill="#fff"/>`;front=E(60,84,20,12,'#FFF6EE',0);break;
 case'owl':back=`<path d="M30 46 L28 26 L46 38 Z M90 46 L92 26 L74 38 Z" fill="${c}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/>`;extra=`<circle cx="46" cy="66" r="12" fill="#fff" stroke="${O}" stroke-width="2.5"/><circle cx="74" cy="66" r="12" fill="#fff" stroke="${O}" stroke-width="2.5"/>`;eyes=[[46,66],[74,66]];mouth='beak';break;
 case'jelly':feet=false;front=[36,48,60,72,84].map((x,j)=>`<path d="M${x} 96 q${j%2?6:-6} 8 0 16 q${j%2?-6:6} 6 0 12" stroke="${O}" stroke-width="2.5" fill="none"/>`).join('');break;
 case'star':feet=false;break;
 }
 if(k==='star')body=`<path d="M60 12 L74 44 L108 46 L82 68 L92 102 L60 84 L28 102 L38 68 L12 46 L46 44 Z" fill="${c}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M48 14 l6 -10 l6 8 l6 -8 l6 10 Z" fill="#FFB020" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`;
 else if(k==='jelly')body=`<path d="M22 92 Q20 34 60 32 Q100 34 98 92 Q86 86 78 94 Q70 86 60 94 Q50 86 42 94 Q34 86 22 92 Z" fill="${c}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round" opacity=".95"/><circle cx="40" cy="48" r="5" fill="#fff" opacity=".8"/>`;
 else if(k==='whale')body=E(60,72,44,34,fill);
 else body=(feet?E(45,104,11,7,fill)+E(75,104,11,7,fill):'')+E(60,70,40,36,fill)+E(23,84,7,10,fill,1,'rotate(20 23 84)')+E(97,84,7,10,fill,1,'rotate(-20 97 84)');
 if(k==='cloud')body=E(60,72,38,30,'#fff');
 const ey=eyes.map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4.3" ry="5.6" fill="#3A2430"/><circle cx="${x+1.4}" cy="${y-2.2}" r="1.7" fill="#fff"/>`).join('');
 const ch=o.face==='hearts'?[[37,80],[83,80]].map(([x,y])=>`<path d="M${x} ${y+4} l-6 -6 a3.4 3.4 0 0 1 6 -4 a3.4 3.4 0 0 1 6 4 Z" fill="#FF5F8F"/>`).join(''):blush?`<ellipse cx="37" cy="79" rx="6.5" ry="3.8" fill="#FF8FB1" opacity=".6"/><ellipse cx="83" cy="79" rx="6.5" ry="3.8" fill="#FF8FB1" opacity=".6"/>`:'';
 const M={w:`<path d="M54 77 q3 4 6 0 q3 4 6 0" stroke="${O}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,bear:`<path d="M60 79 v3 M54 82 q6 5 12 0" stroke="${O}" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="77" rx="3" ry="2.2" fill="${O}"/>`,dog:`<ellipse cx="60" cy="76" rx="4" ry="3" fill="${O}"/><path d="M55 81 q5 5 10 0" stroke="${O}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M58 83 q2 6 4 0" fill="#FF7F9F"/>`,wide:`<path d="M48 78 q12 10 24 0" stroke="${O}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,beak:`<path d="M55 76 L65 76 L60 84 Z" fill="#FFB347" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`,bill:`<ellipse cx="60" cy="79" rx="9" ry="5" fill="#FFB347" stroke="${O}" stroke-width="2"/>`,none:''}[mouth];
 if(k==='seal')face=`<circle cx="60" cy="76" r="3" fill="${O}"/><path d="M56 81 q4 3 8 0" stroke="${O}" stroke-width="2" fill="none"/>`;
 let acc='';
 if(o.head==='bow')acc=`<g transform="translate(78 36) rotate(15)"><path d="M0 0 L-14 -9 L-14 9 Z M0 0 L14 -9 L14 9 Z" fill="#FF6F9C" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><circle r="4.5" fill="#FF6F9C" stroke="${O}" stroke-width="2.5"/></g>`;
 if(o.head==='flower')acc=`<g transform="translate(38 38)">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-8" rx="5" ry="8" fill="#fff" stroke="${O}" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#FFD23F" stroke="${O}" stroke-width="2"/></g>`;
 if(o.head==='beret')acc=`<path d="M30 40 q30 -26 62 -4 q-30 8 -62 4 Z" fill="#9C7BFF" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="64" cy="26" r="3" fill="#9C7BFF" stroke="${O}" stroke-width="2"/>`;
 if(o.head==='crown')acc=`<path d="M44 38 L44 18 L52 28 L60 14 L68 28 L76 18 L76 38 Z" fill="#FFD23F" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="31" r="3" fill="#FF5F8F"/>`;
 let fa='';
 if(o.face==='glasses')fa=`<circle cx="${eyes[0][0]}" cy="${eyes[0][1]}" r="10" fill="rgba(255,255,255,.25)" stroke="#9C7BFF" stroke-width="3"/><circle cx="${eyes[1][0]}" cy="${eyes[1][1]}" r="10" fill="rgba(255,255,255,.25)" stroke="#9C7BFF" stroke-width="3"/><path d="M${eyes[0][0]+10} ${eyes[0][1]} L${eyes[1][0]-10} ${eyes[1][1]}" stroke="#9C7BFF" stroke-width="3"/>`;
 if(o.face==='star')fa=`<path d="M86 58 l2.5 5 5.5 .8 -4 3.9 1 5.5 -5 -2.6 -5 2.6 1 -5.5 -4 -3.9 5.5 -.8 Z" fill="#FFD23F" stroke="${O}" stroke-width="1.5"/>`;
 const berry=D.x==='berry'?`<g transform="translate(80 40) rotate(20)"><path d="M0 -6 q8 0 7 8 q-2 8 -7 10 q-5 -2 -7 -10 q-1 -8 7 -8 Z" fill="#FF5F7E" stroke="${O}" stroke-width="2"/><path d="M-4 -6 l4 -5 l4 5" fill="#6CCB7A" stroke="${O}" stroke-width="1.5"/></g>`:'';
 const sp=D.r>0&&!o.plain?`<path d="M104 18 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 Z M14 30 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 Z" fill="${D.r>1?'#FFB020':'#B79BFF'}"/>`:'';
 const grad=k==='rainbow'?`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC2D4"/><stop offset=".35" stop-color="#FFE9A8"/><stop offset=".65" stop-color="#BFF0D9"/><stop offset="1" stop-color="#C9D8FF"/></linearGradient></defs>`:'';
 return `<svg class="doll" viewBox="0 0 120 120" role="img" aria-label="${D.n}">${grad}${back}${body}${extra}${front}${ey}${ch}${face||M}${berry}${acc}${fa}${sp}</svg>`}

/* ============ sound ============ */
let AC=null;
const ac=()=>{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC};
/* ---- original background music (synthesized) ---- */
const MUS=(()=>{
 const NN={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
 const hz=n=>{const m=/^([A-G])(#|b)?(\d)$/.exec(n);if(!m)return 0;const s=NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12;return 440*Math.pow(2,(s-69)/12)};
 const sp=s=>s.trim().split(/\s+/);
 const T={
  home:{bpm:100,bar:8,vol:1,inst:'bell',hat:0,
   mel:sp('E5 . G5 . C6 - G5 . A5 . G5 E5 C5 - . . F5 . A5 . C6 . A5 F5 G5 - . D5 G5 - . . E5 G5 C6 E6 D6 - C6 . A5 - G5 . E5 . C5 . F5 A5 C6 A5 B5 . D6 . C6 - - . . . . .'),
   ch:[['C3','C4','E4','G4'],['A2','A3','C4','E4'],['F2','F3','A3','C4'],['G2','G3','B3','D4'],['C3','C4','E4','G4'],['A2','A3','C4','E4'],['F2','F3','A3','C4'],['C3','C4','E4','G4']],bass:'1...5...',arp:'.a.b.c.b'},
  plum:{bpm:138,bar:8,vol:.9,inst:'bell',hat:0,
   mel:sp('. . . . . . G5 E5 G5 - F#5 - D#5 - E5 - D5 D5 D5 - C#5 C#5 C#5 - C5 C5 C5 - B4 E5 C5 E5 B4 - - - . . G4 E4 G4 - F#4 - C5 - B4 - G5 G5 G5 - F#5 F#5 F#5 - E5 E5 E5 - D#5 F#5 E5 F#5 D#5 - - - . . . .'),
   ch:[['E3','G3','B3','E4'],['B2','A3','B3','D#4'],['G2','G3','B3','D4'],['A2','G3','A3','C4'],['E3','G3','B3','E4'],['C3','G3','C4','E4'],['A2','F#3','A3','C4'],['B2','F#3','A3','B3']],bass:'1...5...',arp:'..a...b.'},
  claw:{bpm:132,bar:8,vol:.9,inst:'lead',hat:1,
   mel:sp('F5 A5 C6 A5 F5 . C5 . D5 F5 A5 F5 D5 . . A4 Bb4 D5 F5 D5 Bb5 - A5 G5 G5 - E5 . C5 . . . F5 A5 C6 F6 E6 C6 A5 . D6 - C6 A5 F5 . D5 . Bb5 A5 G5 F5 G5 . A5 . F5 - . . . . . .'),
   ch:[['F2','F3','A3','C4'],['D2','D3','F3','A3'],['Bb1','Bb2','D3','F3'],['C2','C3','E3','G3'],['F2','F3','A3','C4'],['D2','D3','F3','A3'],['Bb1','Bb2','D3','F3'],['F2','F3','A3','C4']],bass:'1.8.1.8.',arp:'..a...b.'},
  story:{bpm:122,bar:8,vol:1,inst:'bell',hat:1,
   mel:sp('C5 . C5 D5 E5 . E5 . G5 . E5 . C5 . . . F5 . F5 G5 A5 . A5 . G5 - . . D5 . . . E5 G5 C6 . E5 G5 C6 . A5 G5 E5 . C5 . . . F5 A5 G5 E5 D5 . G4 . C5 - . . C6 . . .'),
   ch:[['C3','C4','E4','G4'],['C3','C4','E4','G4'],['F2','F3','A3','C4'],['G2','G3','B3','D4'],['C3','C4','E4','G4'],['A2','A3','C4','E4'],['F2','F3','A3','C4'],['C3','C4','E4','G4']],bass:'1.8.1.8.',arp:'.a.b.c.b'},
  rest:{bpm:112,bar:8,vol:.9,inst:'bell',hat:1,
   mel:sp('C5 E5 G5 E5 A5 G5 E5 . F5 A5 C6 A5 G5 . E5 . E5 G5 A5 C6 D6 C6 A5 . G5 . D5 . G5 - . .'),
   ch:[['C3','C4','E4','G4'],['F2','F3','A3','C4'],['A2','A3','C4','E4'],['G2','G3','B3','D4']],bass:'1...5...',arp:'.a.b.c.b'},
  play:{bpm:66,bar:8,vol:.45,inst:'bell',hat:0,
   mel:sp('E5 - - - - - - - . . . . G5 - - - C5 - - - - - - - . . . . D5 - - - E5 - - - - - - - . . . . A4 - - - G4 - - - - - - - . . . . B4 - - -'),
   ch:[['C3','E4','G4','B4'],['A2','C4','E4','G4'],['F2','A3','C4','E4'],['G2','B3','D4','E4']],bass:'1.......',arp:'pad'}};
 let cur=null,step=0,next=0,timer=null,bus=null,noise=null;
 const on=()=>S.set.music!==false;
 function voice(f,t,d,kind,v){if(!f)return;const a=AC,o=a.createOscillator(),g=a.createGain();
  if(kind==='bell'){o.type='sine';const o2=a.createOscillator(),g2=a.createGain();o2.type='sine';o2.frequency.value=f*3;g2.gain.setValueAtTime(v*.25,t);g2.gain.exponentialRampToValueAtTime(.0001,t+.25);o2.connect(g2).connect(bus);o2.start(t);o2.stop(t+.3);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.5,d*1.4))}
  else if(kind==='lead'){o.type='triangle';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.setValueAtTime(v,t+d*.6);g.gain.exponentialRampToValueAtTime(.0001,t+d+.08)}
  else if(kind==='bass'){o.type='triangle';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+Math.min(.45,d))}
  else{o.type='sine';g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.6);g.gain.setValueAtTime(v,t+d-.5);g.gain.linearRampToValueAtTime(.0001,t+d+.4)}
  o.frequency.value=f;o.connect(g).connect(bus);o.start(t);o.stop(t+Math.max(d,.5)*1.6+.5)}
 function hat(t){if(!noise){noise=AC.createBuffer(1,AC.sampleRate*.05,AC.sampleRate);const c=noise.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;f.type='highpass';f.frequency.value=7000;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.04);s.connect(f).connect(g).connect(bus);s.start(t)}
 function tick(){if(!cur||!AC)return;const tr=T[cur],sd=60/tr.bpm/2;
  while(next<AC.currentTime+.2){const L=tr.mel.length,i=step%L,bi=Math.floor(i/tr.bar)%tr.ch.length,pos=i%tr.bar,ch=tr.ch[bi],tok=tr.mel[i];
   if(tok!=='.'&&tok!=='-'){let d=1;while(tr.mel[(i+d)%L]==='-'&&d<12)d++;voice(hz(tok),next,d*sd,tr.inst,tr.inst==='lead'?.11:.16)}
   const bc=tr.bass[pos];if(bc==='1')voice(hz(ch[0]),next,sd*2,'bass',.2);else if(bc==='5')voice(hz(ch[0])*1.5,next,sd*2,'bass',.16);else if(bc==='8')voice(hz(ch[0])*2,next,sd,'bass',.13);
   if(tr.arp==='pad'){if(pos===0)for(let k=1;k<4;k++)voice(hz(ch[k]),next,sd*tr.bar,'pad',.035)}
   else{const ac2=tr.arp[pos];if(ac2&&ac2!=='.')voice(hz(ch[{a:1,b:2,c:3}[ac2]]),next,sd,'bell',.05)}
   if(tr.hat&&pos%2===1)hat(next);
   step++;next+=sd}}
 function set(name){if(name===cur&&timer)return;cur=name;if(!AC||!on())return;
  if(!bus){bus=AC.createGain();bus.gain.value=0;bus.connect(AC.destination)}
  const t=AC.currentTime,vol=.55*T[name].vol;bus.gain.cancelScheduledValues(t);bus.gain.setValueAtTime(bus.gain.value,t);bus.gain.linearRampToValueAtTime(.0001,t+.25);
  step=0;next=t+.3;bus.gain.linearRampToValueAtTime(vol,t+.9);if(!timer)timer=setInterval(tick,40)}
 function stop(){if(timer){clearInterval(timer);timer=null}if(bus&&AC){const t=AC.currentTime;bus.gain.cancelScheduledValues(t);bus.gain.setValueAtTime(bus.gain.value,t);bus.gain.linearRampToValueAtTime(.0001,t+.3)}}
 function start(){if(!on())return;try{ac();const c=cur||'home';cur=null;set(c)}catch(e){}}
 return {set:n=>{if(!timer){cur=n;if(AC&&on())start()}else set(n)},start,stop,on}})();
/* audio unlock: phones only allow sound after a real tap (touchend/click), and iPhone mutes web audio on silent mode unless a media element plays */
let silentEl=null;
function silentWav(){const n=4410,b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,44100,true);v.setUint32(28,88200,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
 return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
function unlockAudio(){
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 try{if(!silentEl){silentEl=document.createElement('audio');silentEl.src=silentWav();silentEl.loop=true;silentEl.setAttribute('playsinline','');silentEl.volume=.01}
  const p=silentEl.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}
 try{const a=ac();
  const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0);
  if(MUS.on())MUS.start();
  const done=()=>{if(a.state==='running')['touchend','pointerup','click','keydown'].forEach(t=>removeEventListener(t,unlockAudio,true))};
  if(a.resume)a.resume().then(done,()=>{});done()}catch(e){}}
['touchend','pointerup','click','keydown'].forEach(t=>addEventListener(t,unlockAudio,true));
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden){AC.suspend();silentEl&&silentEl.pause()}else{AC.resume();if(silentEl&&MUS.on())silentEl.play().catch(()=>{})}});
document.addEventListener('click',e=>{const b=e.target.closest('.mus');if(!b)return;S.set.music=!MUS.on();save();if(MUS.on())MUS.start();else MUS.stop();document.querySelectorAll('.mus').forEach(x=>{x.classList.toggle('off',!MUS.on());x.setAttribute('aria-pressed',MUS.on())});toast(MUS.on()?'배경음악 켰어요':'배경음악 껐어요')});
function balloons(n=8){if(RM)return;for(let i=0;i<n;i++){const el=document.createElement('div'),c=RBC[(i+Math.floor(Math.random()*6))%6];el.className='bln';
 el.style.cssText=`left:${4+Math.random()*80}%;--d:${4+Math.random()*2.5}s;--w:${i*.14}s;--x:${Math.round(Math.random()*80-40)}px;width:${48+Math.random()*22}px`;
 el.innerHTML=`<svg viewBox="0 0 60 110" aria-hidden="true"><path d="M30 76 Q24 88 32 96 Q38 104 30 110" fill="none" stroke="#B9A3C9" stroke-width="2"/><ellipse cx="30" cy="36" rx="26" ry="32" fill="${c}"/><ellipse cx="20" cy="22" rx="6" ry="10" fill="#fff" opacity=".55" transform="rotate(-25 20 22)"/><path d="M25 70 L35 70 L30 77 Z" fill="${c}"/></svg>`;
 let gone=false;const pop=()=>{if(gone||!el.isConnected)return;gone=true;const r=el.getBoundingClientRect();if(r.bottom>0)burst(r.left+r.width/2,r.top+r.height*.33,26,{v:6});snd('pop');el.remove()};
 el.addEventListener('pointerdown',e=>{e.stopPropagation();pop()});el.addEventListener('animationend',e=>{if(e.animationName==='fly')el.remove()});
 if(i%2)setTimeout(pop,(i*.14+1.6+Math.random()*1.8)*1000);document.body.appendChild(el)}}
function snd(type){if(!S.set.sound)return;try{ac();const seq={ok:[[660,.0],[880,.09],[1175,.18]],so:[[392,0],[349,.14]],lv:[[523,0],[659,.1],[784,.2],[1047,.3],[1319,.42]],fan:[[523,0],[659,.12],[784,.24],[1047,.36],[784,.5],[1047,.62],[1319,.74],[1568,.9],[1319,.9],[1047,.9]],pop:[[880,0],[1320,.06]],boing:[[440,0],[660,.05],[990,.1],[1320,.15]],tick:[[1200,0]],grab:[[300,0],[250,.1],[200,.2]]}[type]||[];const t0=AC.currentTime;for(const[f,d]of seq){const o=AC.createOscillator(),g=AC.createGain();o.type=type==='so'?'sine':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t0+d);g.gain.exponentialRampToValueAtTime(.18,t0+d+.02);const L=type==='fan'&&d>=.9?.9:.22;g.gain.exponentialRampToValueAtTime(.0001,t0+d+L);o.connect(g).connect(AC.destination);o.start(t0+d);o.stop(t0+d+L+.05)}}catch(e){}}
const cv=$('#fx'),cx=cv.getContext('2d');let parts=[],fxOn=false;
const fit=()=>{cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio};fit();addEventListener('resize',fit);
const COL=['#FF8FB1','#FFE07A','#7FDCC0','#C2A8FF','#9CD3FF','#FF4F7B','#FFFFFF'];
function burst(x,y,n=40,o={}){if(RM)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(o.v||7)*(.4+Math.random());parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||3),g:o.g??.25,life:1,dec:.012+Math.random()*.012,s:4+Math.random()*6,c:o.c||pick(COL),rot:Math.random()*6,vr:(Math.random()-.5)*.3,sh:o.sh||pick(['r','c','s'])})}if(!fxOn){fxOn=true;requestAnimationFrame(loop)}}
function confetti(){const W=innerWidth;for(let i=0;i<5;i++)setTimeout(()=>burst(W*(.15+Math.random()*.7),innerHeight*.25,45,{v:9,up:5}),i*180)}
function fireworks(n=6){const W=innerWidth,H=innerHeight;for(let i=0;i<n;i++)setTimeout(()=>{const c=pick(COL.slice(0,6));burst(W*(.15+Math.random()*.7),H*(.12+Math.random()*.35),60,{v:6,up:0,g:.08,c,sh:'c'});snd('pop')},i*320)}
function loop(){const d=devicePixelRatio;cx.clearRect(0,0,cv.width,cv.height);parts=parts.filter(p=>p.life>0);for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.99;p.life-=p.dec;p.rot+=p.vr;cx.save();cx.globalAlpha=Math.max(0,p.life);cx.translate(p.x*d,p.y*d);cx.rotate(p.rot);cx.fillStyle=p.c;if(p.sh==='c'){cx.beginPath();cx.arc(0,0,p.s*d/2,0,7);cx.fill()}else if(p.sh==='s'){cx.beginPath();for(let k=0;k<10;k++){const r=(k%2?p.s*.45:p.s)*d,a=k*Math.PI/5;cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}cx.fill()}else cx.fillRect(-p.s*d/2,-p.s*d/4,p.s*d,p.s*d/2);cx.restore()}if(parts.length)requestAnimationFrame(loop);else{fxOn=false;cx.clearRect(0,0,cv.width,cv.height)}}
