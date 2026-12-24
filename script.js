if(!window.Android&&(navigator.standalone||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches))document.documentElement.classList.add("app")
;

const $=id=>document.getElementById(id);
let s={name:"Alex",color:"#ccd0d9",photo:"",msgs:[{me:0,t:"hey! you up?"},{me:1,t:"yep, making a mockup 😄"},{me:0,t:"tap a bubble to edit it"},{me:1,t:"double tap the background for a new one"}]};
try{const x=JSON.parse(localStorage.getItem("glassmsgr"));if(x&&x.msgs)s=x}catch(e){}
if(s.color==="#8e8ea0")s.color="#ccd0d9";
const save=()=>{try{localStorage.setItem("glassmsgr",JSON.stringify(s))}catch(e){}};
navigator.storage?.persist?.().catch(()=>{});

function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
const close=()=>{$("sheet").classList.remove("open")};
function open(title){const c=$("card");c.textContent="";c.appendChild(el("h3","",title));$("sheet").classList.remove("mid");$("sheet").classList.add("open");return c}
function row(c,...btns){const r=el("div","row");btns.forEach(([label,fn,cls])=>{const b=el("button",cls||"",label);b.onclick=()=>fn(b);r.appendChild(b)});c.appendChild(r);return r}
$("sheet").onclick=e=>{if(e.target===$("sheet")&&!$("card").querySelector(".rec"))close()};

const tick=()=>{const d=new Date();$("clock").textContent=(d.getHours()%12||12)+":"+String(d.getMinutes()).padStart(2,"0")};
tick();setInterval(tick,10000);
const MOON=$("dnd").innerHTML;
const path=d=>`<path d="${d}"/>`;
const FOCUS=[["Do Not Disturb",MOON],
  ["Heart",path("M12 22C4 16 0 12.5 0 8a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 4.500-4 8-12 14Z")],
  ["Work",path("M8 2h8l1 1v3h5l2 2v13l-2 2H2l-2-2V8l2-2h5V3ZM9.500 4.500V6h5V4.500Z")],
  ["Personal",path("M12 1a5.500 5.500 0 1 1 0 11 5.500 5.500 0 0 1 0-11ZM1 23c0-6 5-9 11-9s11 3 11 9Z")],
  ["Sleep",path("M0 4h3v10h8V7h8a5 5 0 0 1 5 5v9h-3v-3H3v3H0ZM7 7a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z")]];
const focusAt=()=>s.dnd===false?FOCUS.length:(s.focus||0);
const dnd=()=>{const i=focusAt(),e=$("dnd");e.style.display=i<FOCUS.length?"":"none";
  if(i<FOCUS.length){e.innerHTML=FOCUS[i][1];e.setAttribute("aria-label",FOCUS[i][0])}};
dnd();$("when").onclick=()=>{const i=(focusAt()+1)%(FOCUS.length+1);s.dnd=i<FOCUS.length;s.focus=i%FOCUS.length;save();dnd()};
(()=>{
const bars=[...document.querySelectorAll("#sig rect")],arcs=[...document.querySelectorAll("#wifi path")],fill=$("batfill");
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
let sig=3,wf=3,bat=rnd(55,90),chg=false;
const drawSig=()=>bars.forEach((b,i)=>b.style.opacity=i<sig?1:.3);
const drawWf=()=>arcs.forEach((a,i)=>a.style.opacity=i>=3-wf?1:.3);
const drawBat=()=>{const w=Math.max(1.5,19.5*bat/100);fill.setAttribute("width",w);fill.style.width=w+"px";window.batNow=bat;fill.style.fill=bat>50?"currentColor":batColor()};
const batColor=()=>bat<=20?"#ff3b30":bat<=50?"#ffcc00":"#fff";
const sigLoop=()=>{const r=Math.random();sig=r<.5?2:3;drawSig();setTimeout(sigLoop,rnd(9000,11000))};
const wfLoop=()=>{const r=Math.random();wf=r<.2?2:3;drawWf();setTimeout(wfLoop,rnd(9000,11000))};
const batLoop=()=>{
  if(live||manual){setTimeout(batLoop,5000);return}
  if(chg){bat=Math.min(100,bat+rnd(1,2));if(bat>=100||Math.random()<.05)chg=false}
  else{bat=Math.max(1,bat-1);if((bat<=15&&Math.random()<.5)||Math.random()<.03)chg=true}
  drawBat();setTimeout(batLoop,rnd(2500,6000));
};
let live=false,manual=s.bat!=null;
if(manual){bat=s.bat;chg=false}
const pop=$("batpop"),box=$("batbox"),big=$("batbig"),icon=fill.ownerSVGElement;
const drawBig=()=>{$("batlvl").style.width=bat+"%";$("batlvl").style.background=batColor();$("batnum").textContent=bat+"%";big.setAttribute("aria-valuenow",bat)};
const setBat=v=>{bat=Math.max(1,Math.min(100,Math.round(v)));manual=true;chg=false;s.bat=bat;save();drawBat();drawBig()};
const fromIcon=()=>{const a=icon.getBoundingClientRect(),p=pop.getBoundingClientRect();return`translate(${a.left+a.width/2-p.left-p.width/2}px,${a.top+a.height/2-p.top-p.height/2}px) scale(.1)`};
let closing;
icon.style.cursor="pointer";icon.style.padding="10px";icon.style.margin="-10px";icon.style.boxSizing="content-box";
icon.onclick=()=>{clearTimeout(closing);drawBig();pop.classList.add("open");box.style.transition="none";box.style.transform=fromIcon();void box.offsetWidth;box.style.transition="";box.style.transform="";pop.classList.add("show")};
pop.onclick=e=>{if(e.target!==pop)return;box.style.transform=fromIcon();pop.classList.remove("show");closing=setTimeout(()=>pop.classList.remove("open"),350)};
const drag=e=>{const r=big.getBoundingClientRect();setBat((e.clientX-r.left-11)/(r.width-22)*100)};
big.onpointerdown=e=>{big.setPointerCapture(e.pointerId);drag(e)};
big.onpointermove=e=>{if(big.hasPointerCapture(e.pointerId))drag(e)};
big.onkeydown=e=>{const d={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];if(d){e.preventDefault();setBat(bat+d)}};
if(navigator.getBattery){navigator.getBattery().then(b=>{live=true;const sync=()=>{if(manual)return;bat=Math.round(b.level*100);chg=b.charging;drawBat()};sync();b.addEventListener("levelchange",sync);b.addEventListener("chargingchange",sync)}).catch(()=>{})}
drawSig();drawWf();drawBat();
setTimeout(sigLoop,10000);setTimeout(wfLoop,7000);setTimeout(batLoop,3000);
})();
(()=>{
const isle=$("island"),top_=$("top");
$("phone").appendChild(isle);isle.addEventListener("contextmenu",e=>e.preventDefault());
const ico={phone:'<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2 4.6.8a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1l.8 4.6z"/></svg>',
video:'<svg class="vc" viewBox="0 0 28 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="1.5" y="5.5" width="17" height="13" rx="4"/><path d="m22.5 10.5 4-3v9l-4-3z"/></svg>',
bolt:'<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 10-13h-7z"/></svg>'};
const time=()=>{const t=Math.floor((Date.now()-s.isle.since)/1000);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
const eq=c=>`<span class="eq" style="color:${c}">${"<i></i>".repeat(6)}</span>`;
setInterval(()=>isle.querySelectorAll(".eq i").forEach((b,i)=>b.style.height=3+Math.random()*[9,13,17,16,12,8][i]+"px"),140);
let artColor="#1ed760";
function readColor(){
  if(!s.art)return;const img=new Image();
  img.onload=()=>{const cv=el("canvas");cv.width=cv.height=1;const x=cv.getContext("2d");x.drawImage(img,0,0,1,1);
    const d=[...x.getImageData(0,0,1,1).data].slice(0,3),k=235/Math.max(60,...d);
    artColor=`rgb(${d.map(v=>Math.min(255,Math.round(v*k+25)))})`;
    const q=isle.querySelector(".eq");if(q&&s.isle&&s.isle.type==="music")q.style.color=artColor};
  img.src=s.art;
}
readColor();
const tint=(c,h)=>`<span style="display:flex;gap:5px;align-items:center;color:${c}">${h}</span>`;
let leaving;
const ORDER=["record","music","call","video","mode"];
const shown=()=>s.view||(s.rec?"record":null);
function fit(){
  const sys=document.querySelector(".sys"),p=$("phone").getBoundingClientRect(),split=s.rec&&shown()!=="record";
  const w=Math.max(140,Math.min(174,p.width-200)),edge=p.left+p.width/2+(split?82:w/2+8),left=sys.getBoundingClientRect().left;
  [...sys.children].forEach(c=>{const x=c.getBoundingClientRect(),o=c.classList.contains("gone")?12:0;
    c.classList.toggle("gone",!!shown()&&Math.max(left,x.left-o+(c.id?0:10))<edge)});
}
addEventListener("resize",fit);
function draw(){
  const k=shown();
  $("phone").classList.toggle("split",!!(s.rec&&k!=="record"));
  play();fit();
  clearTimeout(leaving);
  if(!k){if(isle.classList.contains("on")){isle.classList.add("off");leaving=setTimeout(()=>{isle.classList.remove("on","off");isle.innerHTML=""},380)}return}
  isle.classList.remove("off");isle.classList.add("on");
  isle.classList.toggle("paused",k==="music"&&!(s.playing&&song));
  const t='<span class="t"></span>';
  isle.innerHTML={
    music:(s.art?`<img alt="Album" src="${s.art}">`:'<span class="noart"></span>')+eq(artColor),
    call:'<span style="margin-left:auto">'+tint("#30d158",ico.phone+t)+'</span>',
    video:'<span style="margin-left:auto">'+tint("#30d158",ico.video)+'</span>',
    mode:s.dark?tint("#a99cff",'<svg viewBox="0 0 24 24"><path d="M21 14.500A9 9 0 0 1 9.500 3a9 9 0 1 0 11.500 11.500z"/></svg>')+'<span>Dark</span>':tint("#ffd60a",'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 1.500v2M12 20.500v2M1.500 12h2M20.500 12h2M4.600 4.600 6 6M18 18l1.400 1.400M4.600 19.400 6 18M18 6l1.400-1.400"/></svg>')+'<span>Light</span>',
    record:s.rec?'<span class="dot"></span>'+tint("#ff453a",t):'<span class="dot idle"></span>'+tint("#ff453a","Record")
  }[k]||"";
  tick();
}
function tick(){
  const t=isle.querySelector(".t"),since=shown()==="record"?s.rec?.since:s.since;
  if(t&&since){const n=Math.floor((Date.now()-since)/1000);t.textContent=Math.floor(n/60)+":"+String(n%60).padStart(2,"0")}
}
setInterval(tick,500);
const show=v=>{if(v!==s.view)s.since=Date.now();s.view=v;save();close();draw()};
const step=d=>{const k=shown();if(!k)return;const v=ORDER[ORDER.indexOf(k)+d];if(v)show(v)};
function record(){
  if(s.rec){s.rec=null;window.recorder.stop();s.view="record"}
  else{s.rec={since:Date.now()};if(!window.recorder.start())s.rec=null}
  save();draw();
}
const isle2=el("button");isle2.id="isle2";isle2.type="button";isle2.setAttribute("aria-label","Stop recording");isle2.innerHTML='<span class="dot"></span>';$("phone").appendChild(isle2);
isle2.onclick=()=>{const v=s.view;record();s.view=v;save();draw()};
let ac,dest,song,node,offset=0,began=0;
const audio=()=>{if(!ac){ac=new AudioContext();dest=ac.createMediaStreamDestination()}if(ac.state==="suspended")ac.resume().catch(()=>{});return ac};
function play(){
  const want=s.playing&&song&&!document.hidden;
  if(want&&!node){node=ac.createBufferSource();node.buffer=song;node.loop=true;node.connect(ac.destination);node.connect(dest);began=ac.currentTime-offset;node.start(0,offset%song.duration)}
  else if(!want&&node){offset=ac.currentTime-began;node.stop();node=null}
}
async function useSong(blob){
  const data=await audio().decodeAudioData(await blob.arrayBuffer());
  if(node){node.stop();node=null}
  song=data;offset=0;play();draw();
}
const songDB=(mode,run)=>new Promise((ok,no)=>{const q=indexedDB.open("glassmsgr-media",1);
  q.onupgradeneeded=()=>q.result.createObjectStore("m");q.onerror=()=>no(q.error);
  q.onsuccess=()=>{const t=q.result.transaction("m",mode),r=run(t.objectStore("m"));t.oncomplete=()=>ok(r.result);t.onerror=()=>no(t.error)}});
window.songTrack=()=>{if(!song)return null;audio();return dest.stream.getAudioTracks()[0].clone()};
addEventListener("pointerdown",()=>{if(ac)audio()},true);
document.addEventListener("visibilitychange",play);
addEventListener("load",()=>songDB("readonly",o=>o.get("song")).then(b=>b&&useSong(b)).catch(()=>{}));
const pickSong=el("input");pickSong.type="file";pickSong.accept="audio/*";pickSong.hidden=true;$("phone").appendChild(pickSong);
pickSong.onchange=()=>{
  const file=pickSong.files[0];if(!file)return;pickSong.value="";
  s.playing=true;save();useSong(file).then(()=>songDB("readwrite",o=>o.put(file,"song"))).catch(()=>alert("Couldn't use that song."));
  close();
};
function askSong(){
  const c=open("Add the song");
  row(c,["Not now",close],["Choose song",()=>pickSong.click(),"main"]);
}
const f=el("input");f.type="file";f.accept="image/*";f.hidden=true;$("phone").appendChild(f);
f.onchange=()=>{
  const file=f.files[0];if(!file)return;
  const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{
    const cv=el("canvas");cv.width=cv.height=120;const m=Math.min(img.width,img.height);
    cv.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,120,120);
    s.art=cv.toDataURL("image/jpeg",.85);URL.revokeObjectURL(url);f.value="";show("music");readColor();askSong();
  };
  img.src=url;
};
delete s.isle;delete s.lastIsle;s.rec=null;s.view=null;
let from=null,swiped=false;
[top_,isle].forEach(n=>n.addEventListener("pointerdown",e=>{from={x:e.clientX,y:e.clientY,isle:n===isle};swiped=false}));
isle.style.touchAction=top_.style.touchAction="none";
addEventListener("pointerup",e=>{
  if(!from)return;
  const dx=e.clientX-from.x,dy=e.clientY-from.y,onIsle=from.isle;from=null;
  if(onIsle&&Math.abs(dx)>25&&Math.abs(dx)>Math.abs(dy)){swiped=true;step(dx<0?1:-1)}
  else if(dy>30){swiped=true;if(!s.view)show("music")}
  else if(dy<-15){swiped=true;show(null)}
});
addEventListener("pointercancel",()=>from=null);
[top_,isle].forEach(n=>n.addEventListener("click",e=>{if(swiped){swiped=false;e.stopPropagation();e.preventDefault()}},true));
function applyMode(){
  const on=!!s.dark;$("phone").classList.toggle("dark",on);document.documentElement.classList.toggle("fbdark",on);
  if(!window.darkRules){window.darkRules=[];for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}for(const r of rs)if(r.media&&r.media.mediaText==="all")window.darkRules.push(r)}}
  window.darkRules.forEach(r=>r.media.mediaText=on?"all":"not all");
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.media=(m.content==="#000000")===on?"all":"not all");
}
addEventListener("load",applyMode);
function tap(e){
  const k=shown();
  if(k==="record")record();
  else if(k==="music"){
    if(!s.art||e?.target.closest("img,.noart"))f.click();
    else if(!song)askSong();
    else{s.playing=!s.playing;save();draw()}
  }
  else if(k==="mode"){s.dark=!s.dark;try{localStorage.setItem("meow-dark",s.dark?"1":"0")}catch(e){}save();applyMode();draw();dispatchEvent(new Event("resize"))}
}
try{const d=localStorage.getItem("meow-dark");if(d!==null)s.dark=d==="1"}catch(e){}
applyMode();
isle.onclick=tap;
isle.onkeydown=e=>{if(e.key==="Enter")tap();else if(e.key==="ArrowLeft")step(-1);else if(e.key==="ArrowRight")step(1)};
draw();
})();

