(()=>{
const C=window.CONTENT,$=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Playful gate only, not real security.
const HASH='8edd156456fe3dc9cc676cc7fe1f60ee2750ac3a18daf41a80b3c4144fb4c482';
$('eye').onclick=()=>{const p=$('p'),s=p.type==='password';p.type=s?'text':'password';$('eye').textContent=s?'Hide':'Show'};
$('gate').onsubmit=async e=>{e.preventDefault();const u=$('u').value.trim(),p=$('p').value;
 if(!u||!p)return $('err').textContent='Enter your username and password.';
 const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(p)))].map(b=>b.toString(16).padStart(2,'0')).join('');
 if(u!=='HK'||h!==HASH)return $('err').textContent='Those details don’t match. Try again.';
 $('gate').hidden=true;$('app').hidden=false;render()};

// Pages
const pages=[];const add=(cls,html,music=null)=>pages.push({cls,html,music});
add('center',`<h2>${esc(C.welcome)}</h2>`);
add('cover center',`<h1>${esc(C.title)}</h1>`);
const letter=i=>{const l=C.letters[i];add('letter',`<h2>${esc(l.heading)}</h2><div class="body">${esc(l.body)}</div><div>${esc(l.date)}</div><div class="sig">${esc(l.signature)}</div>`,l.music)};
const fig=n=>{const id=String(n).padStart(2,'0');return `<figure><img src="photos/photo-${id}.jpg" alt="Photo ${n}"><figcaption>${esc(C.captions[n]||'[ADD YOUR OWN CAPTION]')}</figcaption></figure>`};
const styles=[[['full',1],['duo',2],['collage',3]],[['polaroid',3],['cinema',3]]];
const group=(from,to,g)=>{let n=from,k=0;const s=styles[g%2];while(n<=to){const [cls,size]=s[k++%s.length];let h='';for(let j=0;j<size&&n<=to;j++)h+=fig(n++);add(cls,h)}};
letter(0);
for(let g=0;g<6;g++){group(g*6+1,g*6+6,g);letter(g+1)}
group(37,C.totalPhotos,0);letter(7);

// Navigation
let at=0;const wide=matchMedia('(min-width:860px)');
const views=()=>{if(!wide.matches)return pages.map((_,i)=>[i]);const v=[[0],[1]];for(let i=2;i<pages.length;i+=2)v.push(i+1<pages.length?[i,i+1]:[i]);return v};
function render(dir){const v=views();let i=v.findIndex(x=>x.includes(at));const ids=v[i];
 $('book').innerHTML=ids.map(n=>`<section class="page ${pages[n].cls} ${dir?'turn-'+dir:''}">${pages[n].html}</section>`).join('');
 $('num').textContent=`Page ${ids.map(n=>n+1).join('–')} of ${pages.length}`;
 $('bar').value=(ids.at(-1)+1)/pages.length*100;
 $('prev').disabled=i===0;$('next').disabled=i===v.length-1;
 const m=ids.map(n=>pages[n].music).find(x=>x!=null);if(m!=null&&m!==cur)load(m)}
function go(d){if($('app').hidden)return;const v=views(),i=v.findIndex(x=>x.includes(at))+d;if(!v[i])return;at=v[i][0];render(d>0?'f':'b')}
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);
addEventListener('keydown',e=>{if($('viewer').open)return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
wide.addEventListener('change',()=>{if(!$('app').hidden)render()});
let sx=null,swiped=false;
$('book').addEventListener('pointerdown',e=>{sx=e.clientX;swiped=false});
$('book').addEventListener('pointerup',e=>{if(sx==null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>45){swiped=true;go(d<0?1:-1)}});
$('book').addEventListener('dragstart',e=>e.preventDefault());
$('book').onclick=e=>{if(!swiped&&e.target.tagName==='IMG'){$('viewer').querySelector('img').src=e.target.src;$('viewer').showModal()}};
$('viewer').querySelector('button').onclick=()=>$('viewer').close();

// Music: one shared player; never restarts after the visitor pauses.
const audio=new Audio();let cur=null,wanted=false,timer;
const T=C.tracks;
function ui(){$('play').textContent=audio.paused?'Play':'Pause';$('mute').textContent=audio.muted?'Unmute':'Mute'}
function start(){audio.volume=0;audio.play().then(()=>{clearInterval(timer);timer=setInterval(()=>{const t=+$('vol').value;audio.volume=Math.min(t,audio.volume+.05);if(audio.volume>=t)clearInterval(timer)},60)}).catch(()=>$('song').textContent='Couldn’t play. Tap Play again or check the file.')}
function load(i){if(!T[i])return;cur=i;clearInterval(timer);audio.src=T[i].file;$('song').textContent=[T[i].title,T[i].artist].filter(Boolean).join(' · ');if(wanted)start()}
$('play').onclick=()=>{if(!T.length)return;if(cur==null)load(C.defaultMusic);if(audio.paused){wanted=true;start()}else{wanted=false;clearInterval(timer);audio.pause()}};
const skip=d=>T.length&&load(((cur??0)+d+T.length)%T.length);
$('mprev').onclick=()=>skip(-1);$('mnext').onclick=()=>skip(1);audio.onended=()=>skip(1);
$('mute').onclick=()=>{audio.muted=!audio.muted;ui()};
$('vol').oninput=()=>{clearInterval(timer);audio.volume=+$('vol').value};
audio.onplay=audio.onpause=ui;
audio.onerror=()=>$('song').textContent='This song file couldn’t be loaded.';
})();
