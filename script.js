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
  if(s.cover&&img&&img.naturalWidth){const t=el("canvas");t.width=t.height=16;const g=t.getContext("2d",{willReadFrequently:true});g.fillStyle="#fff";g.fillRect(0,0,16,16);g.drawImage(img,0,0,16,16);const d=g.getImageData(0,0,16,16).data;let w=0;for(let i=0;i<d.length;i+=4)if(Math.min(d[i],d[i+1],d[i+2])>232)w++;blank=w>230}
  $("phone").classList.toggle("blankcover",blank);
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
home:'<g class="hoff"><path d="M2.500 10.500Q2.500 9.200 3.500 8.400L10.500 3Q12 1.900 13.500 3L20.500 8.400Q21.500 9.200 21.500 10.500V18.500Q21.500 21.500 18.500 21.500H5.500Q2.500 21.500 2.500 18.500Z"/><path d="M9 21.500V15Q9 13 11 13H13Q15 13 15 15V21.500"/></g><g class="hon"><path style="fill:currentColor" d="M2.500 10.500Q2.500 9.200 3.500 8.400L10.500 3Q12 1.900 13.500 3L20.500 8.400Q21.500 9.200 21.500 10.500V18.500Q21.500 21.500 18.500 21.500H5.500Q2.500 21.500 2.500 18.500Z"/><path style="fill:#e4e6eb;stroke:none" d="M9.100 20.600V14.400Q9.100 13 10.500 13H13.500Q14.900 13 14.900 14.400V20.600Z"/></g>',reel:'<rect class="f" x="2.500" y="2.500" width="19" height="19" rx="5.500"/><path class="w" d="M2.500 8.500h19M8 2.700l2 5.800M15 2.700l2 5.800"/><path class="p" d="M10 12.500v5l4.800-2.500z"/>',ppl:'<circle class="f" cx="7.500" cy="9.200" r="3"/><path class="f" d="M1.500 19c0-2.800 1.800-3.800 3.500-3.800h5c1.700 0 3.500 1 3.500 3.800q0 2-2 2h-8q-2 0-2-2z"/><circle class="f" cx="17" cy="5.500" r="3.100"/><path class="hoff" d="M16 12h2c2.800 0 4.500 1.700 4.500 4q0 2-2.200 2H18"/><path class="hon" style="fill:currentColor" d="M17 12.500q.5-.5 1.500-.5c2.500 0 4 1.700 4 4q0 2-2 2h-2.200q-.8 0-.8-1c0-2-.3-3.300-.5-4.500z"/>',bell:'<path class="f" d="M2.500 18Q4.500 15 4.500 11V9.500C4.500 5 7.500 2 12 2s7.500 3 7.500 7.500V11q0 4 2 7z"/><path d="M9 18.500c0 4.500 6 4.500 6 0"/>',me:'<circle cx="12" cy="12" r="10.200"/><circle class="f" cx="12" cy="9" r="3.400"/><path class="f" d="M5 19.400C6.500 13.700 17.500 13.700 19 19.400A10.200 10.200 0 0 1 5 19.400z"/>'};
const ed=(k,def,tag="span",cls="")=>`<${tag} class="${cls}" data-k="${k}" data-d="${def}" contenteditable="plaintext-only" spellcheck="false"></${tag}>`;
const av=k=>`<button class="xav" data-p="${k}" aria-label="Change photo"></button>`;
more.innerHTML=ed("bio","write your bio here","div").replace("<div ",'<div id="bio" ')+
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
const bset=off=>{bio.classList.toggle("gone",off);try{localStorage.setItem("bio-off",off?"1":"0")}catch(e){}};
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
const draw=()=>{grid.textContent="";s.flist.forEach(i=>{const d=make("div"),a=make("button","xav"),n=make("b"),m=make("small"),k="g"+i;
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
O.slice(0,4).forEach(([k,label,d])=>{if(!s.glance.includes(k))return;const r=document.createElement("div");r.className="gl";r.innerHTML=icon(k,d);
const f=field("gl_"+k,"","");f.setAttribute("aria-label",label);r.append(f);if(k==="rel"){f.style.fontWeight=700;const bold=()=>boldNames(f);f.addEventListener("blur",bold);bold()}fam.before(r)})};
const open=()=>{const w=document.createElement("div");w.id="glsheet";const box=document.createElement("div");w.append(box);
O.forEach(([k,label,d])=>{const p=document.createElement("p"),b=document.createElement("button");b.innerHTML=icon(k,d);b.setAttribute("aria-label",label);
const mark=()=>{const on=s.glance.includes(k);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)};
b.onclick=()=>{s.glance=s.glance.includes(k)?s.glance.filter(v=>v!==k):[...s.glance,k];save();draw();mark()};mark();p.append(b);box.append(p)});
w.onclick=e=>{e.stopPropagation();if(e.target===w)w.remove()};phone.append(w)};
link.style.pointerEvents="auto";link.style.cursor="pointer";link.onclick=e=>{e.stopPropagation();open()};
draw()});

;

addEventListener("load",()=>{const phone=$("phone"),note=$("note");if(!note||!phone.classList.contains("guest"))return;
const mode=note.getAttribute("contenteditable");let timer,x,y,held=false;
const show=()=>{const off=!!s.noteOff;note.classList.toggle("gone",off);phone.classList.toggle("nonote",off);note.setAttribute("contenteditable",off?"false":mode??"plaintext-only")};
const stop=()=>clearTimeout(timer);
note.addEventListener("pointerdown",e=>{stop();held=false;x=e.clientX;y=e.clientY;if(s.noteOff)return;timer=setTimeout(()=>{held=true;note.blur();s.noteOff=1;save();show()},600)});
note.addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()});
["pointerup","pointercancel","pointerleave"].forEach(k=>note.addEventListener(k,stop));
note.addEventListener("contextmenu",e=>e.preventDefault());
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
d.innerHTML='<img src="data:image/png;base64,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