;

window.recorder=(()=>{
const phone=$("phone"),cache=new Map();
let rec=null,raf=0,ctx,cv,origin,last=0,cost=0,K=2;
const image=src=>{let i=cache.get(src);if(!i){i=new Image();i.src=src.startsWith('data:image/svg+xml,')&&!src.includes('width%3D')?src.replace('%3Csvg%20','%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20'):src;cache.set(src,i)}if(!i.complete||!i.naturalWidth)return null;
  if(!src.startsWith("data:image/svg"))return i;
  if(!i.bitmap){const c=document.createElement("canvas");c.width=c.naturalWidth=i.naturalWidth;c.height=c.naturalHeight=i.naturalHeight;c.getContext("2d").drawImage(i,0,0);i.bitmap=c}
  return i.bitmap};
const color=c=>c.replace(/color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.e-]+))?\)/g,(_,r,g,b,a)=>`rgba(${r*255|0},${g*255|0},${b*255|0},${a??1})`);
const clear=c=>c==="transparent"||/^rgba\(.*, 0\)$/.test(c);
const split=s=>s.split(/,(?![^(]*\))/).map(x=>x.trim());
function path(x,y,w,h,r){
  const [a,b,c,d]=r.map(v=>Math.max(0,Math.min(v,w/2,h/2)));
  ctx.beginPath();ctx.moveTo(x+a,y);ctx.arcTo(x+w,y,x+w,y+h,b);ctx.arcTo(x+w,y+h,x,y+h,c);ctx.arcTo(x,y+h,x,y,d);ctx.arcTo(x,y,x+w,y,a);ctx.closePath();
}
const radii=(cs,w,h)=>["TopLeft","TopRight","BottomRight","BottomLeft"].map(k=>{const v=cs["border"+k+"Radius"];return parseFloat(v)*(v.includes("%")?Math.min(w,h)/100:1)||0});
function gradient(str,x,y,w,h){
  const parts=split(str.slice(str.indexOf("(")+1,str.lastIndexOf(")")));
  let deg=180;if(/deg$/.test(parts[0]))deg=parseFloat(parts.shift());
  const a=deg*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a),len=(Math.abs(w*dx)+Math.abs(h*dy))/2,mx=x+w/2,my=y+h/2;
  const g=ctx.createLinearGradient(mx-dx*len,my-dy*len,mx+dx*len,my+dy*len);
  parts.forEach((p,i)=>{const m=p.match(/^(.*?)(?:\s+([\d.]+)%)?$/);g.addColorStop(m[2]!=null?m[2]/100:i/Math.max(1,parts.length-1),color(m[1]))});
  return g;
}
function fit(src,sw,sh,x,y,w,h,mode){
  if(!sw||!sh)return;
  if(mode==="cover"){const k=Math.max(w/sw,h/sh),cw=w/k,ch=h/k;ctx.drawImage(src,(sw-cw)/2,(sh-ch)/2,cw,ch,x,y,w,h)}
  else if(mode==="contain"){const k=Math.min(w/sw,h/sh);ctx.drawImage(src,x+(w-sw*k)/2,y+(h-sh*k)/2,sw*k,sh*k)}
  else ctx.drawImage(src,x,y,w,h);
}
const small=document.createElement("canvas");
function frost(x,y,w,h,r,amount){
  const t=ctx.getTransform(),k=Math.max(4,amount/2);
  const sx=Math.max(0,x*t.a),sy=Math.max(0,y*t.d),sw=Math.min(cv.width-sx,w*t.a),sh=Math.min(cv.height-sy,h*t.d);
  if(sw<2||sh<2)return;
  small.width=Math.max(1,sw/t.a/k);small.height=Math.max(1,sh/t.d/k);
  const c=small.getContext("2d");c.imageSmoothingQuality="high";c.drawImage(cv,sx,sy,sw,sh,0,0,small.width,small.height);
  ctx.save();path(x,y,w,h,r);ctx.clip();ctx.drawImage(small,sx/t.a,sy/t.d,sw/t.a,sh/t.d);ctx.restore();
}
function box(cs,x,y,w,h){
  const r=radii(cs,w,h),bg=color(cs.backgroundColor),img=cs.backgroundImage;
  const blur=/blur\(([\d.]+)px\)/.exec(cs.backdropFilter||cs.webkitBackdropFilter||"");
  if(blur&&+blur[1]>0&&h>origin.height/2)frost(x,y,w,h,r,+blur[1]);
  path(x,y,w,h,r);
  if(!clear(bg)){
    const sh=split(cs.boxShadow).find(v=>v!=="none"&&!v.includes("inset"));
    ctx.save();
    if(sh){const m=color(sh).match(/^(.*\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/);if(m){ctx.shadowColor=m[1];ctx.shadowOffsetX=m[2]*K;ctx.shadowOffsetY=m[3]*K;ctx.shadowBlur=m[4]*K}}
    ctx.fillStyle=blur&&h<=origin.height/2?bg.replace(/^(rgba\(.*,)\s*[\d.]+\)$/,"$1 1)"):bg;ctx.fill();ctx.restore();
  }
  if(img.startsWith("linear-gradient")){ctx.fillStyle=gradient(img,x,y,w,h);ctx.fill()}
  else if(img.startsWith("url(")){const i=image(img.slice(5,-2).replace(/\\"/g,'"'));if(i){ctx.save();ctx.clip();fit(i,i.naturalWidth,i.naturalHeight,x,y,w,h,"cover");ctx.restore()}}
  const bt=parseFloat(cs.borderTopWidth),bl=parseFloat(cs.borderLeftWidth);
  if(bt&&bl&&!clear(color(cs.borderTopColor))){ctx.strokeStyle=color(cs.borderTopColor);ctx.lineWidth=bt;path(x+bt/2,y+bt/2,w-bt,h-bt,r);ctx.stroke()}
  else{if(bt){ctx.fillStyle=color(cs.borderTopColor);ctx.fillRect(x,y,w,bt)}if(bl){ctx.fillStyle=color(cs.borderLeftColor);ctx.fillRect(x,y,bl,h)}}
}
const icons=new WeakMap();
function svg(node,cs,x,y,w,h){
  const p=parseFloat(cs.paddingLeft)||0;
  x+=p;y+=p;w-=2*p;h-=2*p;
  const style=`color:${color(cs.color)};fill:${color(cs.fill)};stroke:${color(cs.stroke)};stroke-width:${cs.strokeWidth};stroke-linejoin:${cs.strokeLinejoin}`;
  const key=style+"|"+Math.round(w)+"|"+Math.round(h)+"|"+node.innerHTML;
  let c=icons.get(node);
  if(!c||c.key!==key){
    const n=node.cloneNode(true);
    n.removeAttribute("class");n.removeAttribute("id");
    n.setAttribute("xmlns","http://www.w3.org/2000/svg");n.setAttribute("width",w*K);n.setAttribute("height",h*K);
    n.setAttribute("style",style);
    c={key,src:"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(n))};
    icons.set(node,c);
  }
  const i=image(c.src);
  if(i)ctx.drawImage(i,x,y,w,h);
}
function write(str,cs,r,scale){
  ctx.font=`${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize)*scale}px ${cs.fontFamily}`;
  ctx.fillStyle=color(cs.color);ctx.textBaseline="middle";
  ctx.fillText(str,r.left-origin.left,r.top-origin.top+r.height/2,r.width+.5);
}
const range=document.createRange(),seg=new Intl.Segmenter();
const layouts=new WeakMap();
function measure(node){
  const out=[];
  for(const m of node.data.matchAll(/\S+/g)){
    range.setStart(node,m.index);range.setEnd(node,m.index+m[0].length);
    const rs=range.getClientRects();
    if(rs.length===1){out.push([m[0],rs[0]]);continue}
    for(const g of seg.segment(m[0])){
      range.setStart(node,m.index+g.index);range.setEnd(node,m.index+g.index+g.segment.length);
      const r=range.getClientRects()[0];if(r)out.push([g.segment,r]);
    }
  }
  return out;
}
function text(node,cs,scale,p){
  if(!node.data.trim())return;
  const key=node.data+"|"+p.width.toFixed(1)+"|"+p.height.toFixed(1)+"|"+cs.fontSize;
  let c=layouts.get(node);
  if(!c||c.key!==key){
    c={key,words:measure(node).map(([s,r])=>[s,{left:r.left-p.left,top:r.top-p.top,width:r.width,height:r.height}])};
    layouts.set(node,c);
  }
  for(const [s,r] of c.words)write(s,cs,{left:p.left+r.left,top:p.top+r.top,width:r.width,height:r.height},scale);
}
function paint(e){
  const cs=getComputedStyle(e);
  if(cs.display==="none"||+cs.opacity===0)return;
  const b=e.getBoundingClientRect(),x=b.left-origin.left,y=b.top-origin.top,w=b.width,h=b.height;
  if(e.classList.contains("msg")&&(y>origin.height+100||y+h<-100))return;
  const seen=cs.visibility!=="hidden",tag=e.tagName.toLowerCase();
  const scale=e.offsetWidth?w/e.offsetWidth:1;
  ctx.save();ctx.globalAlpha*=+cs.opacity;
  const quoted=e.classList.contains("hasq");
  if(seen&&w&&h&&!quoted)box(cs,x,y,w,h);
  if(seen&&w&&h){
    if(tag==="svg")svg(e,cs,x,y,w,h);
    else if(tag==="img"||tag==="video"){ctx.save();path(x,y,w,h,radii(cs,w,h));ctx.clip();
      const p=parseFloat(cs.paddingLeft)||0;
      if(tag==="video"){if(e.readyState>1)fit(e,e.videoWidth,e.videoHeight,x,y,w,h,cs.objectFit)}
      else if(e.complete&&e.naturalWidth)fit(e,e.naturalWidth,e.naturalHeight,x+p,y+p,w-2*p,h-2*p,cs.objectFit);
      ctx.restore()}
    else if(tag==="input"&&e.type!=="file"){
      const v=e.value||e.placeholder,pl=parseFloat(cs.paddingLeft)||0;
      ctx.save();path(x,y,w,h,[0,0,0,0]);ctx.clip();
      ctx.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;ctx.fillStyle=e.value?color(cs.color):"#8a8a8e";ctx.textBaseline="middle";
      const extra=Math.max(0,ctx.measureText(v).width-(w-pl-4));
      ctx.fillText(v,x+pl-extra,y+h/2);ctx.restore();
    }
  }
  if(tag!=="svg"&&tag!=="input"){
    if(cs.overflowX!=="visible"||cs.overflowY!=="visible"){path(x,y,w,h,radii(cs,w,h));ctx.clip()}
    const z=n=>{if(n.nodeType!==1)return 0;const c=getComputedStyle(n);return c.position==="static"?0:(parseInt(c.zIndex)||0)+.5};
    const kids=[...e.childNodes].map(n=>[z(n),n]).sort((a,b)=>a[0]-b[0]);
    for(const [,n] of kids){
      if(n.nodeType===1)paint(n);
      else if(n.nodeType===3&&seen)text(n,cs,scale,b);
      if(quoted&&n.classList?.contains("qw")&&seen)box(cs,x,y,w,h);
    }
  }
  ctx.restore();
}
function frame(now){
  raf=requestAnimationFrame(frame);
  if(now-last<Math.max(15,cost*2))return;last=now;
  origin=phone.getBoundingClientRect();
  ctx.setTransform(K,0,0,K,0,0);ctx.imageSmoothingQuality="high";ctx.globalAlpha=1;
  ctx.fillStyle=getComputedStyle(phone).backgroundColor;ctx.fillRect(0,0,cv.width,cv.height);
  const t0=performance.now();
  try{paint(phone)}catch(e){console.error(e)}
  cost=performance.now()-t0;
  if(cache.size>300)cache.clear();
}
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
function download(file){
  if(window.Android){saveAndroid(file);return}
  const a=el("a"),url=URL.createObjectURL(file);a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
async function saveAndroid(file){
  if(!Android.begin(file.name,file.type||"video/mp4")){alert("Couldn't save the video.");return}
  for(let i=0;i<file.size;i+=393216){
    const url=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(file.slice(i,i+393216))});
    Android.chunk(url.slice(url.indexOf(",")+1));
  }
  Android.end();
}
async function result(blob,ext){
  const file=new File([blob],`chat-recording-${Date.now()}.${ext}`,{type:blob.type});
  if(!(ios&&navigator.canShare?.({files:[file]}))){download(file);return}
  try{await navigator.share({files:[file]})}
  catch(e){
    const c=open("Recording not saved yet");c.appendChild(el("span","rec"));
    row(c,["Discard",close,"del"],["Save video",()=>navigator.share({files:[file]}).then(close).catch(()=>{}),"main"]);
  }
}
return{
  start(){
    cv=document.createElement("canvas");
    if(!window.MediaRecorder||!cv.captureStream){alert("This browser can't record video.");return false}
    const r=phone.getBoundingClientRect();
    K=Math.min(2,Math.max(1,1080/r.width));
    cv.width=Math.round(r.width*K/2)*2;cv.height=Math.round(r.height*K/2)*2;ctx=cv.getContext("2d");
    last=0;cost=0;frame(performance.now());
    const song=window.songTrack?.();
    let type=(window.Android?["video/webm;codecs=vp8","video/webm;codecs=vp9","video/webm","video/mp4"]:["video/mp4;codecs=avc1.640033","video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"]).find(t=>MediaRecorder.isTypeSupported(t));
    const stream=cv.captureStream(60),chunks=[];
    if(song){stream.addTrack(song);if(type?.startsWith("video/webm;codecs="))type+=",opus";else if(type?.startsWith("video/mp4"))type="video/mp4"}
    rec=new MediaRecorder(stream,{...(type&&{mimeType:type}),videoBitsPerSecond:10e6});
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());const t=rec.mimeType||type||"video/webm";rec=null;
      result(new Blob(chunks,{type:t.split(";")[0]}),t.includes("mp4")?"mp4":"webm")};
    rec.start(1000);return true;
  },
  stop(){cancelAnimationFrame(raf);if(rec&&rec.state!=="inactive")rec.stop()}
};
})();

