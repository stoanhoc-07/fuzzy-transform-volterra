/* Orthographic mesh viewer. All coordinates and heights are evaluated locally. */
(() => {
"use strict";
const clamp=(x,l,r)=>Math.max(l,Math.min(r,x));
const lin=(x,N,f)=>{let i=Math.min(N-1,Math.floor(N*x)),p=x*N-i;return (1-p)*f(i)+p*f(i+1)};
const sub=["₀","₁","₂","₃","₄","₅","₆","₇","₈","₉"];
const ix=i=>String(i).split("").map(x=>sub[x]).join("");
for(const host of document.querySelectorAll("[data-surface]")){
 const kind=host.dataset.surface, hats=kind==="basis", tensor=kind==="tensor";
 const modes=hats?["Nón tích","Bốn nón trên ô","Tổng bốn nón"]:tensor?["Sai số tuyệt đối","Mặt tái tạo","Hàm gốc"]:["Nội suy và hàm gốc","Hàm gốc","Nội suy","Sai số tuyệt đối"];
 host.innerHTML='<strong>'+({basis:"H5.1 · Mặt tích Aᵢ(t) Bⱼ(s)",bilinear:"H3.3 · sin(t) cos(s)",tensor:"Sai số tái tạo · t² + s²"})[kind]+'</strong><div class="knobs"></div><canvas tabindex="0" role="img" aria-label="Đồ thị không gian. Dùng phím mũi tên để xoay, phím cộng hoặc trừ để thu phóng."></canvas><output aria-live="polite"></output><small>Kéo để xoay · Cuộn hoặc chụm hai ngón để thu phóng · Nháy đúp để khôi phục góc nhìn</small>';
 const panel=host.querySelector(".knobs"),cv=host.querySelector("canvas"),ctx=cv.getContext("2d"),out=host.querySelector("output");
 function control(label,min,max,val,step=1){
  const wrap=document.createElement("label");
  wrap.innerHTML="<span></span>"+(min===null?"<select>"+modes.map(m=>"<option>"+m+"</option>").join("")+"</select>":'<input type="range">');
  const el=wrap.lastElementChild;
  if(min!==null)Object.assign(el,{min,max,step,value:val});
  panel.appendChild(wrap);
  el.update=()=>wrap.firstElementChild.textContent=label+(min===null?"":" = "+el.value);
  return el;
 }
 const mode=control("Hiển thị",null),nodes=control("Số nút n",3,13,hats?6:5);
 const I=hats&&control("i",1,6,3),J=hats&&control("j",1,6,3);
 const scale=control("Thu phóng (%)",50,310,100,5);
 const reset=document.createElement("button");reset.type="button";reset.textContent="Đặt lại";panel.append(reset);
 let yaw,pitch,queued=false;
 function home(){yaw=.74;pitch=.58;scale.value=100;mark()}
 reset.onclick=()=>{nodes.value=hats?6:5;mode.selectedIndex=0;if(hats)I.value=J.value=3;home()};
 function mark(){if(!queued){queued=true;requestAnimationFrame(paint)}}
 function paint(){
  queued=false;
  const N=+nodes.value-1,m=mode.selectedIndex,local=hats&&m>0;
  if(hats)I.max=J.max=local?N:N+1;
  for(const ctl of panel.querySelectorAll("input,select"))ctl.update();
  const i=hats?I.value-1:0,j=hats?J.value-1:0;
  const w=cv.clientWidth,H=cv.clientHeight,dpr=Math.min(2,devicePixelRatio||1);
  if(!w||!H)return;
  cv.width=w*dpr;cv.height=H*dpr;ctx.scale(dpr,dpr);
  const c=Math.cos(yaw),s=Math.sin(yaw),p=Math.sin(pitch),q=Math.cos(pitch);
  const u=Math.min(w*.59,H*.66)*scale.value/100;
  function proj(x,y,z){
    const a=x-.5,b=y-.5,r=a*s+b*c;
    return [w/2+u*(a*c-b*s),H/2-u*(p*r+q*(z-.5)*.72),-q*r+p*(z-.5)*.72];
  }
  function path(points,color,width,fill){
    ctx.beginPath();for(const a of points)ctx.lineTo(a[0],a[1]);
    if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
    if(color){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
  }
  const orig=(x,y)=>tensor?x*x+y*y:Math.sin(x)*Math.cos(y);
  const coeff=k=>{const x=k/N;return x*x+2*x*(k===0?1:k===N?-1:0)/(3*N)+1/(6*N*N)};
  const approx=(x,y)=>tensor?lin(x,N,coeff)+lin(y,N,coeff):lin(x,N,k=>Math.sin(k/N))*lin(y,N,k=>Math.cos(k/N));
  const err=(x,y)=>Math.abs(orig(x,y)-approx(x,y));
  const errmode=tensor?m===0:m===3;
  const layers=local&&m===1?4:1,div=local?16:N*Math.ceil(32/N);
  function zval(a,b,k){
    if(local)return m===2?1:(k%2?a:1-a)*(k>=2?b:1-b);
    if(hats)return Math.max(0,1-Math.abs(a*N-i))*Math.max(0,1-Math.abs(b*N-j));
    return errmode?err(a,b):m===(tensor?1:2)?approx(a,b):orig(a,b);
  }
  let top=hats?1:0,meshes=[];
  for(let k=0;k<layers;k++){
   const grid=[];
   for(let row=0;row<=div;row++){
    let vs=[];
    for(let col=0;col<=div;col++){
      let z=zval(row/div,col/div,k);vs.push(z);top=Math.max(top,z)
    }grid.push(vs);
   }meshes.push(grid);
  }
  const tile=[],colors=[175,24,218,318],zero=proj(0,0,0);
  for(let a=0;a<=1.001;a+=.25){
   path([proj(a,0,0),proj(a,1,0)],"#c4d5d6",.8);
   path([proj(0,a,0),proj(1,a,0)],"#c4d5d6",.8);
  }
  for(const [k,grid] of meshes.entries()){
   const pts=grid.map((row,a)=>row.map((z,b)=>proj(a/div,b/div,z/top)));
   for(let a=0;a<div;a++)for(let b=0;b<div;b++){
    const pts4=[pts[a][b],pts[a+1][b],pts[a+1][b+1],pts[a][b+1]];
    const z=(grid[a][b]+grid[a+1][b+1]+grid[a][b+1]+grid[a+1][b])/(4*top);
    const hue=local?colors[k]:(errmode?49-35*z:201-38*z);
    tile.push([pts4,pts4.reduce((r,P)=>r+P[2],0), "hsla("+hue+",56%,"+(92-57*z)+"%,"+(layers>1?.70:.97)+")"]);
   }
  }
  tile.sort((a,b)=>a[1]-b[1]);
  for(const [face,,color] of tile)path(face,"rgba(11,54,72,.25)",.5,color);
  if(kind==="bilinear"&&m===0){
   for(let a=0;a<=N;a++)for(const flip of [true,false]){
    const pts=[];
    for(let b=0;b<=N;b++){
      let x=(flip?a:b)/N,y=(flip?b:a)/N;
      pts.push(proj(x,y,approx(x,y)/top));
    }path(pts,"#b33f19",1.7);
   }
  }
  ctx.font="bold 13px Segoe UI, sans-serif";ctx.textAlign="center";
  for(const [a,b,z,label] of [[1,0,0,"t"],[0,1,0,"s"],[0,0,1,"z"]]){
    path([zero,proj(a,b,z)],"#214054",1.6);
    for(const step of [.25,.5,.75]){
      const [xx,yy]=proj(step*a,step*b,step*z);
      ctx.beginPath();ctx.arc(xx,yy,2,0,Math.PI*2);ctx.fillStyle="#214054";ctx.fill();
    }
    const [x,y]=proj(1.09*a,1.09*b,1.09*z);
    ctx.strokeStyle="#ffffff";ctx.lineWidth=4;ctx.strokeText(label,x,y);ctx.fillStyle="#163247";ctx.fillText(label,x,y);
  }
  out.textContent=local?"Ô ["+i+"/"+N+", "+(i+1)+"/"+N+"] × ["+j+"/"+N+", "+(j+1)+"/"+N+"]. Tại tâm, mỗi nón bằng ¼ và tổng bằng 1.":hats?"A"+ix(i+1)+"B"+ix(j+1)+" · Đỉnh ("+i+"/"+N+", "+j+"/"+N+") · Tích phân = "+((i===0||i===N?.5:1)*(j===0||j===N?.5:1)/N**2).toPrecision(5):"Trục z từ 0 đến "+top.toPrecision(5)+" (max trên lưới vẽ)"+(kind==="bilinear"&&m===0?". Lưới cam nối các mẫu, mặt xanh là hàm gốc.":".")+" Bước h = 1/"+N+".";
 }
 const pointers=new Map();
 const dist=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e)};
 cv.onpointermove=e=>{
   if(!pointers.has(e.pointerId))return;
   const last=pointers.get(e.pointerId),old=pointers.size===2?dist():0;
   pointers.set(e.pointerId,e);
   if(pointers.size===1){yaw+=(e.x-last.x)/95;pitch=clamp(pitch+(e.y-last.y)/100,-1.52,1.52)}
   else if(old>0)scale.value=+scale.value*dist()/old;
   mark()
 };
 cv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=e=>pointers.delete(e.pointerId);
 cv.addEventListener("wheel",e=>{e.preventDefault();scale.value=+scale.value-Math.sign(e.deltaY)*10;mark()},{passive:false});
 cv.ondblclick=home;
 cv.onkeydown=e=>{
   if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","=","-","0"].includes(e.key))return;
   e.preventDefault();if(e.key==="0")return home();
   if(e.key.startsWith("Arrow")){yaw+=e.key==="ArrowLeft"?-.13:e.key==="ArrowRight"?.13:0;pitch=clamp(pitch+(e.key==="ArrowUp"?.1:e.key==="ArrowDown"?-.1:0),-1.52,1.52)}
   else scale.value=+scale.value+(e.key==="-"?-10:10);
   mark();
 };
 panel.oninput=mark;new ResizeObserver(mark).observe(cv);home()
}
})();
