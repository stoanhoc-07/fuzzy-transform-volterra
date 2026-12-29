(() => {
"use strict";
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)), fmt=x=>Number(x.toPrecision(5)).toString();
const teal="#00695e",rust="#ad4228",blue="#365a98",grey="#a1b5bd";
const titles=["","Đo dao động của t²","Cố định hàm hay thay hàm theo h?","Dây cung và sai số","Từ nón đến trung bình","Sai số tuyệt đối trên hình vuông","Lịch sử và lặp Picard","Tra một phần tử ma trận","Thế tiến với g(t) = t, k = 1","Số điểm Gauss và chi phí","Sai số trên lưới lồng nhau"];
const spec=[[],[["Độ dài d",.05,.95,.25,.05],["Vị trí tương đối",0,1,.5,.05]],
[["Bước h",.01,1,.25,.01]],[["Số nút n",2,17,4]],
[["Số nút n",3,17,5],["Nút i",1,5,1],["Điểm t",0,1,.12,.01],["Hàm",["t²","t"]],["Hiển thị",["Giá trị","Sai số"]]],
[["Nút trục t",3,12,5],["Nút trục s",3,12,5],["Ô i",1,4,1],["Ô j",1,4,2],["Hàm",["t − s","t² + s²","ts"]]],
[["Thời điểm t",0,1,.75,.05],["Bước m",0,9,2],["λ",0,3,2,.25]],
[["Số nút n",3,11,5],["Hàng i",1,5,2],["Cột j",1,5,3],["Ma trận",["P","K","M"]]],
[["Số nút n",3,21,5],["Hàng cuối",1,5,4],["λ",-2,4,1,.25]],
[["Số nút n",3,201,41],["Gauss q",1,6,3]],
[["Bài toán",["E2","E3","E4","linear","square"]],["Cách tính",["F","ends","sample"]],["Số lưới",2,6,6]]];
for(const el of document.querySelectorAll(".lab[data-lab]")){
 const id=+el.dataset.lab, defs=spec[id];
 const form=document.createElement("div");
 form.innerHTML="<strong>"+titles[id]+"</strong>"+defs.map(([name,l,r,v,d])=>"<label><span>"+name+"</span>"+(Array.isArray(l)?"<select>"+l.map(x=>"<option>"+x+"</option>").join("")+"</select>":'<input type="range" min="'+l+'" max="'+r+'" step="'+(d||1)+'" value="'+v+'">')+"</label>").join("")+' <button type="button">Đặt lại</button>';
 const controls=[...form.querySelectorAll("input,select")],out=document.createElement("output"),box=document.createElement("div");
 out.setAttribute("aria-live","polite");
 el.replaceChildren(form,box,out);
 const draw=()=>{
 const cap=(i,m)=>controls[i].max=m;
 const N=+controls[0].value;
 if(id===4||id===7||id===8)cap(1,N);
 if(id===7)cap(2,N);
 if(id===5){cap(2,N-1);cap(3,+controls[1].value-1)}
 let v=controls.map((e,i)=>{
   if(e.tagName==="SELECT")return e.selectedIndex;
   e.previousSibling.textContent=defs[i][0]+" = "+e.value;
   return +e.value;
 });
 let [n,b,c,d,e]=v,h=1/(n-1),s="",note="",H=294;
 const X=t=>56+476*t,Y=y=>247-209*y;
 const line=(x,y,x1,y1,col=grey,dash="",w=1.4)=>s+='<path d="M'+x+' '+y+'L'+x1+' '+y1+'" stroke="'+col+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
 const txt=(x,y,t,align="start")=>s+='<text x="'+x+'" y="'+y+'" text-anchor="'+align+'">'+t+'</text>';
 const rect=(x,y,w,h,color,stroke="none")=>s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'" stroke="'+stroke+'"/>';
 const dot=(x,y,col=teal)=>s+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+col+'"/>';
 const path=(points,col,dash="",fill="none")=>s+='<polyline fill="'+fill+'" stroke="'+col+'" stroke-linejoin="round" stroke-width="2.8" stroke-dasharray="'+dash+'" points="'+points.map(p=>p.join(",")).join(" ")+'"/>';
 function axes(y="f",top="1",x="t",right="1"){
  line(X(0),Y(1),X(0),Y(0));line(X(0),Y(0),X(1),Y(0));
  txt(46,44,top,"end");txt(46,252,id===10?"−9":"0","end");txt(531,269,right,"end");txt(295,274,x,"middle");txt(55,23,y);
 }
 const curve=(f,col=teal,dash="",l=0,r=1)=>path(seq(401,i=>{let x=l+(r-l)*i/400;return [X(x),Y(f(x))]}),col,dash);
 const mom=(i,n)=>i===0?1/(3*(n-1)):i===n-1?-1/(3*(n-1)):0;
 const F=(i,n,sq=false)=>{let z=i/(n-1),m=mom(i,n);return sq?z*z+2*z*m+1/(6*(n-1)**2):z+m};
 const interp=(x,n,f)=>{let u=x*(n-1),i=Math.min(n-2,Math.floor(u));return (1-u+i)*f(i)+(u-i)*f(i+1)};
 const hat=(x,i)=>Math.max(0,1-Math.abs(x/h-i));
 const p=(i,j)=>i>j||!j?0:i===j||!i?h/2:h;
 if(id===1){
  let a=b*(1-n),z=a+n;rect(X(a),Y(1),476*n,209,"#d9ede9");axes("t²");curve(x=>x*x);curve(x=>2*a*x-a*a,rust,"7 4",a,z);
  for(let t of [a,z])dot(X(t),Y(t*t));
  note="Cửa sổ ["+fmt(a)+", "+fmt(z)+"]. Dao động "+fmt(z*z-a*a)+", lớn nhất "+fmt(2*n-n*n)+". Nét đứt là tiếp tuyến trái. Phần dư tại đầu phải bằng "+fmt(n*n)+".";
 }
 if(id===2){
  rect(X(0),Y(1),476,209,"#e5f2ee");axes("f(t)");curve(x=>x);curve(x=>Math.min(x/n,1),rust,"7 4");line(X(n),Y(0),X(n),Y(1),blue,"3 4");
  note="Trên miền 0 ≤ f ≤ 1, nét liền f(t) = t cho Dₕf = "+fmt(n)+". Nét đứt fₕ cho Dₕfₕ = 1.";
 }
 if(id===3||id===4){
  const sq=id===3||!d,fn=x=>sq?x*x:x, pi=x=>interp(x,n,i=>fn(i*h)),q=x=>interp(x,n,i=>F(i,n,sq)),i=b-1;
  if(!e){
   axes("f(t)");
   if(id===4){
    path(seq(401,k=>[X(k/400),Y(fn(k/400)*hat(k/400,i))]),"#80b7b1","","#cce8de");
    for(let j=0;j<n;j++)curve(x=>hat(x,j),j===i?blue:"#ccd8d8",j===i?"3 4":"");
   }
   curve(fn);curve(pi,rust,"9 5");
   if(id===4){curve(q,"#672e86","12 3 2 3");dot(X(c),Y(q(c)),"#672e86")}
   for(let j=0;j<n;j++)dot(X(j*h),Y(fn(j*h)));
  }else{
   let max=h;axes("|sai số|",fmt(max));curve(x=>Math.abs(fn(x)-pi(x))/max,rust,"8 4");curve(x=>Math.abs(fn(x)-q(x))/max,"#672e86","12 3 2 3");
  }
  note=id===3?"Liền là t², đứt là nội suy. Sai số giữa ô bằng "+fmt(h*h/4)+".":"Liền là f, đứt là Π, gạch chấm là Q. Vùng tô có diện tích ∫fAᵢ = "+fmt(F(i,n,sq)*h*(i===0||i===n-1 ? .5 : 1))+". f(tᵢ) = "+fmt(fn(i*h))+", Fᵢ = "+fmt(F(i,n,sq))+". Tại t, f = "+fmt(fn(c))+", Π = "+fmt(pi(c))+", Q = "+fmt(q(c))+".";
 }
 if(id===4&&e)note="Sai số tuyệt đối của Π (đứt) và Q (gạch chấm). Tại t là "+fmt(Math.abs(c**(d?1:2)-interp(c,n,i=>(i*h)**(d?1:2))))+" và "+fmt(Math.abs(c**(d?1:2)-interp(c,n,i=>F(i,n,!d))))+".";
 if(id===5){
  const fun=(x,y)=>[x-y,x*x+y*y,x*y][e],K=(i,j)=>e===1?F(i,n,true)+F(j,b,true):fun(F(i,n),F(j,b));
  const Q=(x,y)=>interp(x,n,i=>interp(y,b,j=>K(i,j)));
  let scale=1/(n-1)+1/(b-1);
  const shade=z=>"hsl(174 55% "+(96-69*Math.min(1,z))+"%)";
  for(let i=0;i<50;i++)for(let j=0;j<50;j++){
   let x=(i+.5)/50,y=(j+.5)/50;
   rect(48+4.4*i,250-4.4*(j+1),4.6,4.6,shade(Math.abs(fun(x,y)-Q(x,y))/scale));
  }
  for(let i=0;i<n;i++)line(48+i*220*h,30,48+i*220*h,250,grey);
  for(let j=0;j<b;j++)line(48,250-j*220/(b-1),268,250-j*220/(b-1),grey);
  rect(48+(c-1)*220*h,250-d*220/(b-1),220*h,220/(b-1),"none",rust);
  txt(28,29,"s");txt(23,257,"0");txt(264,272,"t");txt(305,45,"Bốn hệ số tại đỉnh");
  for(let j of [d,d-1])for(let i of [c-1,c])txt(306+(i-c+1)*125,93+(d-j)*48,fmt(K(i,j)));
  txt(306,181,"|f − Q|");for(let i=0;i<100;i++)rect(306+2*i,196,2.2,14,shade(i/100));
  txt(306,238,"0");txt(506,238,fmt(scale),"end");
  let x=(c-.5)*h,y=(d-.5)/(b-1);
  note="Hàng trên ứng với s lớn hơn. Tâm ô có f = "+fmt(fun(x,y))+", Q = "+fmt(Q(x,y))+", sai số "+fmt(Math.abs(fun(x,y)-Q(x,y)))+".";
 }
 if(id===6){
  const pic=x=>{let a=1,v=1;for(let j=1;j<=b;j++){a*=c*x/j;v+=a}return v};
  rect(40,43,194,194,"#dfe7ef");path([[40,237],[234,237],[234,43],[40,237]],teal,"","#c2e2d9");
  line(40+n*194,237,40+n*194,237-n*194,rust,"",4);
  txt(20,40,"s");txt(235,260,"t");txt(40,266,"0 ≤ s ≤ t ≤ 1");
  let scale=Math.exp(c);
  for(let [f,col,D] of [[x=>Math.exp(c*x),teal,""],[pic,rust,"8 5"]])path(seq(121,i=>[305+i*1.8,237-194*f(i/120)/scale]),col,D);
  line(305,237,521,237);line(305,237,305,43);txt(309,27,"u(t)");txt(524,261,"t");dot(305+216*n,237-194*pic(n)/scale,rust);
  note="Chữ nhật là miền Fredholm, tam giác là miền Volterra. Đoạn đứng dài "+fmt(n)+". Lặp Picard (đứt) = "+fmt(pic(n))+", nghiệm mũ (liền) = "+fmt(Math.exp(c*n))+".";
 }
 if(id===7){
  let i=b-1,j=c-1,fi=d===2?j:i,fj=d===2?i:j;
  const K=(i,j)=>F(i,n)-F(j,n),val=(i,j)=>[p(i,j),K(i,j),p(j,i)*K(i,j)][d];
  const pr=x=>{let z=x-fi*h;return fi===0?h/2-Math.max(h-x,0)**2/(2*h):z<=0?Math.max(z+h,0)**2/(2*h):h-Math.max(h-z,0)**2/(2*h)};
  const graph=(f,col,D="",r=1,fill="none")=>path(seq(241,k=>[28+228*k*r/240,235-174*f(k*r/240)]),col,D,fill);
  line(28,235,256,235);line(28,235,28,61);
  path([[28,235],...seq(241,k=>[28+228*k*fj*h/240,235-174*hat(k*fj*h/240,fi)]),[28+228*fj*h,235]],"#a6d8cd","","#a6d8cd");
  graph(x=>hat(x,fi),teal);graph(x=>pr(x)/h,blue);graph(x=>interp(x,n,k=>p(fi,k))/h,rust,"8 4");
  txt(24,36,"A và VA / h");txt(252,260,"s");txt(302,34,["P","K","M"][d]+"   ·   cột "+c);
  let w=213/n;
  for(let a=0;a<n;a++)for(let l=0;l<n;l++){
   let value=val(a,l),x=305+w*l,y=47+w*a;
   rect(x,y,w-1,w-1,value===0?"#e5ecef":value<0?"#e8b4a3":"#6eb4a8");
   if(n<=5)txt(x+w/2,y+w/2+5,fmt(+value.toFixed(2)),"middle");
  }
  rect(305+j*w,47+i*w,w-1,w-1,"none","#092134");
  line(287,47+(i+.5)*w,302,47+(i+.5)*w,rust,"",4);
  note="Ô chọn = "+fmt(val(i,j))+". Diện tích p("+ (fi+1)+", "+(fj+1)+") = "+fmt(p(fi,fj))+". Đường tăng liền là VA/h, đứt là nội suy. Với M dùng P chuyển vị. Số trong ô được làm tròn.";
 }
 if(id===8){
  const t=seq(n,i=>i*h),g=t.map((x,i)=>F(i,n)),u=x=>c?Math.expm1(c*x)/c:x,U=[],exact=t.map(u);
  let den=1-c*h/2;
  if(!den){txt(45,140,"Hàng 2 có đường chéo bằng 0.");note="Không thể thế tiến khi λh/2 = 1."}
  else{
   const sum=(a,i)=>a.slice(0,i).reduce((v,x,j)=>v+p(j,i)*x,0);
   for(let i=0;i<b;i++)U.push((g[i]+c*sum(U,i))/(i?den:1));
   const m=Math.max(1,...U.map(Math.abs),...exact),i=b-1;
   axes("u",fmt(m));curve(x=>u(x)/m);
   path(U.map((y,j)=>[X(j*h),Y(y/m)]),rust,"6 3");
   U.forEach((y,j)=>dot(X(j*h),Y(y/m),rust));
   let Fexact=t.map((x,j)=>{
    if(!c)return g[j];
    let z=c*h,fac=j===0?2*(Math.expm1(z)-z)/z**2:j===n-1?2*(Math.expm1(-z)+z)/z**2:2*(Math.cosh(z)-1)/z**2;
    return (Math.exp(c*x)*fac-1)/c;
   });
   note="Liền là nghiệm đúng, chấm là các hàng đã giải. Hàng "+b+" cho U = ("+fmt(g[i])+" + "+fmt(c*sum(U,i))+") / "+fmt(i?den:1)+" = "+fmt(U[i])+". Sai số nút "+fmt(Math.abs(exact[i]-U[i]))+", |rᵢ| = "+fmt(Math.abs((i?den:1)*Fexact[i]-c*sum(Fexact,i)-g[i]))+".";
  }
 }
 if(id===9){
  const nodes=[[0],[-.57735,.57735],[-.774597,0,.774597],[-.861136,-.339981,.339981,.861136],[-.90618,-.538469,0,.538469,.90618],[-.93247,-.661209,-.238619,.238619,.661209,.93247]][b-1];
  const weights=[[2],[1,1],[5/9,8/9,5/9],[.347855,.652145,.652145,.347855],[.236927,.478629,.568889,.478629,.236927],[.171324,.360762,.467914,.467914,.360762,.171324]][b-1];
  path([[24,232],[137,56],[250,232]],teal);
  for(let sign of [-1,1])nodes.forEach((z,i)=>{let x=137+sign*56.5*(z+1);line(x,232,x,232-140*weights[i]*(1-z)/4,rust,"",4);dot(x,232,rust)});
  txt(22,33,"Nón và trọng số");txt(26,260,"−h");txt(137,260,"0","middle");txt(245,260,"h");
  line(317,232,527,232);line(317,232,317,47);txt(290,30,"log₁₀ số cặp");txt(410,265,"log₁₀ n");
  let point=x=>[317+86*Math.log10(x),232-26*Math.log10(4*x*x*b*b)];
  path([point(3),point(201)],blue);dot(...point(n),rust);txt(312,240,"0","end");txt(312,58,"7","end");
  note="Số cặp tối đa cho K = "+4*n*n*b*b+". Số tích thế tiến = "+n*(n-1)/2+". Độ dốc log–log của cận chi phí theo n khi q cố định bằng 2.";
 }
 if(id===10){
  let a=window.volterraErrors.filter(x=>x[0]===defs[0][1][n]&&x[1]===defs[1][1][b]).slice(0,c);
  axes("log₁₀ E","0","log₂(1/h)","8,32");txt(56,269,"3,32");
  for(let l of [5,6]){
   let points=a.map((r,i)=>[X(i/5),38-209*Math.log10(+r[l])/9]);
   path(points,l===5?teal:rust,l===5?"":"8 4");points.forEach(z=>dot(...z,l===5?teal:rust));
  }
  let order=l=>fmt(Math.log2(a[c-2][l]/a[c-1][l]));
  note="Tới n = "+a[c-1][2]+". Bậc quan sát cuối của E₆₄ (liền) là "+order(5)+", ở nút trong (đứt) là "+order(6)+".";
 }
 box.innerHTML='<svg viewBox="0 0 560 '+H+'" role="img" xmlns="http://www.w3.org/2000/svg" aria-label="'+titles[id]+'">'+s+'</svg>';
 out.textContent=note;
 };
 form.addEventListener("input",draw);
 form.querySelector("button").onclick=()=>{controls.forEach((x,i)=>{if(x.tagName==="SELECT")x.selectedIndex=0;else{x.max=defs[i][2];x.value=defs[i][3]}});draw()};
 draw();
}
})();