;

(()=>{
const note=$("note"),t1=$("t1"),t2=$("t2");
const PH="Share a note";
if(s.note==="Share a thought...")s.note="";
const hint=()=>{const empty=!(s.note||"").trim();note.classList.toggle("ph",empty);note.textContent=empty?PH:s.note};
hint();
note.onfocus=()=>{if(note.classList.contains("ph")){note.textContent="";note.classList.remove("ph");tails()}};
note.onblur=()=>{if(!note.textContent.trim()){s.note="";save();hint();tails()}};
const tails=()=>{const w=note.offsetWidth,x=note.offsetLeft-w/2+Math.max(7,Math.min(43,w*.25)),y=note.offsetTop+note.offsetHeight,f=$("t1f");
for(const [e,dx,dy] of [[t1,0,-8],[f,0,-8],[t2,10,10]]){e.style.setProperty("left",x+dx+"px","important");e.style.top=y+dy+"px"}};
note.oninput=()=>{s.note=note.textContent;save();tails()};
new ResizeObserver(tails).observe(note);
const paint=()=>{[["cover",s.cover],["pfp",s.pfp]].forEach(([id,src])=>{if(src)$(id).style.backgroundImage=`url("${src}")`});$("pfp").classList.toggle("has",!!s.pfp)};
const input=el("input");input.type="file";input.accept="image/*";input.hidden=true;$("phone").appendChild(input);
let key;
input.onchange=()=>{const file=input.files[0];if(!file)return;input.value="";
  const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{const enc=(max,q)=>{const k=Math.min(1,max/Math.max(img.width,img.height)),cv=el("canvas");cv.width=Math.round(img.width*k);cv.height=Math.round(img.height*k);
      const g=cv.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(img,0,0,cv.width,cv.height);return cv.toDataURL("image/jpeg",q)};
    if(key!=="cover"){s[key]=enc(900,.82);save()}
    else{const old=s.cover;delete s.coverPos;let ok=false;
      for(const [max,q] of [[2560,.95],[2048,.92],[1600,.9],[1200,.85],[900,.82]]){s.cover=enc(max,q);try{localStorage.setItem("glassmsgr",JSON.stringify(s));ok=true;break}catch(e){}}
      if(!ok){s.cover=old;alert("Puno na ang storage, hindi ma-save ang cover.")}}
    URL.revokeObjectURL(url);paint()};
  img.src=url};
[["cover","cover"],["covercam","cover"],["pfp","pfp"],["pfpcam","pfp"]].forEach(([id,k])=>$(id).onclick=()=>{key=k;input.click()});
paint();
})();

;

(()=>{
let img,src;
const lbl={getBoundingClientRect:()=>{const r=$("status").getBoundingClientRect();return{left:r.left+10,top:r.bottom-13,width:90,height:13}},style:{set color(v){$("status").style.setProperty("--mc",v)}}};
function tone(){
  let blank=!s.cover;
  $("phone").classList.toggle("blankcover",blank);
  let white=false;if(s.cover&&img&&img.naturalWidth){const t=el("canvas");t.width=t.height=16;const g=t.getContext("2d",{willReadFrequently:true});g.fillStyle="#fff";g.fillRect(0,0,16,16);g.drawImage(img,0,0,img.width,img.height*.35,0,0,16,16);const d=g.getImageData(0,0,16,16).data;let w=0;for(let i=0;i<d.length;i+=4)if(Math.min(d[i],d[i+1],d[i+2])>232)w++;white=w>215}
  $("phone").classList.toggle("whitecover",white);
  if(!img||!img.naturalWidth){const top=$("panel").getBoundingClientRect().top;const m=(getComputedStyle($("cover")).backgroundColor.match(/[\d.]+/g)||[]).map(Number),bright=m.length>2&&m[3]!==0&&.2126*m[0]+.7152*m[1]+.0722*m[2]>150;[$("when"),document.querySelector(".sys"),...document.querySelectorAll(".xico"),lbl].forEach(n=>{const r=n.getBoundingClientRect();n.style.color=(top<r.top+r.height/2?!s.dark:bright&&!s.dark)?"#000":"#fff"});return}
  const c=$("cover"),W=c.clientWidth,H=c.clientHeight,k=Math.max(W/img.width,H/img.height),ox=(W-img.width*k)*(s.coverPos?.x??.5),oy=(H-img.height*k)*(s.coverPos?.y??.5);
  const cv=el("canvas");cv.width=cv.height=16;const x=cv.getContext("2d",{willReadFrequently:true});
  [$("when"),document.querySelector(".sys"),$("covercam"),...document.querySelectorAll(".xico"),lbl].forEach(n=>{
    const r=n.getBoundingClientRect(),b=c.getBoundingClientRect();
    x.drawImage(img,(r.left-b.left-ox)/k,(r.top-b.top-oy)/k,r.width/k,r.height/k,0,0,16,16);
    const d=x.getImageData(0,0,16,16).data;let sum=0;
    for(let i=0;i<d.length;i+=4)sum+=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
    const light=$("panel").getBoundingClientRect().top<r.top+r.height/2?!s.dark:sum/256>150&&!(s.dark&&blank);
    n.style.color=light?"#000":"#fff";
    n.style.filter=`drop-shadow(0 0 2px ${light?"rgba(255,255,255,.6)":"rgba(0,0,0,.6)"})`;
  });
}
function check(){
  if(!s.cover||s.cover===src){tone();return}
  src=s.cover;img=new Image();img.onload=tone;img.src=src;
}
new MutationObserver(check).observe($("cover"),{attributes:true,attributeFilter:["style"]});
addEventListener("resize",check);
addEventListener("load",check);
addEventListener("scroll",()=>requestAnimationFrame(tone),{capture:true,passive:true});
check();
})();

;

(()=>{
const n=$("pname");n.textContent=s.pname??"Your Name";
n.oninput=()=>{s.pname=n.textContent.trim()?n.textContent:"";if(!s.pname)n.textContent="";save()};
n.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();n.blur()}};
})();

;

(()=>{
const n=$("friends");n.textContent=s.friends??"40 friends";
n.oninput=()=>{s.friends=n.textContent;save()};
n.onblur=()=>{if(!n.textContent.trim()){n.textContent=s.friends="40 friends";save()}};
n.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();n.blur()}};
})();

;

(()=>{
const UNK="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="#fff"><circle cx="20" cy="15" r="8"/><path d="M4 40c0-10 7-15 16-15s16 5 16 15z"/></svg>');
const phone=$("phone"),sc=el("div"),page=el("div"),more=el("div");sc.id="scroll";page.id="page";more.id="more";
["cover","panel","covercam","pfpwrap","pname","friends"].forEach(id=>page.appendChild($(id)));
const sv=d=>`<svg viewBox="0 0 24 24">${d}</svg>`;
const I={story:'<path d="M12 2.500A9.500 9.500 0 0 1 21.500 12M20.200 16.800A9.500 9.500 0 0 1 7 20.100"/><path d="M4 17A9.500 9.500 0 0 1 9 3" stroke-dasharray="2.500 3.800"/><path d="M12 7.500v9M7.500 12h9"/>',edit:'<path fill-rule="evenodd" style="fill:currentColor;stroke:currentColor;stroke-width:2.4;stroke-linejoin:round" d="M4.500 19.500v-4L15.750 4.250a2.830 2.830 0 0 1 4 4L8.500 19.500zM14.850 6.700a2.900 2.900 0 1 0 5.800 0a2.900 2.900 0 1 0-5.800 0z"/>',menu:'<path d="M3 4h18M3 12h18M3 20h18"/>',pen:'<path d="M3.500 20.500v-4.200L16 3.800a2.200 2.200 0 0 1 3.100 0l1.100 1.100a2.200 2.200 0 0 1 0 3.100L7.700 20.500zM14.200 5.600l4.200 4.200"/>',search:'<circle cx="10.500" cy="10.500" r="8.500"/><path d="m16.700 16.700 4.800 4.800"/>',dots:'<circle cx="12" cy="12" r="10.500"/><path style="stroke-width:2.700" d="M7 12h.01M12 12h.01M17 12h.01"/>',
plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',down:'<path d="m6 9 6 6 6-6"/>',tree:'<circle cx="12" cy="10" r="8.800"/><path d="M12 6v17M12 10.500l3.600-2M12 13.800l-3.300-2"/>',
home:'<g class="hoff"><path d="M2.500 10.500Q2.500 9.200 3.500 8.400L10.500 3Q12 1.900 13.500 3L20.500 8.400Q21.500 9.200 21.500 10.500V18.500Q21.500 21.500 18.500 21.500H5.500Q2.500 21.500 2.500 18.500Z"/><path d="M9 21.500V15Q9 13 11 13H13Q15 13 15 15V21.500"/></g><g class="hon"><path style="fill:currentColor" d="M2.500 10.500Q2.500 9.200 3.500 8.400L10.500 3Q12 1.900 13.500 3L20.500 8.400Q21.500 9.200 21.500 10.500V18.500Q21.500 21.500 18.500 21.500H5.500Q2.500 21.500 2.500 18.500Z"/><path class="don" style="fill:#e4e6eb;stroke:none" d="M9.100 20.600V14.400Q9.100 13 10.500 13H13.500Q14.900 13 14.900 14.400V20.600Z"/></g>',reel:'<rect class="f" x="2.500" y="2.500" width="19" height="19" rx="5.500"/><path class="w" d="M2.500 8.500h19M8 2.700l2 5.800M15 2.700l2 5.800"/><path class="p" d="M10 12.500v5l4.800-2.500z"/>',ppl:'<circle class="f" cx="7.500" cy="9.200" r="3"/><path class="f" d="M1.500 19c0-2.800 1.800-3.800 3.500-3.800h5c1.700 0 3.500 1 3.500 3.800q0 2-2 2h-8q-2 0-2-2z"/><circle class="f" cx="17" cy="5.500" r="3.100"/><path class="hoff" d="M16 12h2c2.800 0 4.500 1.700 4.500 4q0 2-2.200 2H18"/><path class="hon" style="fill:currentColor" d="M17 12.500q.5-.5 1.500-.5c2.500 0 4 1.700 4 4q0 2-2 2h-2.200q-.8 0-.8-1c0-2-.3-3.300-.5-4.500z"/>',bell:'<path class="f" d="M2.500 18Q4.500 15 4.500 11V9.500C4.500 5 7.500 2 12 2s7.500 3 7.500 7.500V11q0 4 2 7z"/><path d="M9 18.500c0 4.500 6 4.500 6 0"/>',me:'<circle cx="12" cy="12" r="10.200"/><circle class="f" cx="12" cy="9" r="3.400"/><path class="f" d="M5 19.400C6.500 13.700 17.500 13.700 19 19.400A10.200 10.200 0 0 1 5 19.400z"/>'};
const ed=(k,def,tag="span",cls="")=>`<${tag} class="${cls}" data-k="${k}" data-d="${def}" contenteditable="plaintext-only" spellcheck="false"></${tag}>`;
const av=k=>`<button class="xav" data-p="${k}" aria-label="Change photo"></button>`;
more.innerHTML=ed("bio","bio","div").replace("<div ",'<div id="bio" ')+
`<div class="xline" id="common"><span class="xline">${av("c1")}${av("c2")}</span>${ed("common","Friends with things in common")}</div>
<div class="xbtns"><button class="dark">${sv(I.story)}Add to story</button><button id="editp">${sv(I.edit)}Edit profile</button></div>
<div class="xtabs"><button class="on">All</button><button>Photos</button><button>Reels</button><button>Memories</button></div>
<div class="xhead"><span>At a glance</span><span>See all</span></div>
<div class="xline xfam">${sv(I.tree)}${ed("fam","8 family members")}</div>
<div class="xline xfl"><span class="xline">${av("f1")}${av("f2")}</span>${ed("famnames","Alex, Sam and 6 others")}</div>
<div class="xhead"><span>Friends</span><span>See all</span></div>
<div class="xgrid">${[["Alex","5 mutual"],["Sam","1 mutual"],["Jamie","3 new"],["Kim","2 new"]].map((f,i)=>`<div>${av("g"+i)}${ed("gn"+i,f[0],"b")}${ed("gs"+i,f[1],"small")}</div>`).join("")}</div>
<div class="xhead"><span>Highlights</span></div>
<div class="xhls">${["Trips"].map((t,i)=>`<div><button class="xhl" data-p="h${i}" aria-label="Add highlight photo"></button>${ed("hl"+i,t,"b")}</div>`).join("")}<div><button class="xhl" data-p="h1" aria-label="Add highlight">${sv('<path d="M12 5v14M5 12h14"/>')}</button></div></div>`;
page.appendChild(more);
const add=(id,cls,html,style,label)=>{const b=el("button",cls);b.id=id;b.innerHTML=html;b.style.cssText=style;b.setAttribute("aria-label",label);page.appendChild(b);return b};
add("drop","",sv(I.down),"","More");
const icons=[add("xm","xico",sv(I.menu),"left:10px","Menu"),add("xp","xico",sv(I.pen),"right:90px","Edit"),add("xs","xico",sv(I.search),"right:50px","Search"),add("xd","xico",sv(I.dots),"right:10px","Options")];
sc.appendChild(page);phone.insertBefore(sc,phone.firstChild);
const nav=el("div");nav.id="xnav";nav.innerHTML=["home","reel","ppl","bell","me"].map(k=>`<button class="${k==="me"?"on":""}" aria-label="${k}">${sv(I[k])}</button>`).join("");const fade=el("div");fade.id="xfade";phone.appendChild(fade);phone.appendChild(nav);
nav.onclick=e=>{const b=e.target.closest("button");if(b)[...nav.children].forEach(x=>x.classList.toggle("on",x===b))};
more.querySelector(".xtabs").onclick=e=>{const b=e.target.closest("button");if(b)[...b.parentElement.children].forEach(x=>x.classList.toggle("on",x===b))};
s.txt??={};s.pics??={};
more.querySelectorAll("[data-k]").forEach(n=>{const k=n.dataset.k;n.textContent=s.txt[k]??n.dataset.d;
  n.oninput=()=>{s.txt[k]=n.textContent;save()};
  n.onblur=()=>{if(!n.textContent.trim()){delete s.txt[k];n.textContent=n.dataset.d;save()}};
  n.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();n.blur()}}});
more.querySelectorAll(".xgrid b[data-k]").forEach(n=>{const fit=()=>{if(document.activeElement===n||!n.clientWidth)return;const full=s.txt[n.dataset.k]??n.dataset.d;n.textContent=full;
  const c=[...full];while(n.scrollHeight>n.clientHeight+1&&c.length>1){c.pop();n.textContent=c.join("").trimEnd()+"..."}};
  n.addEventListener("focus",()=>{n.textContent=s.txt[n.dataset.k]??n.dataset.d});
  n.addEventListener("blur",()=>{n.scrollLeft=0;fit()});
  new ResizeObserver(fit).observe(n);document.fonts.ready.then(fit)});
$("editp").onclick=()=>$("pname").focus();
const input=el("input");input.type="file";input.accept="image/*";input.hidden=true;phone.appendChild(input);
let key;
more.querySelectorAll("[data-p]").forEach(b=>{const k=b.dataset.p;b.style.backgroundImage=`url("${s.pics[k]||UNK}")`;b.onclick=()=>{key=k;input.click()}});
more.querySelectorAll(".xhl").forEach(b=>{if(!s.pics[b.dataset.p])b.style.backgroundImage=""});
{const t=more.querySelector('#common>[data-k="common"]'),box=more.querySelector('#common>span.xline');
t.contentEditable="false";
let list;try{list=JSON.parse(localStorage.getItem("common-circles"))}catch(e){}
if(!Array.isArray(list))list=["c1"];
const keep=()=>{try{localStorage.setItem("common-circles",JSON.stringify(list))}catch(e){}};
const draw=()=>{box.textContent="";list.forEach(k=>{const b=document.createElement("button");b.className="xav";b.setAttribute("aria-label","Change photo");b.style.backgroundImage=`url("${s.pics[k]||UNK}")`;b.dataset.p=k;
let h,held=false,x,y;const stop=()=>clearTimeout(h);
b.onpointerdown=e=>{held=false;x=e.clientX;y=e.clientY;h=setTimeout(()=>{held=true;list=list.filter(v=>v!==k);keep();draw()},500)};
b.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()};
b.onpointerup=b.onpointercancel=b.onpointerleave=stop;
b.oncontextmenu=e=>e.preventDefault();
b.onclick=()=>{if(!held){key=k;input.click()}};
box.appendChild(b)})};
let last=0;t.addEventListener("click",()=>{const n=Date.now();if(n-last<350){last=0;if(list.length<8){let i=1;while(list.includes("c"+i))i++;list.push("c"+i);keep();draw()}}else last=n});
draw()}

input.onchange=()=>{const file=input.files[0];if(!file)return;input.value="";const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{const cv=el("canvas");cv.width=cv.height=160;const m=Math.min(img.width,img.height);
    cv.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,160,160);s.pics[key]=cv.toDataURL("image/jpeg",.8);URL.revokeObjectURL(url);save();
    more.querySelector(`[data-p="${key}"]`).style.backgroundImage=`url("${s.pics[key]}")`};
  img.src=url};
sc.addEventListener("scroll",()=>{icons.forEach(n=>{n.style.opacity=Math.max(0,1-sc.scrollTop/20);n.style.pointerEvents=sc.scrollTop>10?"none":""});dispatchEvent(new Event("resize"))},{passive:true});
dispatchEvent(new Event("resize"));
})();

;

addEventListener("load",()=>{let off={};try{off=JSON.parse(localStorage.getItem("noring"))||{}}catch(e){}
document.querySelectorAll("#more .xgrid .xav").forEach(b=>{let t,held=false,x,y;const k=b.dataset.p,stop=()=>clearTimeout(t);
b.classList.toggle("noring",off[k]===true);b.classList.toggle("gring",off[k]==="g");
b.addEventListener("pointerdown",e=>{held=false;x=e.clientX;y=e.clientY;t=setTimeout(()=>{held=true;off[k]=ringNext(b);try{localStorage.setItem("noring",JSON.stringify(off))}catch(e){}},500)});
b.addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()});
["pointerup","pointercancel","pointerleave"].forEach(n=>b.addEventListener(n,stop));
b.addEventListener("contextmenu",e=>e.preventDefault());
b.addEventListener("click",e=>{if(held){e.preventDefault();e.stopImmediatePropagation();held=false}},true)})});

;

addEventListener("load",()=>{const b=document.querySelector('#xnav button[aria-label="me"]'),f=document.getElementById("pfp");if(!b||!f)return;
const d=document.createElement("span");d.className="navpfp";b.appendChild(d);
const sync=()=>{d.style.backgroundImage=getComputedStyle(f).backgroundImage};sync();
new MutationObserver(sync).observe(f,{attributes:true,attributeFilter:["style","class"]})});

;

addEventListener("load",()=>{const b=document.getElementById("pfp");let t,held=false,x,y;const stop=()=>clearTimeout(t);
try{b.classList.toggle("noring",localStorage.getItem("pfp-noring")==="1");b.classList.toggle("gring",localStorage.getItem("pfp-noring")==="g")}catch(e){}
b.addEventListener("pointerdown",e=>{stop();held=false;x=e.clientX;y=e.clientY;t=setTimeout(()=>{held=true;const st=ringNext(b);try{localStorage.setItem("pfp-noring",st===true?"1":st||"0")}catch(e){}},500)});
b.addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()});
["pointerup","pointercancel","pointerleave"].forEach(n=>b.addEventListener(n,stop));
b.addEventListener("contextmenu",e=>e.preventDefault());
b.addEventListener("click",e=>{if(held){e.preventDefault();e.stopImmediatePropagation();held=false}},true)});

;

addEventListener("load",()=>{const phone=document.getElementById("phone"),box=document.querySelector("#more .xhls");if(!phone||!box)return;
const pick=document.createElement("input");pick.type="file";pick.accept="image/*";pick.hidden=true;document.body.appendChild(pick);let card;
box.addEventListener("click",e=>{const b=e.target.closest(".xhl");if(!b)return;e.stopPropagation();card=b;pick.value="";pick.click()},true);
pick.onchange=()=>{const file=pick.files[0];if(!file)return;const url=URL.createObjectURL(file),img=new Image();img.onload=()=>adjust(img,url,card);img.onerror=()=>URL.revokeObjectURL(url);img.src=url};
function adjust(img,url,b){
const ratio=b.clientWidth/b.clientHeight,d=document.createElement("div");d.id="hladj";
d.innerHTML='<div class="fr"></div><input type="range" min="1" max="4" step="0.01" value="1" aria-label="Zoom"><div class="row"><button>Cancel</button><button class="ok">Done</button></div>';
const fr=d.querySelector(".fr"),zoom=d.querySelector("input"),[no,ok]=d.querySelectorAll("button");fr.appendChild(img);phone.appendChild(d);
const W=Math.round(Math.min(d.clientWidth-32,(d.clientHeight-180)*ratio)),H=Math.round(W/ratio);fr.style.width=W+"px";fr.style.height=H+"px";fr.style.flex="none";
const iw=img.naturalWidth,ih=img.naturalHeight,base=Math.max(W/iw,H/ih),FIT=Math.min(W/iw,H/ih)/base,MIN=Math.min(.3,FIT),MAX=6;
let z=FIT,cx=W/2,cy=H/2,a=0;
const draw=()=>{cx=Math.min(W,Math.max(0,cx));cy=Math.min(H,Math.max(0,cy));img.style.transform=`translate(${cx}px,${cy}px) rotate(${a}rad) scale(${base*z}) translate(${-iw/2}px,${-ih/2}px)`;zoom.value=z};
const move=(from,to,r,t)=>{const n=Math.min(MAX,Math.max(MIN,z*r));r=n/z;z=n;a+=t;
const vx=(cx-from.x)*r,vy=(cy-from.y)*r,c=Math.cos(t),q=Math.sin(t);cx=to.x+vx*c-vy*q;cy=to.y+vx*q+vy*c;draw()};
const mid={x:W/2,y:H/2};
zoom.min=MIN;zoom.max=MAX;zoom.oninput=()=>move(mid,mid,+zoom.value/z,0);
const pts=new Map();
const at=e=>{const r=fr.getBoundingClientRect(),k=r.width/W||1;return{x:(e.clientX-r.left)/k,y:(e.clientY-r.top)/k}};
const pair=()=>{const [p,q]=[...pts.values()];return{m:{x:(p.x+q.x)/2,y:(p.y+q.y)/2},d:Math.hypot(q.x-p.x,q.y-p.y),t:Math.atan2(q.y-p.y,q.x-p.x)}};
d.onpointerdown=e=>{if(e.target.closest("button,input"))return;d.setPointerCapture(e.pointerId);pts.set(e.pointerId,at(e))};
d.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;const before=pts.size>1?pair():null,p=at(e);pts.set(e.pointerId,p);
if(!before){move(o,p,1,0);return}const now=pair();if(before.d)move(before.m,now.m,now.d/before.d,0)};
d.onpointerup=d.onpointercancel=e=>{pts.delete(e.pointerId);const s90=Math.round(a/(Math.PI/2))*Math.PI/2;if(!pts.size&&Math.abs(a-s90)<.07){a=s90;draw()}};
fr.onwheel=e=>{e.preventDefault();const p=at(e);move(p,p,Math.exp(-e.deltaY*.0015),0)};
const reset=document.createElement("button");reset.textContent="Reset";ok.before(reset);
reset.onclick=()=>{z=FIT;a=0;cx=W/2;cy=H/2;draw()};
const close=()=>{d.remove();URL.revokeObjectURL(url)};
no.onclick=close;
ok.onclick=()=>{const c=document.createElement("canvas"),q=660/W;c.width=W*q;c.height=H*q;const g=c.getContext("2d");
g.fillStyle="#222";g.fillRect(0,0,c.width,c.height);g.scale(q,q);g.translate(cx,cy);g.rotate(a);g.scale(base*z,base*z);g.drawImage(img,-iw/2,-ih/2);
const data=c.toDataURL("image/jpeg",.85);s.pics[b.dataset.p]=data;save();b.style.backgroundImage=`url("${data}")`;close()};
draw()}
});

;

addEventListener("load",()=>{const phone=document.getElementById("phone"),w=document.getElementById("when");if(!phone||!w)return;
const d=document.createElement("div");d.id="xtop";phone.appendChild(d);
const sync=()=>d.classList.toggle("light",getComputedStyle(w).color==="rgb(0, 0, 0)");sync();
new MutationObserver(sync).observe(w,{attributes:true,attributeFilter:["style"]})});

;

addEventListener("load",()=>{const phone=document.getElementById("phone"),home=document.querySelector('#xnav button[aria-label="home"]');if(!phone||!home)return;
const KEYS=["glassmsgr","common-circles","noring","pfp-noring","common-off","bio-off"],make=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const read=()=>{try{const u=JSON.parse(localStorage.getItem("meow-users"));if(u&&u.list)return u}catch(e){}return{cur:"u1",list:{u1:{}}}};
const nameOf=json=>{try{return JSON.parse(json).pname||"Your Name"}catch(e){return"Your Name"}};
function go(id,fresh){const u=read(),old={};KEYS.forEach(k=>old[k]=localStorage.getItem(k));
const next=fresh||u.list[id].data||{};u.list[u.cur]={data:old};u.list[id]={};u.cur=id;
try{KEYS.forEach(k=>localStorage.removeItem(k));localStorage.setItem("meow-users",JSON.stringify(u));
KEYS.forEach(k=>{if(next[k]!=null)localStorage.setItem(k,next[k])});location.reload()}
catch(e){KEYS.forEach(k=>localStorage.removeItem(k));u.cur=Object.keys(u.list).find(i=>u.list[i].data===old);
alert("Puno na ang storage, hindi ma-save ang user.");try{localStorage.removeItem("meow-users");KEYS.forEach(k=>{if(old[k]!=null)localStorage.setItem(k,old[k])})}catch(x){}}}
const me=document.querySelector('#xnav button[aria-label="me"]');
const mark=()=>{const other=read().cur!=="u1";me.classList.toggle("on",!other);home.classList.toggle("on",other)};
me.addEventListener("click",()=>{if(read().cur!=="u1")go("u1")});
{const u=read();if(u.cur!=="u1"){let pic;try{pic=JSON.parse(u.list.u1.data.glassmsgr).pfp}catch(e){}
const st=make("style",`#phone #xnav .navpfp{background-image:${pic?`url("${pic}")`:"var(--unk)"}!important}`);document.head.appendChild(st);phone.classList.add("guest")}mark()}
home.addEventListener("click",()=>{const u=read(),d=make("div"),box=make("div");d.id="users";d.appendChild(box);
const close=()=>{d.remove();mark()};
const tile=(label,cls,pic)=>{const b=make("button","",cls),i=make("span");if(pic)i.style.backgroundImage=`url("${pic}")`;b.append(i,make("b",label));box.appendChild(b);return b};
Object.keys(u.list).filter(id=>id!=="u1").forEach(id=>{const cur=id===u.cur,json=cur?localStorage.getItem("glassmsgr"):u.list[id].data?.glassmsgr;let pic;try{pic=JSON.parse(json).pfp}catch(e){}
tile(nameOf(json),cur?"cur":"",pic).onclick=()=>cur?close():go(id)});
const plus=tile("","uadd"),input=make("input");plus.firstChild.textContent="+";plus.setAttribute("aria-label","Add new user");
input.placeholder="Name, then Enter";input.maxLength=30;input.enterKeyHint="done";box.appendChild(input);
const add=()=>{const name=input.value.trim();if(name)go("u"+Date.now(),{glassmsgr:JSON.stringify({name:"Alex",color:"#ccd0d9",photo:"",msgs:[],pname:name})})};
plus.onclick=()=>{if(input.value.trim())add();else{input.classList.add("on");input.focus()}};
input.onkeydown=e=>{if(e.key==="Enter")add()};d.onclick=e=>{if(e.target===d)close()};phone.appendChild(d)})});

;

addEventListener("load",()=>{const c=document.getElementById("common");if(!c)return;
const t=c.querySelector(':scope>[data-k="common"]');let h,held=false,last=0,x,y;const stop=()=>clearTimeout(h);
const set=off=>{c.classList.toggle("gone",off);try{localStorage.setItem("common-off",off?"1":"0")}catch(e){}};
try{c.classList.toggle("gone",localStorage.getItem("common-off")==="1")}catch(e){}
c.addEventListener("pointerdown",e=>{stop();held=false;x=e.clientX;y=e.clientY;if(e.target===t&&!c.classList.contains("gone"))h=setTimeout(()=>{held=true;set(true)},500)},true);
c.addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()});
["pointerup","pointercancel","pointerleave"].forEach(n=>c.addEventListener(n,stop));
c.addEventListener("contextmenu",e=>e.preventDefault());
c.addEventListener("click",e=>{if(held){held=false;e.stopImmediatePropagation();return}
},true);
const bio=document.getElementById("bio"),phone=document.getElementById("phone");let bt,bheld=false,bx,by,side="",lt=0;const bstop=()=>clearTimeout(bt);
const bset=off=>{bio.classList.toggle("gone",off);if(off){if(s.txt)delete s.txt.bio;bio.textContent="bio";save()}try{localStorage.setItem("bio-off",off?"1":"0")}catch(e){}};
try{bio.classList.toggle("gone",localStorage.getItem("bio-off")==="1")}catch(e){}
bio.addEventListener("pointerdown",e=>{bstop();bheld=false;bx=e.clientX;by=e.clientY;bt=setTimeout(()=>{bheld=true;bio.blur();bset(true)},500)});
bio.addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-bx,e.clientY-by)>10)bstop()});
["pointerup","pointercancel","pointerleave"].forEach(n=>bio.addEventListener(n,bstop));
bio.addEventListener("contextmenu",e=>e.preventDefault());
phone.addEventListener("click",e=>{if(e.target.closest('button,input,[contenteditable="true"],[contenteditable="plaintext-only"],#xnav,#users,#hladj'))return;
const r=phone.getBoundingClientRect(),now=e.clientX<r.left+r.width/2?"left":"right",n=Date.now();
if(now===side&&n-lt<350){lt=0;if(now==="left"){if(c.classList.contains("gone"))set(false)}else if(bio.classList.contains("gone"))bset(false)}else{lt=n;side=now}},true)});

;

addEventListener("load",()=>{const n=document.getElementById("note");if(!n)return;
const C={gray:"#8e8e93",grey:"#8e8e93",white:"#ffffff",black:"#1c1c1e",red:"#ff3b30",pink:"#ff2d92",orange:"#ff9500",yellow:"#ffd60a",green:"#28a745",blue:"#007aff",purple:"#8944ab",brown:"#8b5a2b"};
let raw="";
const paint=(bg,fg)=>["note","t1","t2","t1f"].forEach(id=>{const e=document.getElementById(id);if(!e)return;bg?e.style.setProperty("background",bg,"important"):e.style.removeProperty("background");if(id==="note")fg?e.style.setProperty("color",fg,"important"):e.style.removeProperty("color")});
const show=()=>{if(n.classList.contains("ph")){paint();return}
let p=n.textContent.trim().split(/\s+[-–—]\s+/),key="",memo="";
const isColor=v=>{const k=v.toLowerCase();return !!C[k]||CSS.supports("color",k)};
if(p.length>2&&p.length<5&&isColor(p[p.length-1]))key=p.pop().toLowerCase();
if(p.length===3)memo=p.shift();
if(p.length!==2){const v=n.textContent;if(v.trim()){raw=v;const x=document.createElement("span");x.className="nn four";x.textContent=v;n.textContent="";n.append(x)}paint();return}
raw=n.textContent;const t=document.createElement("span"),name=document.createElement("span"),eq=document.createElement("span"),a=document.createElement("span");
t.className="nt";name.textContent=p[0];eq.className="eq";eq.innerHTML="<i></i><i></i><i></i>";t.append(eq,name);a.className=memo?"nn two":"na";a.textContent=memo||p[1];
n.textContent="";n.append(t,a);const bg=C[key]||key||"#ffffff";let dark=false;if(key){const x=document.createElement("canvas").getContext("2d",{willReadFrequently:true});x.fillStyle="#fff";x.fillRect(0,0,1,1);x.fillStyle=bg;x.fillRect(0,0,1,1);const d=x.getImageData(0,0,1,1).data;dark=.299*d[0]+.587*d[1]+.114*d[2]<140}paint(bg,dark?"#ffffff":"#111111")};
n.addEventListener("focus",()=>{if(n.querySelector(".nt,.nn")){n.textContent=raw;getSelection().selectAllChildren(n);getSelection().collapseToEnd()}paint()});
n.addEventListener("blur",show);n.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();n.blur()}});
show()});

;

addEventListener("load",()=>{const phone=document.getElementById("phone"),row=document.querySelector("#more .xbtns");if(!row||!phone.classList.contains("guest"))return;
const icon=d=>`<svg viewBox="0 0 24 24">${d}</svg>`,[a,b]=row.querySelectorAll("button");
a.innerHTML=icon('<g style="fill:currentColor;stroke:none"><circle cx="9.500" cy="6.800" r="4.300"/><path d="M2 20.500c0-5 3.300-7.800 7.500-7.800 2 0 3.600.600 4.900 1.700-1.400 1.600-1.900 4-.9 7.100H3.200c-.8 0-1.200-.4-1.2-1z"/></g><path d="M15.500 18l2.300 2.300 4.400-4.600"/>')+"Friends";
b.innerHTML='<i class="msgi"></i>'+"Message";
row.addEventListener("click",e=>e.stopPropagation(),true)});

;

addEventListener("load",()=>{if(!$("phone").classList.contains("guest"))return;
const n=$("friends"),el=t=>document.createElement(t),row=el("div"),wrap=el("span"),dot=el("span"),m=el("span");
s.friends=n.textContent=n.textContent.replace(/\s*·\s*\d*\s*mutual.*$/i,"").trim()||"40 friends";
row.id="frow";wrap.id="mwrap";m.id="mut";dot.textContent="·";m.textContent=s.mutual||"2 mutual";
m.contentEditable="plaintext-only";m.spellcheck=false;
n.before(row);wrap.append(dot,m);row.append(n,wrap);
const c=getComputedStyle(n);["font","color","webkitTextStroke"].forEach(k=>wrap.style[k]=c[k]);
wrap.style.fontSize=c.fontSize;
const show=()=>wrap.style.display=s.mutOff?"none":"flex";show();
m.oninput=()=>{s.mutual=m.textContent;save()};
m.onblur=()=>{if(!m.textContent.trim()){m.textContent=s.mutual="2 mutual";save()}};
m.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();m.blur()}};
const hold=(t,off)=>{let timer,x,y,done;const stop=()=>clearTimeout(timer);
t.addEventListener("pointerdown",e=>{done=0;x=e.clientX;y=e.clientY;stop();timer=setTimeout(()=>{done=1;t.blur();getSelection().removeAllRanges();s.mutOff=off;save();show()},500)});
t.addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()});
["pointerup","pointercancel","pointerleave"].forEach(k=>t.addEventListener(k,stop));
t.addEventListener("contextmenu",e=>e.preventDefault());
["touchend","click"].forEach(k=>t.addEventListener(k,e=>{if(done){e.preventDefault();e.stopPropagation();t.blur()}}))};
hold(m,1);hold(n,0);save()});

;

addEventListener("load",()=>{if(!$("phone").classList.contains("guest"))return;
const t=document.querySelector('#common>[data-k="common"]');if(!t)return;
const box=t.parentElement.querySelector(":scope>span.xline");
const draw=()=>{const two=box.children.length>1;t.contentEditable=two?"plaintext-only":"false";
t.classList.add("named");
const c=s.txt?.common,v=c&&!/things in common/i.test(c)?c:"Friends with Kai, Mia, and others",m=v.match(/^(\s*friends with\s+)(.*)$/i);t.textContent=m?m[1]:v;
if(m)m[2].split(/(\s*,\s*(?:and\s+)?|\s+and\s+|\s*&\s*)/i).forEach((p,i)=>{if(!p)return;if(i%2||/^\s*(\d+\s+)?(others?|\d+\s+more)\s*$/i.test(p)){t.append(p)}else{const x=document.createElement("b");x.textContent=p;t.append(x)}})};
t.addEventListener("focus",()=>{t.textContent=s.txt?.common||"Friends with Kai, Mia, and others";getSelection().selectAllChildren(t);getSelection().collapseToEnd()});
new MutationObserver(draw).observe(box,{childList:true});
let last=0;t.addEventListener("click",()=>{const now=Date.now();if(now-last<350)t.blur();last=now});
t.addEventListener("blur",()=>{if(!t.textContent.trim()){delete s.txt.common;save()}draw()});
draw()});

;

addEventListener("load",()=>{const box=document.querySelector("#more .xhls");if(!box||box.children.length<2||$("phone").classList.contains("guest"))return;
const [first,add]=box.children,ab=add.querySelector(".xhl"),plus=ab.innerHTML;
const show=()=>{first.style.display=s.hlOff?"none":"";box.style.display=s.hlOff&&!s.pics.h1?"none":""};show();
const zone=document.createElement("div");zone.id="hlzone";box.parentElement.append(zone);
let last=0;addEventListener("click",e=>{if(!s.hlOff)return;const all=document.getElementById("allpost");if(!all||!e.target.closest("#scroll")||e.target.closest("button,input,[contenteditable]")||e.clientY<all.parentElement.getBoundingClientRect().top)return;
const now=Date.now();if(now-last>350){last=now;return}last=0;s.hlOff=0;save();show()},true);
[first,add].forEach(card=>{let timer,x,y;const stop=()=>clearTimeout(timer);
card.addEventListener("pointerdown",e=>{stop();x=e.clientX;y=e.clientY;timer=setTimeout(()=>{document.activeElement.blur();
const b=card.querySelector(".xhl"),key=b.dataset.p;
if(card===first){s.hlOff=1;delete s.pics[key];b.style.backgroundImage=""}
else if(s.pics[key]){delete s.pics[key];b.style.backgroundImage=""}
else s.hlOff=0;
save();show()},600)},true);
card.addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()});
["pointerup","pointercancel","pointerleave"].forEach(k=>card.addEventListener(k,stop));
card.addEventListener("contextmenu",e=>e.preventDefault())});
box.addEventListener("pointerdown",e=>{const c=e.target.closest(".xhls>div");if(c)c.dataset.at=Date.now()},true);
box.parentElement.addEventListener("click",e=>{if(!box.contains(e.target))return;const c=e.target.closest(".xhls>div");if(c&&c.dataset.at&&Date.now()-c.dataset.at>=600){e.stopPropagation();e.preventDefault()}},true)});

;

addEventListener("load",()=>{if(!$("phone").classList.contains("guest"))return;
const box=document.querySelector("#more .xhls");if(!box)return;
const zone=document.createElement("div");zone.id="hlzone";box.after(zone);
if(!s.hls){s.hls=s.hlOff?[]:["h0"];if(s.pics.h1)s.hls.push("h1")}
let held=false;
const draw=()=>{box.textContent="";s.hls.forEach(k=>{const card=document.createElement("div"),b=document.createElement("button"),t=document.createElement("b"),tk="hl"+k.slice(1),def=k==="h0"?"Trips":"New";
b.className="xhl";b.dataset.p=k;b.setAttribute("aria-label","Add highlight photo");if(s.pics[k])b.style.backgroundImage=`url("${s.pics[k]}")`;
t.contentEditable="plaintext-only";t.spellcheck=false;t.textContent=s.txt[tk]??def;
t.oninput=()=>{s.txt[tk]=t.textContent;save()};t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();t.blur()}};
let timer,x,y;const stop=()=>clearTimeout(timer);
card.onpointerdown=e=>{stop();held=false;x=e.clientX;y=e.clientY;timer=setTimeout(()=>{held=true;t.blur();s.hls=s.hls.filter(v=>v!==k);delete s.pics[k];delete s.txt[tk];save();draw()},600)};
card.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()};
card.onpointerup=card.onpointercancel=card.onpointerleave=stop;card.oncontextmenu=e=>e.preventDefault();
card.append(b,t);box.append(card)})};
box.parentElement.addEventListener("click",e=>{if(held&&box.contains(e.target)){held=false;e.stopPropagation();e.preventDefault()}},true);
let last=0;const tap=e=>{e.stopPropagation();const now=Date.now();if(now-last>350){last=now;return}
last=0;let i=2;while(s.hls.includes("h"+i))i++;s.hls.push("h"+i);save();draw()};
const below=e=>{if(e.target===zone||e.target===box)return true;const all=document.getElementById("allpost");return !!all&&!!e.target.closest("#scroll")&&!e.target.closest("button,input,[contenteditable]")&&e.clientY>=all.parentElement.getBoundingClientRect().top};
addEventListener("click",e=>{if(below(e))e.stopImmediatePropagation(),tap(e)},true);
draw()});

;

addEventListener("load",()=>{const grid=document.querySelector("#more .xgrid");if(!grid)return;
const link=grid.previousElementSibling&&grid.previousElementSibling.lastElementChild;if(!link)return;
const NAMES=["Alex","Sam","Jamie","Kim"],SUBS=["5 mutual","1 mutual","3 new","2 new"];
s.flist??=[0,1,2,3];
const nm=i=>s.txt["gn"+i]??NAMES[i]??"Name",sub=i=>s.txt["gs"+i]??SUBS[i]??"1 mutual";
let off={};try{off=JSON.parse(localStorage.getItem("noring"))||{}}catch(e){}
const pick=document.createElement("input");pick.type="file";pick.accept="image/*";pick.hidden=true;document.body.appendChild(pick);let key,after;
const choose=(k,fn)=>{key=k;after=fn;pick.value="";pick.click()};
pick.onchange=()=>{const file=pick.files[0];if(!file)return;const img=new Image(),url=URL.createObjectURL(file);
img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=160;const m=Math.min(img.width,img.height);c.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,160,160);
s.pics[key]=c.toDataURL("image/jpeg",.8);URL.revokeObjectURL(url);save();after()};img.src=url};
const make=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
const bg=(e,i)=>{if(s.pics["g"+i])e.style.backgroundImage=`url("${s.pics["g"+i]}")`};
const edit=(e,k,v)=>{e.contentEditable="plaintext-only";e.spellcheck=false;e.textContent=v;e.oninput=()=>{s.txt[k]=e.textContent;save()};e.onkeydown=ev=>{if(ev.key==="Enter"){ev.preventDefault();e.blur()}}};
let editing=false;
const draw=()=>{grid.textContent="";link.parentElement.style.display=grid.style.display=s.flist.length||editing?"":"none";s.flist.forEach(i=>{const d=make("div"),a=make("button","xav"),n=make("b"),m=make("small"),k="g"+i;
a.setAttribute("aria-label","Change photo");a.style.backgroundColor="#c9ccd4";bg(a,i);a.classList.toggle("noring",off[k]===true);a.classList.toggle("gring",off[k]==="g");
let t,held=false,x,y;const stop=()=>clearTimeout(t);
a.onpointerdown=e=>{held=false;x=e.clientX;y=e.clientY;t=setTimeout(()=>{held=true;off[k]=ringNext(a);try{localStorage.setItem("noring",JSON.stringify(off))}catch(e){}},500)};
a.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()};a.onpointerup=a.onpointercancel=a.onpointerleave=stop;a.oncontextmenu=e=>e.preventDefault();
a.onclick=()=>{if(!held)choose(k,draw)};
edit(n,"gn"+i,nm(i));edit(m,"gs"+i,sub(i));d.append(a,n,m);if(editing){const del=make("button","del1");del.innerHTML='<svg viewBox="0 0 20 20" width="20" height="20" style="display:block;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round"><path d="M5 10h10"/></svg>';del.setAttribute("aria-label","Remove friend");
del.onclick=()=>{s.flist=s.flist.filter(v=>v!==i);delete s.pics["g"+i];delete s.txt["gn"+i];delete s.txt["gs"+i];save();draw()};d.append(del)}grid.append(d)});
if(editing&&s.flist.length<4){const add=make("button","add1");add.innerHTML='<svg viewBox="0 0 24 24" width="28" height="28" style="display:block;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round"><path d="M12 5v14M5 12h14"/></svg>';add.setAttribute("aria-label","Add friend");
add.onclick=()=>{let i=4;while(s.flist.includes(i))i++;s.flist.push(i);save();draw()};grid.append(add)}};
link.style.pointerEvents="auto";link.style.cursor="pointer";link.onclick=e=>{e.stopPropagation();editing=!editing;link.textContent=editing?"Done":"See all";draw()};
let sx=null,sy;const down=(t,p)=>{sx=t.closest("input,#xnav,#users,#hladj,#fpage,#glsheet,#top,#island,#sheet,.xhls,.xtabs")?null:p.clientX;sy=p.clientY};
const up=p=>{if(sx===null)return;const dx=p.clientX-sx,dy=p.clientY-sy;sx=null;if(s.flist.length||editing||-dx<60||Math.abs(dx)<Math.abs(dy)*1.5)return;s.flist=[0,1,2,3];save();draw()};
addEventListener("touchstart",e=>down(e.target,e.touches[0]),true);addEventListener("touchend",e=>up(e.changedTouches[0]),true);
addEventListener("mousedown",e=>down(e.target,e),true);addEventListener("mouseup",up,true);
draw()});

;

addEventListener("load",()=>{const box=document.querySelector("#more .xhls"),head=box&&box.previousElementSibling;if(!head)return;
const check=()=>{const has=[...box.children].some(c=>{if(c.style.display==="none")return false;const b=c.querySelector(".xhl");return !b.querySelector("svg")||b.style.backgroundImage.includes("url")});head.style.display=has?"":"none"};
new MutationObserver(check).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:["style"]});check()});

;

addEventListener("load",()=>{const box=document.querySelector("#more .xhls");if(!box)return;
const h=document.createElement("div");h.className="xhead";h.innerHTML='<span id="allpost">All Post</span>';box.after(h)});

;

addEventListener("load",()=>{const fam=document.querySelector("#more .xfam"),fl=document.querySelector("#more .xfl"),phone=document.getElementById("phone");if(!fam||!fl)return;
const link=fam.previousElementSibling.lastElementChild;
const svg=(d,c="")=>`<svg class="${c}" viewBox="0 0 24 24">${d}</svg>`;
const O=[["city","Current city or town",'<path d="M12 22s-7.500-7-7.500-12.500a7.500 7.500 0 0 1 15 0C19.500 15 12 22 12 22Z"/><circle cx="12" cy="9.500" r="2.700"/>'],
["town","Hometown",'<path d="M3 10.500 12 3l9 7.500M5 9v10q0 2 2 2h10q2 0 2-2V9M5 6V4M9.500 21v-6q0-1.500 2.500-1.500t2.500 1.500v6"/>'],
["bday","Birthday",'<path d="M3.500 21v-7q0-2.500 2.500-2.500h12q2.500 0 2.500 2.500v7ZM3.500 16q2.100 2 4.200 0t4.300 0 4.300 0 4.200 0M12 11.500V7.500M12 3.500v1"/>'],
["rel","Relationship status",'<path d="M15 14C9 10 7.500 7 9 4.500s4.500-2.500 6 0c1.500-2.500 4.500-2.500 6 0S21 10 15 14ZM7 22c-4-2.500-5-5-4-6.500s3-1.500 4 0c1-1.500 3-1.500 4 0s0 4-4 6.500Z"/>'],
["family","Family members",fam.querySelector("svg").innerHTML]];
const PIC={city:"data:image/png;base64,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",town:"data:image/png;base64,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",bday:"data:image/png;base64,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",rel:"data:image/png;base64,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"};const icon=(k,d)=>PIC[k]?`<img class="gi" src="${PIC[k]}" alt="">`:svg(d);
s.glance??=["family"];
const field=(k,def,ph)=>{const e=document.createElement("span");e.contentEditable="plaintext-only";e.spellcheck=false;e.dataset.ph=ph;e.textContent=s.txt[k]??def;e.oninput=()=>{s.txt[k]=e.textContent;save()};e.onkeydown=v=>{if(v.key==="Enter"){v.preventDefault();e.blur()}};return e};
const PLAIN=new Set("in a an the relationship with to married engaged single dating divorced widowed separated its it's it is complicated open civil union domestic partnership since and my i im i'm am taken crush of for on at year years month months day days january february march april may june july august september october november december".split(" "));
const boldNames=f=>{const out=[];let after=false;f.textContent.split(/([\p{L}\p{M}'’.\-]+)/u).forEach((w,i)=>{if(i%2){const low=w.toLowerCase().replace(/’/g,"'").replace(/\.$/,""),name=!PLAIN.has(low)&&(after||/^\p{Lu}/u.test(w));
if(low==="with"||low==="to")after=true;else if(PLAIN.has(low))after=false;
if(name){const e=document.createElement("b");e.textContent=w;e.style.fontWeight=800;out.push(e);return}}else if(/[^\s]/.test(w))after=false;out.push(w)});f.replaceChildren(...out)};
const draw=()=>{document.querySelectorAll("#more .gl").forEach(e=>e.remove());
fam.style.display=fl.style.display=s.glance.includes("family")?"":"none";
link.parentElement.style.display=s.glance.length?"":"none";
O.slice(0,4).forEach(([k,label,d])=>{if(!s.glance.includes(k))return;const r=document.createElement("div");r.className="gl";r.innerHTML=icon(k,d);
const f=field("gl_"+k,"","");f.setAttribute("aria-label",label);r.append(f);if(k==="rel"){f.style.fontWeight=700;const bold=()=>boldNames(f);f.addEventListener("blur",bold);bold()}fam.before(r)})};
const open=()=>{const w=document.createElement("div");w.id="glsheet";const box=document.createElement("div");w.append(box);
O.forEach(([k,label,d])=>{const p=document.createElement("p"),b=document.createElement("button");b.innerHTML=icon(k,d);b.setAttribute("aria-label",label);
const mark=()=>{const on=s.glance.includes(k);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)};
b.onclick=()=>{s.glance=s.glance.includes(k)?s.glance.filter(v=>v!==k):[...s.glance,k];save();draw();mark()};mark();p.append(b);box.append(p)});
w.onclick=e=>{e.stopPropagation();if(e.target===w)w.remove()};phone.append(w)};
link.style.pointerEvents="auto";link.style.cursor="pointer";link.onclick=e=>{e.stopPropagation();open()};
let sx=null,sy;const down=(t,p)=>{sx=t.closest("input,#xnav,#users,#hladj,#fpage,#glsheet,#top,#island,#sheet,.xhls,.xtabs")?null:p.clientX;sy=p.clientY};
const up=p=>{if(sx===null)return;const dx=p.clientX-sx,dy=p.clientY-sy;sx=null;if(s.glance.length||dx<60||Math.abs(dx)<Math.abs(dy)*1.5)return;s.glance=["family"];save();draw()};
addEventListener("touchstart",e=>down(e.target,e.touches[0]),true);addEventListener("touchend",e=>up(e.changedTouches[0]),true);
addEventListener("mousedown",e=>down(e.target,e),true);addEventListener("mouseup",up,true);
draw()});

;

addEventListener("load",()=>{const phone=$("phone"),note=$("note");if(!note)return;
const mode=note.getAttribute("contenteditable");let timer,x,y,held=false;
const show=()=>{const off=!!s.noteOff;note.classList.toggle("gone",off);phone.classList.toggle("nonote",off);note.setAttribute("contenteditable",off?"false":mode??"plaintext-only")};
const stop=()=>clearTimeout(timer);
note.addEventListener("pointerdown",e=>{stop();held=false;x=e.clientX;y=e.clientY;if(s.noteOff)return;timer=setTimeout(()=>{held=true;note.blur();s.noteOff=1;save();show()},600)});
note.addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()});
["pointerup","pointercancel","pointerleave"].forEach(k=>note.addEventListener(k,stop));
note.addEventListener("contextmenu",e=>e.preventDefault());
let lastTap=0;note.addEventListener("pointerup",e=>{if(held||s.noteOff||Math.hypot(e.clientX-x,e.clientY-y)>10)return;const now=Date.now();if(now-lastTap>450){lastTap=now;return}lastTap=0;e.preventDefault();s.noteOff=1;save();show();note.blur();getSelection().removeAllRanges()});
note.addEventListener("click",e=>{e.stopPropagation();if(held){held=false;e.preventDefault();note.blur();return}});
const cover=$("cover");let ct,cx,cy,back=false;const cstop=()=>clearTimeout(ct);
cover.addEventListener("pointerdown",e=>{cstop();back=false;cx=e.clientX;cy=e.clientY;if(s.noteOff)ct=setTimeout(()=>{back=true;s.noteOff=0;save();show()},600)});
cover.addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-cx,e.clientY-cy)>10)cstop()});
["pointerup","pointercancel","pointerleave"].forEach(k=>cover.addEventListener(k,cstop));
cover.addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("click",e=>{if(back&&e.target===cover){back=false;e.stopImmediatePropagation();e.preventDefault()}},true);
show()});

;

addEventListener("load",()=>{const all=document.getElementById("allpost");if(!all)return;const d=document.createElement("div");d.id="nopost";
d.innerHTML='<img src="data:image/png;base64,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" alt="" draggable="false"><p>No post available</p>';all.parentElement.after(d)});

;

addEventListener("load",()=>{const row=document.querySelector("#more .xbtns");if(!row||!$("phone").classList.contains("guest"))return;
const a=row.querySelector("button"),friends=a.innerHTML;
const plus='<svg viewBox="0 0 24 24"><g style="fill:currentColor;stroke:none"><circle cx="9.500" cy="6.800" r="4.300"/><path d="M2 20.500c0-5 3.300-7.800 7.500-7.800s7.500 2.800 7.500 7.800c0 .6-.4 1-1.2 1H3.200c-.8 0-1.200-.4-1.2-1z"/></g><path d="M19.500 8v6M16.500 11h6"/></svg>Add Friend';
const draw=()=>a.innerHTML=s.unfriended?plus:friends;
row.addEventListener("click",e=>{if(e.target.closest("button")===a){s.unfriended=!s.unfriended;save();draw()}},true);draw()});

;

addEventListener("load",()=>{const phone=$("phone"),nav=$("xnav");if(!nav||!phone.classList.contains("guest"))return;
const home=nav.querySelector('[aria-label="home"]');
const close=()=>{const f=$("fpage");if(f)f.remove();return !!f};
const open=()=>{close();const name=($("pname")?.textContent||"Your Name").trim(),first=name.split(/\s+/)[0];
let mine;try{mine=JSON.parse(JSON.parse(localStorage.getItem("meow-users")).list.u1.data.glassmsgr).pfp}catch(e){}
const p=document.createElement("div");p.id="fpage";
p.innerHTML='<header><button aria-label="Back">‹</button><span class="hn"></span></header><div class="two"><i></i><i></i></div><h2></h2><div class="mf"><svg viewBox="0 0 24 24" width="18" height="18" style="vertical-align:-4px;fill:#65676b"><circle cx="9" cy="8" r="4"/><circle cx="17" cy="9" r="3"/><path d="M1.500 20c0-9 15-9 15 0zM17 20c0-3-.7-4.500-2-5.800 4-1.500 8 1 8 5.800z"/></svg> 2 mutual friends: <b contenteditable="plaintext-only" spellcheck="false"></b></div><h3>Posts</h3><img alt=""><div class="none"></div>';
p.querySelector(".hn").textContent=p.querySelector("h2").textContent="You and "+name;
p.querySelector(".none").textContent="You and "+first+" have no posts in common.";
p.querySelectorAll(".two i").forEach((e,i)=>{const src=i?s.pfp:mine;e.style.backgroundImage=src?`url("${src}")`:"var(--unk)";e.style.backgroundSize="cover";e.style.backgroundPosition="center"});
const b=p.querySelector(".mf b");b.textContent=(s.txt?.common||"Friends with Kai, Mia, and others").replace(/^\s*friends with\s+/i,"");b.oninput=()=>{(s.txt||(s.txt={})).common="Friends with "+b.textContent;save()};
const num=parseInt(s.mutual,10);if(!isNaN(num)&&b.previousSibling)b.previousSibling.textContent=" "+num+" mutual friend"+(num===1?"":"s")+": ";
if(s.mutOff||num===0||/^\s*no\b/i.test(s.mutual||"")||$("common")?.classList.contains("gone")){const mf=p.querySelector(".mf");b.remove();mf.lastChild.textContent=" No mutual friends"}
const pic=document.querySelector("#nopost img");if(pic)p.querySelector("img").src=pic.src;
p.querySelector("button").onclick=close;
p.style.zIndex=9;const x=$("xm")?.getBoundingClientRect(),o=phone.getBoundingClientRect();phone.append(p);if(x&&x.width){const bk=p.querySelector("header button"),top=x.top-o.top;p.style.paddingTop=top+"px";bk.style.cssText=`position:absolute;margin:0;left:${x.left-o.left}px;top:${top}px`;const hn=p.querySelector(".hn");hn.style.gridColumn="2";hn.parentNode.style.minHeight="42px"}};
addEventListener("click",e=>{if(e.target.closest("#xd")){e.stopImmediatePropagation();open();return}
const b=e.target.closest("#xnav button");if(!b)return;const k=b.getAttribute("aria-label");
if(close()&&k==="home")e.stopImmediatePropagation()},true)});

;

addEventListener("load",()=>{if(!$("phone").classList.contains("guest")||!$("xm"))return;
const set=(id,d,label)=>{const b=$(id);b.innerHTML=`<svg viewBox="0 0 24 24">${d}</svg>`;b.setAttribute("aria-label",label)};
set("xm",'<path d="m15 4-8 8 8 8"/>',"Back");
set("xp",'<path d="M13 4.500 21.500 12 13 19.500V15C8 15 5 16.500 3 20c0-7 4-10.500 10-11Z"/>',"Share");
addEventListener("click",e=>{if(e.target.closest("#xm")){e.stopImmediatePropagation();document.querySelector('#xnav button[aria-label="me"]').click()}},true)});

;

addEventListener("load",()=>{let last=0;document.addEventListener("click",e=>{
if(!e.target.closest("#pname")&&e.target.closest("button,input,[contenteditable],#xnav,#users,#hladj,#fpage"))return;
const gone=["bio","common"].filter(i=>document.getElementById(i)?.classList.contains("gone"));
if(!gone.length){last=0;return}
if(Date.now()-last>450){last=Date.now();return}
last=0;e.stopPropagation();document.activeElement?.blur();
gone.forEach(i=>{document.getElementById(i).classList.remove("gone");try{localStorage.setItem(i+"-off","0")}catch(x){}})},true)});

;

(()=>{const c=$("cover");let img=new Image(),d=null,moved=false;
const pos=()=>s.coverPos||{x:.5,y:.5};
const apply=()=>{const p=pos();c.style.backgroundPosition=`${p.x*100}% ${p.y*100}%`;c.style.touchAction=s.cover?"none":""};
const load=()=>{if(s.cover&&img.src!==s.cover)img.src=s.cover;apply()};
let seen=c.style.backgroundImage;
new MutationObserver(()=>{if(c.style.backgroundImage!==seen){seen=c.style.backgroundImage;load()}}).observe(c,{attributes:true,attributeFilter:["style"]});
load();
c.addEventListener("pointerdown",e=>{moved=false;if(!s.cover)return;d={x:e.clientX,y:e.clientY,p:{...pos()}};c.setPointerCapture(e.pointerId)});
c.addEventListener("pointermove",e=>{if(!d||!img.naturalWidth)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(!moved&&Math.hypot(dx,dy)<6)return;moved=true;
  const W=c.clientWidth,H=c.clientHeight,k=Math.max(W/img.naturalWidth,H/img.naturalHeight),ox=W-img.naturalWidth*k,oy=H-img.naturalHeight*k,cl=v=>Math.min(1,Math.max(0,v));
  s.coverPos={x:ox<-1?cl(d.p.x+dx/ox):d.p.x,y:oy<-1?cl(d.p.y+dy/oy):d.p.y};apply()});
const end=()=>{if(d&&moved)save();d=null};
c.addEventListener("pointerup",end);c.addEventListener("pointercancel",end);
c.addEventListener("click",e=>{if(moved){moved=false;e.stopImmediatePropagation();e.preventDefault()}},true);
c.addEventListener("contextmenu",e=>e.preventDefault());
c.style.webkitUserSelect=c.style.userSelect="none";c.style.webkitTouchCallout="none"})();

;

/* long press: colour -> gray -> removed -> colour */
function ringNext(e){const c=e.classList;if(c.contains("noring")){c.remove("noring");return 0}
if(c.contains("gring")){c.remove("gring");c.add("noring");return true}c.add("gring");return "g"}

addEventListener("load",()=>{const box=document.querySelector("#more .xfl>span");if(!box||!box.querySelector(".xav"))return;
s.famList??=["f1","f2"].filter(k=>k!==s.famOff);delete s.famOff;
const MAX=8,blank=typeof UNK!=="undefined"?UNK:"";
const pick=document.createElement("input");pick.type="file";pick.accept="image/*";pick.hidden=true;document.getElementById("phone").append(pick);let key;
pick.onchange=()=>{const file=pick.files[0];if(!file)return;pick.value="";const img=new Image(),url=URL.createObjectURL(file);
img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=160;const m=Math.min(img.width,img.height);c.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,160,160);s.pics[key]=c.toDataURL("image/jpeg",.8);URL.revokeObjectURL(url);save();draw()};img.src=url};
let last=0,wait,held=false;
const draw=()=>{box.textContent="";s.famList.forEach((k,i)=>{const b=document.createElement("button");let t,x,y;const stop=()=>clearTimeout(t);
b.className="xav";b.dataset.p=k;b.setAttribute("aria-label","Change photo");b.style.backgroundImage=`url("${s.pics[k]||blank}")`;b.style.zIndex=MAX-i;
b.onpointerdown=e=>{held=false;x=e.clientX;y=e.clientY;stop();t=setTimeout(()=>{held=true;if(s.famList.length<2)return;s.famList=s.famList.filter(v=>v!==k);delete s.pics[k];save();draw()},600)};
b.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()};
b.onpointerup=b.onpointercancel=b.onpointerleave=stop;
b.oncontextmenu=e=>e.preventDefault();
b.onclick=e=>{e.stopPropagation();if(held){held=false;return}
const now=Date.now();clearTimeout(wait);
if(now-last<400){last=0;if(s.famList.length<MAX){let n=1;while(s.famList.includes("f"+n))n++;s.famList.push("f"+n);save();draw()}return}
last=now;wait=setTimeout(()=>{key=k;pick.click()},400)};
box.append(b)})};
draw()});

addEventListener("load",()=>{const all=document.getElementById("allpost"),name=document.getElementById("pname");if(!all||!name)return;
let pic;try{pic=JSON.parse(JSON.parse(localStorage.getItem("meow-users")).list.u1.data.glassmsgr).pfp}catch(e){}
const row=document.createElement("button");row.type="button";row.id="writepost";
const img=document.createElement("i");img.style.backgroundImage=pic?`url("${pic}")`:"var(--unk)";
const label=document.createElement("span");row.append(img,label);
const set=()=>{label.textContent="Write something to "+(name.textContent.trim().split(/\s+/)[0]||"them")};
new MutationObserver(set).observe(name,{childList:true,characterData:true,subtree:true});set();
all.parentElement.after(row);
const head=all.parentElement,show=()=>row.classList.toggle("gone",!!s.wpOff);
const hold=(el,off)=>{let t,x,y;const stop=()=>clearTimeout(t);
el.addEventListener("pointerdown",e=>{x=e.clientX;y=e.clientY;stop();t=setTimeout(()=>{if(!document.getElementById("phone").classList.contains("guest"))return;s.wpOff=off;save();show()},600)});
el.addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()});
["pointerup","pointercancel","pointerleave"].forEach(n=>el.addEventListener(n,stop));
el.addEventListener("contextmenu",e=>e.preventDefault())};
hold(row,1);hold(head,0);show()});

addEventListener("load",()=>{const row=document.getElementById("writepost"),name=document.getElementById("pname");if(!row||!name)return;
const list=document.createElement("div");list.id="fposts";row.after(list);s.posts??=[];
s.posts=s.posts.map(p=>typeof p==="string"?{t:p,a:0}:p);
const AUD=[["Public","data:image/png;base64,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"],["Friends","data:image/png;base64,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"],["Only me","data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAEf0lEQVR4nNXaX6hlUxwH8M/5M3NnwvCkDM3DJA/+NA9eZmpiGokHTJohhVBERLwY8iAepMkk8USI8kYZkwdJEVKSF/HETSnjATNSzMy951wPa63Za++7z7n77GvunPOt3dl7/f191/r9fuu31jqdAwdfsgr0sRjfL8QeXIsrcD42xryT+BPf41Mcju/QwxBLbQVog078XcTFeAz7BKFzDOPvRlwUn+vwFD7Ci/gylulm5RujO2mFWGcpPvvxLR4UhF+sPMP4DCrpZ2MvvsAr8XvYRp5JK6RROkdQg+fj+0JM70Ri/RFPUpNhJDLAQ5HI1jYkJlGhpDYb8AF2CbqdhBvE3x7+xW84Guudi82xrlg2CXoC2/AxduKICdRpEgLd2PGbmfDrFOrUxzd4FZ/gVxyPdecEI9+Ju7A71hlgfWxrK97DNfE7zeaKQjVBL3Z2D24TRi0J3xFGaz924DXMZ8KL5efxdhTw3pjWj3UTiR14WnmGVk0gCbgJz8b35PqSLu/DAYUadRUql9roKlTsdVyPv2L+UOGSHxFmoxGJJgR6wkjfLrjBnEAfT+CQMIoU3ief/iVlw12Pz3B31n5SmY24r6l8TQgkY7olE2ogqNDXgi/vC56o6WKU7Od9fCiQWMzk2SvYzUB5JicmkLzBBbhSoQoJL2RCT7qSJrd7INZNarckLI6XKmZmrIDjkCpfLtjAIH73cUxQA1n6JEhq9pVg4EmVFmO/25rI2JTAlkqn8DN+j+9t4pg06gv4MWs/YcuyGjVo6kbPyjpNwh7RcvnPkAboWE3epiYNNO08L5cInGhYtwkWVy5Sj6YEchVJo9Zr2+kK7Sc0sqtJCeQeoW0oXodO5bf6PhJNCdQ11nraa9DWFa+KwOlGoz7HqUE3y68jmvJb7aQieoKgdcL2FKF6iruWYRSBFH2miPLvmjJpd7UapPona/JOVPrId4KnMIrAQNiA7BYWlKuUl3u4DE8KgdkGRdSaVtOFWG5OObYfKsdNfWzP2k/YJQSKR/E5fojppX1CTiCfxmfwMM7L0vIOUrzy3IgBaIN8URwKpLbH7wW8gUcFrThFoo7AW7gjqyg2XLWDtFlPGBV41aVXvU2v0n4ntj3M8u8X9gl7FIvoUjcrMMSNUfiTing/GWoVHeUN+7rK97j0dZVnnJNIg3xcOHN6QLEnWVbxVkWYeyZc5yikwRri5pg2oCCQVOES9eoyDUh7kc2KI5pOVdD/M745XShpR5VAm43JWqPkAKoEWh2wrjFKtlklME2G2wjTaKwrYawKzRwSgaQ6baPKtUStDdTtuKYVtQSqMzDN3qikJXUB2rRjrBudBaMeawO9ukLTjFmcgRJmMZSY+YVs5gmQkci3lISr0XQdNG1IRyp/KO4QlqoL2SHF8ci0IV03HY7fpT1xuhF8R/gTxpzAchqMOp0zzeEnvKw4tVi2DvyDm4Rrn+ppQecMPd0oy3e4QbiarT0XSgdL87gaj+NO4YY9lUt6WFW9PG/UIlh32pEEGTXTA/yCd3EwCl86i/0Ps54lN6YVhE0AAAAASUVORK5CYII="],["Close friends","data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAPFElEQVR4nK2ae4wdd3XHP9/fzJ29d18OISQ4ib0PPxKviUsTQ8KjilPRQBWBVMBGqKU8SmkRpUhFbSUU1bEEVRuBhEr/SMqr0FZQp4Cg0Beq7IQiKDUKkKcfu9514oSQxI/Yu3fvnZnft3/M3OvdjV8Bftqr3b0zc37n9Tvne84Z8UKXEXtvTrjl3qL31eDs2tVFmV4fzNYSXiZ8tSOrbDcAIS1KOmYxF+RHSvjBYKdz/6mpJ57t091DyjZKhF8IO3qBzCeIEmD0walLyxd131AUbI9l8WrQ5RoI1W2FcWmI9Q4SJFQfgEVj+ajgvtAI96wuy3+fm5hbXLnHL08AE6h079Yj11wZW/kHHPRuDYbVjiaeLqFwKVGCog3EKC8hoBBc/eUglNBQQlNI4EU/GhzvHno2+fzxrTMn2Ungjmq/X1yAJRoZODT5hzHRrjCky2PbUDjHtm2AoFQpWaVt29jVBlb9uzTkoIISuXJBK9BQQy3h+TgjuCOfnP2HlXv/fALsIeUWiuzH49cwGv6WAV4X2wbThUo/StVwC+gY5T4KfkjoUCz9OPZzNBQpPSL5KlsbCVyLwjhDgoVaCaqNlSqjaejErzae9QfbNzz2xIWEOLcAe25OueXeIts/eRtNvuiGLvV87MokFpFUDbXA8+URSV8xfH20SO8/tvHQc+dVytHVg2nZ3Kwy3ubS71QrGSc3zp0DcsQaCQ06Ppos+nc6m+b29hR58QLUDzQOTb6TTJ+ldEIec1CIsjWSpFr0nFx+cigmnz++buZk/1kT2Es4K91tRETs/XvpgfWj8wPxzdHFn7kVNvGcSyrPi0qVKaGjNm/rXjv79XMJ8XwBeswfXPdehvVpFmJJrP08KCWDUOpTrVDsPDl25Hj/macx24kXPHiu4hJ7CT2Grnhyy9CJhZN/HoM/YishJwdEIDjD5Gwv18997WxCaAXxBFFm+9fe5mb6TQoKomU7kqkhc1ylfq+7fuZrfcZ/jti9TJi9JD2mBqYnXheT+IUoXal2zC1EUKBBrgW2FVNz32c3CTvOnAktIRYQzh4Z3+iWfuCSYUWiI9BUqtKzWUdvmt808wAmhV+A8bMJAgmiaB5ctyZXfg8DulEL7toEMqWYowOBrQvjc09xB2JX5YqhT+Cemp1EnyMLoyopbSBTKvNTLfL6+U0zD7DvhgaiuCjm95Cyh5QLRTthRMEe0sUN048NdovbQpeHaYVMAF3ntMJV3ZzPIMzmM/RUC1C5zvS6DzOij8cTRVcocYqVqJMusK29aWbf+aLBL23VvDQfWLemGMzvcxLWqutoExkNWZiPb8/Xz325d19gJwGIQ9Mvu8IJt8fTZQRCtCPNkLLIH7U3zexjH42LZt4I35xmj4x9JHt07U4enMrqvHrhxClK9pAuXjf9WFqEd4ZEIoACokOMJX/J0dWDQKzouUIojYMTdzaeWud0/3gn3T/eTY9OOt0/sbti6Ob0ojVYuQyNg+O/mz474fSZSaf7xz689NpFKqGmM/bJ9KfjTg+MdZP9Y93kyQmn+9f+aY+eAIYf3XhZJ+ketLSK6BIpSCwkDlOL66cfB7Q0fp937SSwi9jYv/Z7zsIr3MXYR8vBchNrHq8A28Wcn164Pbh+OA3dh51otXJKp0rJfbQc7l7DVU8uBIC8EXcwmlxCGQtEZCQESv/d4obpx9hLctHMm4Q7cPPA+M1k4Ua6WBW9sUYnvBVh9vYx6flXdW9g46HnyMs71STYQO5Co8nV2WLzN6GOQjGWb3NuEwSoofnYDpk/hRHbLpJ5gHuqjUv5g86k2uulCFgfAGDvC6C3jRKjIhv4Aqf8MyU0VIF0R8ftAGHV/g2TxHg9C1GAGZIo4rc7E3OzXNh11D+ctc9mh8eudfBtXoglkGASt106C69oHRi7ic2IfTTYSei7yfmoQ2DdzEnB1xisb12wXPBaDo9dEhYcX6NmGJYpqBE78u46Sy7HNDsJ7CFlN0m9uZeIULCDkq7/WK3QxJSuqIEo3VDIzZ+wg5Kt5Ozqww7XFCraPguOMor4q+QGSChiqVRXZR1elZL4JifCwZGShk7HblDjfxHGK7S/i9jLgD3C/PSKwdaJbFWZ6BIprCnxDs/bVXSrCgJHUp2ORtzWODj+NorwcJp0jo+OFMefeulT7drKhrNaOyJc/kT/lxJ/RhIud0lXGUmZFzel2C+nqB53JtH1XOf0JXN9Fnua30XM9o9tIuNDLnQ5+DId5NJor8oDo1hDapCQg0x0v4wBSVSFDy2a+rIcnZPOP3sqPZ6eHjulaU44cszBT4RSd+Ub5+7v7YkwOwlsOXJch9be70yvZ8F2BIfk5anF6h40UkMo1zRbf5jX2KjSyLaKmOWPcXnjt3g64kS4rKosRYOJzl0Act+vXZdjvdIM046lIVgMK9EwAWIiVIAuEzxZbAFetRQu9Pan9DRJRYgSFBgPghdVBqx0FolPAizz/6drSyh8mWNFl9IlC26Tu1DpEioVGILtHjyh8h+r+lBL4GBAqKSkdO6Cdmy7jIWPlTmJ7gZg+/NzhQlPSFWPgBKwXxKwmtjR1BaXTz3PC3dQspOQb5jdHRb1JlI/wxCtymclXNeEZ5jm+cHF1U8tH6ojkIm01FLKqaQb35Kvn/t7di6x/nIaz7lWJSXGYSjUhNVLfUFnL6bYRcQknQ2z/xlO+tV04x5GQ+aqiXJG7b0NQJUgldrP6NO9XzYUGk0yct8XFoobuxsf+1dMsixQLF/Scr2kATmXqLKOwdHD53i4D7Q6W47MFMde8nrm4+e1KmSYUGu/Yly1n54lzAsgQrSDRpSFdvxcub9xa3fz0YPsIT1vF0IerAi42kXqpqBjJIxQRCgMUWsBzpmBb6GoYvUPi0K8J5sZfzRmvt05g0sDD0HmjF8B9NosJsFqsMgCd3TXzX4C6jyg86NdhXA1AEGVz9jPBqzHqpMN9eNjddESzwl/e/65m6Q7OXunuv4uTSXgUtV1a8nNnFFa9eyA0lDoR8W6w5/oW+98Gb8PPzzVt0+FqB4Pwg+R1hYpMYnGssFjE8t3P8faQcmDV19qxevUMaqzaA8EVY5Zk6n8FEmBDib6utYja668IFB0XT5OT66ymaJbfadUYB4Ngh+oIiEFco0mmRu+6axQYum6p7qWppoiDVcRKVCPy57pbKpMcOb0VZcKBpNVsZltqamdex8qzJS4uEED4QoXLkABQ4jeF7KE/2GRtlUZxdE4+s0InxeJvqTmMeg1aiUgRZYcAaCUFZASoOyH2PoUxhSKotgGwN6bL1gzJ9YOGqHCVZC4Hdty8Z1wavLwQcMPGQyVsk47koRbB2bXTlCFwLNrp/ZLBd5AUXuLhEWUKRkKDQJd5HmGQqNO/j0hA7nBfl0F2e89e+SprBVXHR67BIW30K7FaUngH3WvfeJAQDjgLymrkz0uGAytuJh8qF9UnI3wLuLog1dfanOdO2BLgoJEKSOhodx7lfqmULJV3fgtDYW0ao9UcIOOLTTVnJlc08c7z1dSgvBinryd4eQySnIjNBBIlO7uB4vhoxsv6y4UBxy8yqWjq6PWDZ3ur3Snjh5iZV1QdwQGDo5ti5n+223nSBmrgpgvZxS1K98w+8WlvGSHJt8cQ/FRmmETpzGoQ9MDYTFu72488hVWNnF7Ar1n7apGHh5UEl7qqNKQ4HIhS+PGhfEjTwa8PTl91YFnjD7DSBKAKDvSVMtJ46/7RcVyzVSObP+aR0KgFQZItai27xwK3JBvmP1iH+PXn+76ma8WC8OvDItxpxpeYJAmQ0Glec1Smv31xiojZ53krxgKV7pw6RitYQWV/OPC+JEnMYl6w4TB2akrirj4iIkjFGCIDIcGJ8r3F5vn7mIfDbaS1xYIiJg+NH4jg/6cog5khL+YXzfzwFILrXC7/nfZ4bFNMfp2Er3SOe8rN8ztWYZ+672yAxNv9RD3sOAcExyExGKy6M2LU7NHqFP/mcbWgckPeZU+6ZNlF0gcsAJ2x7eWm+b2LhPizOrhhl6L5twN3hpu9YXbScquFdnXpIhi6NGJLd0BfwdriBJsl7okyXQ83t695vDH6De2KhYiJulueMenklPeo+EkA6IKyyYJzfAvg4+svYGt5OyjscJP3XcVXaBfWuW3sn//Loplh3cfDUTReGjd5u4A/4bCKCW2HT2gzCfij7tKPs7uWlE8v7kbBw5fM07I7y+jR8kdHUEDSrGfccfby01ze9lNwnZcm/yMBV7ocp20q1AtRNl4aOxX3dQ3lIar6Tg3Dg5Ioq1OuCmfmnlwqbudkb62Qmdi/2zS8TtCKpFWMFVdF45cpoz/GJgZ/yA7KHv3nxMvXdxSjUAjohyYXvdehsJeSVe7x7ywGgphkd+umV/WpworyJXsIV3YePibocO7w4BSpVXmqeonNcqB8DeN6bXfGpqe2FK7TAX6lncrzq3xpd0HEbmFIpue2JjNTvxzbPFpFxqlpEDIAjWVasF/0N1cT2lWBIfzjpgG9k++y00+7UjqPOZAwI60QoNu7CB9qRF8d3ti7vtnYTb06d8DZ5veDE1PbCkSvSvG+F63wginnQuCTUlChoha9HvyqdkvXPyIaaUQj07+upv+J2d6qU+VXVACRJtUIxJtI/m7sr6RJL4vbecHl03gl6xLD6wfXWxosiyK10bFN4pwCyNJI56KYFcKwqWGkoyOn1Gbd3WnZr7VGziejeZFjVkHfrJ20sPpXW7pN1iIuIzduuFdnYOmEqWCRUPpp2WOmPiUHE5g5IRhWZdbXoO1mtFQlS7z0Q7kMsEQSZVpUKjNt3Va7+9cd2j6QjOJCx/ApYPumXXviyHeTjOscduoiLk5U+8KJSRKnFa6lM6UyKoas1AQe0Pu+ppI1NCgoB2PBvhoZ2LmrpV7//wCAEtH/yMPX/vivJW/r4zx99UME5ardx9yYvWqAfaZUtKC6uUC+oBPQOKGgpq1hG3PJkn4bHrMd5++/tDTGC2dg/3iAvTWEo2s3nfD4IlVp26NId/hMr4awlpaiWxwGftppm8FAYmqmqcdMX5MKd9JlHxleL7xX0+/7OHTK/e4mPXCY/iK0SjUA2v5ehG22uV1RpOWX4wZqFsqHWJ8NoTkiJLwcEL4Xtpu/+jklnrODNWbAdvufcGTz/8H608j/vThOn8AAAAASUVORK5CYII="],["Specific friends","data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAE9ElEQVR4nNXaW6hncxQH8M/Z59IglzE1LhOhIaeROw8oNA2KF5pRHuQa5UXmWYqkiOTJg4TIAyXXckvJLaWMIS8jNcXkblxymXP+/+Nh/Za9+3PO2ft//mcc3/q19//s/Vu/tX7r8ltr7TN2z30PWAIqzJUxhYtwMU7DkdgfY/gVO/EBnsNrmCnPxtAfloGJ4Xk3jl65vxY348SBd+bKdU0Zp+IGfIgH8Fh5p0mrE6phJjUWPBqv4mHBfB+z5VlfrZ1++dtsuT8Fj+J1HFWeje8tAZL5M/EuNglz6AlzGC90xwZGVZ6NlXdnsBHv4ORhhegqQFUWOgrP49DCyERHWlWZM4PD8SLWFdqdeOry8li5TuIJHKJmflikEOsKzaQ1Nu+MAXQRYFzY7004G3ssjfnERKF1Hq4pa7Q2pbYCpN3ui63qyDEqZDi+RYTj9KdWE7sssFHE9862ughSu9NCu3Nt6XfRAFyoDo2jRh5mmwbWXBBtBchD5hR1WBw1kuaGcm21SW0EGCvE9hHRornYcuDwcm2VXnSx4ymsKvfLqYH91D636DpdBPgTv5X75fCB5jpJf9F12giQO/EHvmpLeAgkzW8sQxTKmP+p5YtCSXd7+T1SARJvWL4olAngy+X3yKIQdRh9BT8IjYxSC/3Cy2d4W4cip60AmTp8jwfVqcWo0C807xdO3HqDuphQ7tLd+FxkpaMQYqbQeg8PqVP2VugiQO7IL7hSZJCVJdSzokKbwo+4SgjTXGtRdHXiTHXfxfXqKmu2I5059c7vxqXYoU7qWmOYjLIncvjHcYk4GybLs6x5B3cwQ2TWxZXY+Y9xLt40ZGE/bEo8WxZ8CWeIampWCJI1cZPxSl1GTuI73ClS5+3DMs/SKqoswr8QPnEPrsAFOE7dEyLM5Wt8hBdEbyhP9U5OO4illoRZ2FTCHD7GrTgCa4UQs/gWu/BTY25GsaUEgaEFSKb7jZHoiy7czkVoZMTJVssgnVboIkD2dgaZ3k/s+KFYjYOFg6aQydyMOKR2C418WUYKMrhGq1DaVoB0srTVadEDPR8niCKkqzZ/F/6zDe+Lfun2xhqtHHuxRTNx64liZjOuw1lilxNzwtbnBv7WpNNEJSq8Y8vYUua/JU7jp9WRbkFtLBRGMx/pi+jygYj95wkHnFG3FDNXmmiMycaYGBhpJnkuzJT55+PJstbmBu15+ZzvQarvEDxViG4oi+VON5kZJr1u9kvTEpL+SUILj+AgCzS7/k2AZP40kdpuUe/0uDpqLAeSfjZ/rxZmtcE8zd9BAXLyOaJ4WW+45u1Skaf2HhEk3sTp/kWIauC+J5zqWRwg1DmK/uewSF9bI7rh/+gK5k1GmwPwTJmQjvVfIzvYhwm/WKVR1qYAuft3CZUttW0+aqQ5nYnbNLSQUaAn2oY3quPvSsOE4PMWkSz2UWUHDO4wxAeGvYhMSVbhdqVflQfKtPhE2unjwn+APJkvwzHopQ9crlbRSkamNVPifPr7FL2o8cJKR3bLLyEEWIfjy8O9eVgNi9z0aaytxMfqA9XNpZWO1MBqrK/Eafd/YLyJzFAnJvCJqJIOMrpPp8uJntj0XdhWiX78VrV3Vyt8ZH50M37OLPMRUZ9uFRlopsxpbwZ+94W2qHtBM+XvU+qzpFfem1R345JOmm5/gPaeck26OS+Lph24V/yjSPUXNYVJ4Mw/0T0AAAAASUVORK5CYII="]];
const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e};
const draw=()=>{list.textContent="";document.getElementById("phone").classList.toggle("hasposts",s.posts.length>0);
s.posts.forEach((p,i)=>{const card=make("div","fp"),head=make("div","fphead"),pic=make("i",""),who=make("div",""),body=make("div","fpbody",p.t);
pic.style.backgroundImage=s.pfp?`url("${s.pfp}")`:"var(--unk)";
const meta=make("small","","Just now · "),aud=make("button","fpaud");aud.type="button";aud.setAttribute("aria-label",AUD[p.a][0]);
aud.innerHTML='<img alt="" src="'+AUD[p.a][1]+'">';
aud.onpointerdown=e=>e.stopPropagation();aud.onclick=e=>{e.stopPropagation();p.a=(p.a+1)%AUD.length;save();draw()};
meta.append(aud);who.append(make("b","",name.textContent.trim()),meta);head.append(pic,who);
body.contentEditable="true";body.onblur=()=>{p.t=body.textContent.trim()||"Good vibes lang today 😊";save();draw()};
let t,x,y;const stop=()=>clearTimeout(t);
head.onpointerdown=e=>{x=e.clientX;y=e.clientY;stop();t=setTimeout(()=>{s.posts.splice(i,1);save();draw()},600)};
head.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()};
head.onpointerup=head.onpointercancel=head.onpointerleave=stop;head.oncontextmenu=e=>e.preventDefault();
card.append(head,body,make("div","fpau","AU"));list.append(card)})};
let last=0;row.addEventListener("click",e=>{e.stopPropagation();const now=Date.now();if(now-last>450){last=now;return}last=0;s.posts.unshift({t:"Good vibes lang today 😊",a:0});save();draw()});
new MutationObserver(draw).observe(name,{childList:true,characterData:true,subtree:true});draw()});

/* Guest profile: long press "◀ Messenger" to hide it, long press the back button to bring it back */
(()=>{let t,x,y,fired=0;const phone=document.getElementById("phone"),stop=()=>clearTimeout(t);
const paint=()=>phone.classList.toggle("nomsg",!!s.msgOff);
addEventListener("load",()=>{if(phone.classList.contains("guest"))paint()});
addEventListener("pointerdown",e=>{stop();fired=0;if(!phone.classList.contains("guest"))return;
const back=!!e.target.closest("#xm"),r=document.getElementById("status").getBoundingClientRect();
const msg=!back&&!s.msgOff&&!!e.target.closest("#status,#xtop")&&e.clientX>=r.left&&e.clientX<=r.left+125&&e.clientY>=r.bottom-24&&e.clientY<=r.bottom+8;
if(!msg&&!(back&&s.msgOff))return;x=e.clientX;y=e.clientY;
t=setTimeout(()=>{fired=back?1:0;s.msgOff=msg;save();paint()},600)},true);
addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()},true);
["pointerup","pointercancel"].forEach(n=>addEventListener(n,stop,true));
addEventListener("click",e=>{if(fired&&e.target.closest("#xm")){fired=0;e.preventDefault();e.stopImmediatePropagation()}},true);
addEventListener("contextmenu",e=>{if(phone.classList.contains("guest")&&e.target.closest("#xm,#status,#xtop"))e.preventDefault()},true)})();
