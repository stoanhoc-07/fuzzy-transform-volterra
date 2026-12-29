/* Every chart is evaluated from the parameters in the adjacent theorem. */
(()=>{
"use strict";
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)),fmt=x=>Number(x.toPrecision(5)).toString().replace(".",",");
const h=["Số khoảng N",2,32,6,1],a=["Điểm a",0,.4,.1,.05],b=["Điểm b",.6,1,.9,.05],m=["Bậc m",0,9,2,1];
const sets={
 primitive:["Nguyên hàm của nón trái trên đoạn đầu",["Số đoạn N",2,50,10,1],["Vị trí θ",0,1,.5,.01],["Đơn vị",["Giá trị gốc","Chia cho h"]]],
 halving:["Chia đôi h và so sánh sai số",["Sai số E(h)",["h²","h³","h² (2 + cos(π log₂ h))"]],["Chỉ số j",0,9,0,1]],
 boundary:["Sai số có dấu tại hai biên",["Số đoạn N",2,40,4,1],["Điểm quan sát",["Cố định ở 1/8","Di động ở h/2","Di động ở 1 − h/2","Tự chọn"]],["Điểm tự chọn",0,1,.5,.005]],
 threshold:["Ngưỡng của tỉ số 1000/n",["Tỉ lệ ε",["1 %","3 %","5 %","10 %"]],["Yêu cầu",["Nhỏ hơn","Nhiều nhất"]],["Vị trí j",0,6,3,1]],
 tolerance:["P4 · Lưới đầu đạt dung sai",["r = −log₁₀ δ",1,4,2,.25]],
 cooling:["Cân bằng nhiệt và nghiệm Volterra",["H (W/K)",0,4,2,.1],["Công suất P (W)",0,10,0,1],["Thời điểm t (giây)",0,600,300,5],["Số đoạn N",2,60,2,1]],
 renewal:["Tích phân lịch sử của các nhóm thiết bị",["Tỉ lệ thay p",0,1,.6,.05],["μ (mỗi tháng)",.1,1,.5,.05],["Thời điểm t (tháng)",0,12,5,.25]],
 auxiliary:["Hai lượt dùng Rolle",["Điểm x",.05,.95,.25,.05],["Đồ thị",["H","Đạo hàm H′","Đạo hàm H″"]]],
 uniform:["Tìm một δ chung",["Hàm",["√t","t²"]],["ε",.1,.9,.4,.05],["Vị trí cửa sổ",0,1,.5,.01]],
 rolle:["Từ hai nghiệm đến tiếp tuyến ngang",["Hàm",["(t − a)(t − b)","|t − c|, c là trung điểm","sin(2πx), x = (t − a)/(b − a)"]],a,b],
 mean:["Dây cung và tiếp tuyến song song",a,b,["Hàm",["t²","t³","exp(t)"]]],
 taylor:["Xấp xỉ exp(t) tại 0",m,["Điểm t",.1,1,.8,.01]],
 contraction:["Tiến dần đến điểm bất động",["Hệ số co q",-.95,.95,-.7,.05],["Số bước m",1,16,6,1]],
 neumann:["Chuỗi hình học và nghiệm điểm bất động",["Hệ số q",-.95,.95,.6,.05],["Số bước m",0,20,5,1]],
 trap:["Diện tích giữa dây cung và đồ thị",h,["Hàm",["t²","exp(t)","|t − c|"]],["Điểm gấp c",.01,.99,.37,.01]],
 gauss:["Độ chính xác trên [0,1]",["Số điểm q",1,6,2,1],["Bậc r của tʳ",0,14,4,1]],
 fuzzy:["Sai lệch tại nút trong và biên",h,["Hàm",["t²","t","1 − cos(2πt)"]],["Đại lượng",["Sai số tuyệt đối","f và Qₕ f"]]],
 kernel:["Một hàm thử trong quả cầu đơn vị",h,["Hạt nhân",["t − s, f = 1","1, f = min(s/h, 1)"]]],
 stability:["So sánh nghịch đảo từng khối",["Số khoảng N",2,30,8,1],["λ ≥ 0",0,5,2,.1],["Cấp khối m",1,9,7,1]],
 convergence:["Sai số và phần dư trên cùng hệ",h,["Nguồn",["g = t","g = 1"]],["λ",.1,1.8,1,.1]],
 perturb:["Độ nhạy của phép chia",["Hệ số B",.1,1,.4,.05],["Nhiễu δB",-.09,.09,-.05,.005],["Nhiễu δG",-.1,.1,.02,.01]],
 order:["Sai số của bậc đo",["Bậc p",1,3,2,.5],["Hệ số c",-.9,3,.5,.1],["Mức nhiễu 10ᵃ", -12,-2,-7,1]],
 samples:["Biến đổi F trên năm số đo",...seq(5,i=>["y"+["₀","₁","₂","₃","₄"][i],0,12,[2,5,8,5,0][i],1]),["Điểm t",0,4,1.5,.05]]
};
const teal="#006d65",orange="#b94415",blue="#3453a0";
const choose=(t,N,f)=>{let i=Math.min(N-1,Math.floor(N*t)),p=N*t-i;return (1-p)*f(i)+p*f(i+1)};
function gauss(q){
 const poly=z=>{let a=1,b=z;for(let k=2;k<=q;k++)[a,b]=[b,((2*k-1)*z*b-(k-1)*a)/k];return [b,q*(a-z*b)/(1-z*z)]};
 return seq(q,i=>{let z=Math.cos(Math.PI*(i+.75)/(q+.5));for(let j=0;j<10;j++){let [v,d]=poly(z);z-=v/d}return [(1+z)/2,1/((1-z*z)*poly(z)[1]**2)]});
}
for(const el of document.querySelectorAll("[data-demo]")){
 const key=el.dataset.demo,[title,...spec]=sets[key];
 el.innerHTML="<strong>"+title+'</strong><div class="knobs"></div><div class="curves"></div><output aria-live="polite"></output>';
 const panel=el.querySelector(".knobs"),chart=el.querySelector(".curves"),out=el.querySelector("output");
 const controls=spec.map(([name,min,max,val,step])=>{
  const l=document.createElement("label");l.innerHTML="<span>"+name+"</span>"+(Array.isArray(min)?"<select>"+min.map(x=>"<option>"+x+"</option>").join("")+"</select>":'<input type="range">');
  const c=l.lastChild;if(!Array.isArray(min))Object.assign(c,{min,max,step,value:val});panel.append(l);return c;
 });
 const reset=document.createElement("button");reset.type="button";reset.textContent="Đặt lại";panel.append(reset);
 function draw(){
  if(key==="stability")controls[2].max=1+(+controls[0].value);
  let vals=controls.map((el,i)=>{if(el.tagName==="SELECT")return el.selectedIndex;el.previousSibling.textContent=spec[i][0]+" = "+fmt(+el.value);return +el.value});
  const [r,s,t]=vals,N=r,H=1/N,lines=[],dots=[];let note="",axis=key==="auxiliary"?"y":"t",xmax=1;
  const line=(name,f,n=240,col=teal,dash="",x0=0,x1=xmax)=>lines.push({name,col,dash,pts:seq(n+1,i=>{let x=x0+(x1-x0)*i/n;return [x,f(x,i)]})});
  const dot=(x,y,col=orange)=>dots.push([x,y,col]);
  if(key==="primitive"){
   const scale=t?1:H,phi=u=>scale*u*(1-u/2),interp=u=>scale*u/2;
   const gap=scale*s*(1-s)/2,mean=scale/4;
   axis="θ   ·   x = θh";
   line("Nguyên hàm",phi,120,teal);
   line("Nội suy",interp,1,orange,"6 3");
   dot(0,mean,blue);dot(s,phi(s),teal);dot(s,interp(s),orange);
   Object.assign(el.dataset,{mean,maximum:scale/8,gap});
   note="h = 1/"+N+". "+(t?"Đã chia các tung độ và sai số cho h. ":"")+
    "Độ lệch hệ số đầu = "+fmt(mean)+". Sai số nội suy tại θ = "+fmt(s)+
    " là "+fmt(gap)+". Sai số nội suy lớn nhất = "+fmt(scale/8)+".";
  }
  if(key==="halving"){
   const a=j=>r===0?1:r===1?2**(-j):2+(-1)**j;
   const ratio=a(s+1)/(4*a(s));
   xmax=10;axis="j   ·   h = 2⁻ʲ";
   line("E(h) / h²",a,10);
   for(let j=0;j<=10;j++)dot(j,a(j),j===s?orange:j===s+1?blue:teal);
   el.dataset.ratio=ratio;
   note="h = 1/"+(2**s)+". Hệ số ở hai mức là "+fmt(a(s))+" và "+fmt(a(s+1))+". E(h/2) / E(h) = "+fmt(ratio)+".";
  }
  if(key==="boundary"){
   const x=[1/8,H/2,1-H/2,t][s];
   const err=u=>(Math.max(0,H-u)-Math.max(0,u-(1-H)))/3;
   controls[2].disabled=s!==3;
   line("Qₕι(x) − x",err,N);dot(x,err(x));axis="x";
   Object.assign(el.dataset,{err:err(x),sup:H/3,area:H*H/3});
   note="x = "+fmt(x)+". Sai số có dấu = "+fmt(err(x))+". Chuẩn đều = "+fmt(H/3)+". Chuẩn L¹ = "+fmt(H*H/3)+".";
  }
  if(key==="threshold"){
   const percent=[1,3,5,10][r],limit=100000/percent;
   const first=s?Math.ceil(limit):Math.floor(limit)+1;
   const n=first-3+t,error=j=>10000*(100000-percent*(first-3+j))/(first-3+j);
   const ok=s?percent*n>=100000:percent*n>100000;
   xmax=6;axis="j   ·   n = n₀ − 3 + j";
   line("Chênh lệch × 10⁶",error,6);
   for(let j=0;j<=6;j++)dot(j,error(j),j===t?orange:teal);
   Object.assign(el.dataset,{cutoff:first,accepted:ok});
   note="Ngưỡng n₀ = "+first+". Tại n = "+n+", tỉ số bằng "+(100000/n).toFixed(7).replace(".",",")+" % · "+(ok?"đạt":"chưa đạt")+".";
  }
  if(key==="tolerance"){
   // D_N in data/p4_tolerance.csv, in order N = 2, 4, ..., 256.
   const results=[[0.17263553030974785, 0.08333851804446245, 0.04166796284444895, 0.020833657377778904, 0.01041674767777806, 0.005208353586111182, 0.002604171729861129, 0.001302084599131949], [0.10781265905426014, 0.03030533178715446, 0.008148240903514353, 0.0021203863916288853, 0.0005412659588668499, 0.00013678255264654602, 3.4381753474408966e-05, 8.618883853544616e-06]];
   xmax=8;axis="j   ·   N = 2ʲ";
   const delta=10**(-r);
   line("Mức r",()=>r,1,blue,"4 4");
   const summary=results.map((values,i)=>{
    const method=i?"Nyström":"F",color=i?orange:teal;
    const score=values.map(x=>-Math.log10(x));
    line(method+" · −log₁₀ D",(_,j)=>score[j],7,color,i?"7 3":"",1,8);
    score.forEach((y,j)=>dot(j+1,y,color));
    const j=values.findIndex(x=>x<=delta),count=j<0?0:2**(j+1);
    el.dataset[i?"nystrom":"ft"]=count;
    return method+(count?" đạt từ N = "+count+" (n = "+(count+1)+", D ≈ "+fmt(values[j])+")":" chưa đạt trên 8 lưới");
   });
   note="δ = "+fmt(delta)+". "+summary.join(". ")+".";
  }
  if(key==="cooling"){
   // G_i is the exact triangular average of the affine source at every node.
   const [loss,power,time,count]=vals;
   xmax=600;axis="Thời gian (giây)";
   const alpha=loss/600,beta=power/600,step=xmax/count,z=alpha*step;
   const exact=x=>20+(alpha===0?60+beta*x:60*Math.exp(-alpha*x)-beta*Math.expm1(-alpha*x)/alpha);
   const U=[60+beta*step/3];
   let prefix=.5*U[0];
   for(let i=1;i<=count;i++){
    const source=60+beta*step*(i-(i===count?1/3:0));
    U.push((source-z*prefix)/(1+z/2));
    prefix+=U[i];
   }
   const approx=x=>20+choose(x/xmax,count,i=>U[i]);
   line("Nhiệt độ đúng (°C)",exact);
   line("Xấp xỉ F (°C)",(_,i)=>20+U[i],count,orange,"6 3");
   line("Nhiệt độ phòng",()=>20,1,blue,"2 4");
   dot(time,approx(time),orange);dot(time,exact(time),teal);
   const supply=beta*time,drop=80+supply-exact(time);
   note="T("+fmt(time)+") = 80 + "+fmt(supply)+" (cấp nhiệt) − "+fmt(Math.abs(drop)<1e-10?0:drop)+" (tỏa nhiệt) ≈ "+fmt(exact(time))+" °C. Với h = "+fmt(step)+" giây, P24 cho "+fmt(approx(time))+" °C. Sai số tuyệt đối "+fmt(Math.abs(approx(time)-exact(time)))+" °C.";
   if(power>0)note+=" Mức lệch ban đầu do lấy trung bình g là "+fmt(beta*step/3)+" °C.";
   el.dataset.exact=exact(time);el.dataset.approx=approx(time);
  }
  if(key==="renewal"){
   const [p,rate,time]=vals;
   xmax=12;axis="Thời điểm lắp s (tháng)";
   const extra=x=>p===1?4*rate*x:-4*p*Math.expm1(-rate*(1-p)*x)/(1-p);
   const density=x=>p*rate*Math.exp(-rate*(time-x))*(4+extra(x));
   line("Đóng góp trên mỗi tháng quá khứ",density,360,teal,"",0,time);
   dot(time,density(time),orange);
   note="Tại tháng "+fmt(time)+", tốc độ thay thế bằng diện tích tô màu ≈ "+fmt(extra(time))+" thiết bị/tháng. Tổng tốc độ lắp = 4 + "+fmt(extra(time))+" ≈ "+fmt(4+extra(time))+" thiết bị/tháng. Trục đứng đo thiết bị/tháng².";
   el.dataset.extra=extra(time);
  }
  if(key==="auxiliary"){
   const c=(1+r)/3,d=Math.sqrt(1-r+r*r)/3,roots=[[0,r,1],[c-d,c+d],[c]][s];
   line(["H","H′","H″"][s],y=>[y*(y-1)*(y-r),3*y*y-2*(1+r)*y+r,6*y-2*(1+r)][s]);
   roots.forEach(y=>dot(y,0));
   note="Nghiệm trên [0,1] là "+roots.map(fmt).join(" · ")+". α = "+fmt(c-d)+" < ξ = "+fmt(c)+" < β = "+fmt(c+d)+".";
  }
  if(key==="uniform"){
   const f=r?x=>x*x:Math.sqrt,d=r?s/2:s*s,l=t*(1-d);
   line("f",f);line("Cửa sổ",f,50,orange,"5 2",l,l+d);dot(l,f(l));dot(l+d,f(l+d));
   note="δ = "+fmt(d)+" · Dao động tại đây = "+fmt(f(l+d)-f(l))+" · Dao động lớn nhất = "+fmt(r?2*d-d*d:Math.sqrt(d))+". Thử kéo cửa sổ đến cả hai đầu.";
  }
  if(key==="rolle"){
   const c=(s+t)/2,f=x=>r===0?(x-s)*(x-t):r===1?Math.abs(x-c):Math.sin(2*Math.PI*(x-s)/(t-s));
   line("f",f,240,teal,"",s,t);dot(s,f(s),teal);dot(t,f(t),teal);
   if(r===1){dot(c,0);note="Hai giá trị biên bằng nhau. Tại c = "+fmt(c)+", hai đạo hàm một phía là −1 và 1. Không có tiếp tuyến ngang."}
   else{let roots=r?[s+(t-s)/4,t-(t-s)/4]:[c];for(let z of roots){line("Tiếp tuyến",()=>f(z),2,orange,"6 3",z-(t-s)/5,z+(t-s)/5);dot(z,f(z))}
    note="Các điểm có f′ = 0 trong (a,b) là "+roots.map(fmt).join(" và ")+". Rolle chỉ bảo đảm tồn tại ít nhất một điểm."}
  }
  if(key==="mean"){
   const f=[x=>x*x,x=>x**3,Math.exp][t],k=(f(s)-f(r))/(s-r),c=[k/2,Math.sqrt(k/3),Math.log(k)][t];
   line("f",f);line("Dây cung",x=>f(r)+k*(x-r),2,blue,"6 3",r,s);line("Tiếp tuyến",x=>f(c)+k*(x-c),2,orange,"",r,s);dot(c,f(c));
   note="ξ = "+fmt(c)+" · f′(ξ) = "+fmt(k)+" = độ dốc dây cung.";
  }
  if(key==="taylor"){
   const sum=x=>{let z=1,v=1;for(let k=1;k<=r;k++){v*=x/k;z+=v}return z},bound=x=>{let z=Math.E;for(let k=1;k<=r+1;k++)z*=x/k;return z};
   line("Sai số",x=>Math.exp(x)-sum(x));line("Cận Lagrange",bound,240,orange,"6 3");dot(s,Math.exp(s)-sum(s),teal);
   note="Pₘ(t) = "+fmt(sum(s))+" · Sai số = "+fmt(Math.exp(s)-sum(s))+" · Cận = "+fmt(bound(s))+".";
  }
  if(key==="contraction"){
   const fixed=1/(1-r),v=[1];
   for(let i=1;i<=s;i++)v.push(1+r*v[i-1]);
   xmax=s;axis="Lần lặp";line("xₘ",(_,i)=>v[i],s);line("Điểm bất động",()=>fixed,1,orange,"6 3");
   v.forEach((y,i)=>dot(i,y,teal));
   note="xₘ = "+fmt(v[s])+" · Sai số = "+fmt(Math.abs(v[s]-fixed))+" · Cận = "+fmt(Math.abs(r)**(s+1)/(1-Math.abs(r)))+".";
  }
  if(key==="neumann"){
   const f=k=>(1-r**(k+1))/(1-r),v=1/(1-r);
   axis="m";xmax=20;line("Tổng riêng",f,20);line("Điểm bất động",()=>v,1,orange,"6 3");dot(s,f(s));
   note="Sₘ = "+fmt(f(s))+" · Sai số = "+fmt(Math.abs(f(s)-v))+" · Cận đuôi = "+fmt(Math.abs(r)**(s+1)/(1-Math.abs(r)))+". Ở đây x ↦ 1 + qx.";
  }
  if(key==="trap"){
   const f=[x=>x*x,Math.exp,x=>Math.abs(x-t)][s],area=[1/3,Math.E-1,(t*t+(1-t)**2)/2][s];
   const approx=seq(N,i=>(f(i*H)+f((i+1)*H))*H/2).reduce((x,y)=>x+y);
   line("Dây cung trừ hàm",x=>choose(x,N,i=>f(i*H))-f(x),N*16);
   if(s===2)dot(t,choose(t,N,i=>f(i*H)));
   const d=t-Math.floor(t*N)*H;
   note="Tₕ = "+fmt(approx)+" · Sai số diện tích = "+fmt(Math.abs(approx-area))+(s===2?" · d(h−d) = "+fmt(d*(H-d)):" · Cận Peano = "+fmt((s===0?2:Math.E)*H*H/12))+".";
  }
  if(key==="gauss"){
   const pts=gauss(r),f=x=>x**s,q=pts.reduce((v,[x,w])=>v+w*f(x),0),err=Math.abs(q-1/(s+1));
   line("tʳ",f);for(let [x] of pts)dot(x,f(x));
   note="Chấm cam tại các nút Gauss · Q = "+fmt(q)+" · Tích phân = "+fmt(1/(s+1))+" · Sai số = "+(err<2e-15?"< 2·10⁻¹⁵":fmt(err))+" · Bậc chính xác 2q−1 = "+(2*r-1)+".";
  }
  if(key==="fuzzy"){
   const f=[x=>x*x,x=>x,x=>1-Math.cos(2*Math.PI*x)][s],F=i=>{let x=i*H,d=(i===0?1:i===N?-1:0)*H/3;return [x*x+2*x*d+H*H/6,x+d,1-Math.cos(2*Math.PI*x)*(Math.sin(Math.PI*H)/(Math.PI*H))**2][s]};
   const Q=x=>choose(x,N,F),err=x=>Math.abs(Q(x)-f(x)),end=Math.max(err(0),err(1));
   if(t){line("f",f);line("Qₕ f",Q,N,orange,"6 3")}else line("|Qₕ f − f|",err,N*24);
   for(let i=0;i<=N;i++)dot(i/N,t?F(i):err(i/N));
   note="Max ở hai biên = "+fmt(end)+" · Max nút trong = "+fmt(Math.max(...seq(N-1,i=>err((i+1)/N))))+" · Chặn trên miền trong = "+fmt(5*[2,0,4*Math.PI**2][s]*H*H/24)+".";
  }
  if(key==="kernel"){
   const F=i=>i*H+(i===0?H/3:i===N?-H/3:0),G=i=>i===0?1/3:i===1?5/6:1;
   const B=seq(N+1,i=>i===0?0:seq(i+1,j=>H*(j===0||j===i?.5:1)*(s?G(j):F(i)-F(j))).reduce((x,y)=>x+y));
   const exact=x=>s?(x<=H?x*x/(2*H):x-H/2):x*x/2,err=x=>Math.abs(exact(x)-choose(x,N,i=>B[i]));
   line("Sai số trên hàm thử",err,N*16);for(let j=0;j<=N;j++)dot(j/N,err(j/N));
   note=(s?"Tại t = h, sai số bằng h/12 = "+fmt(H/12):"Tại t = 1, sai số bằng h/3 = "+fmt(H/3))+". Đây là cận dưới của chuẩn toán tử.";
  }
  if(key==="stability"){
   const q=s*H/2;axis="Cấp khối";xmax=N+1;
   if(q>=1){note=q===1?"q = 1. Khối cấp từ 2 suy biến.":"q > 1. Không áp dụng cận T4.";line("q",()=>q,1,orange)}
   else{const v=k=>((1+q)/(1-q))**(k-1);
    line("Chuẩn với k = 1",v,N,teal,"",1);line("Cận T4",k=>v(k)/(1-q),N,orange,"6 3",1);dot(t,v(t));
    note="q = "+fmt(q)+" · Chuẩn nghịch đảo khối = "+fmt(v(t))+" · Cận T4 = "+fmt(v(t)/(1-q))+"."}
  }
  if(key==="convergence"){
   const u=x=>s?Math.exp(t*x):Math.expm1(t*x)/t,U=[],G=i=>s?1:i*H+(i===0?H/3:i===N?-H/3:0);
   const sum=(v,i)=>seq(i,j=>v[j]*H*(j?1:.5)).reduce((a,b)=>a+b,0);
   const F=seq(N+1,i=>{
    const z=t*H,fac=i===0?2*(Math.expm1(z)-z)/z**2:i===N?2*(Math.expm1(-z)+z)/z**2:2*(Math.cosh(z)-1)/z**2;
    const v=Math.exp(t*i*H)*fac;return s?v:(v-1)/t
   });
   for(let i=0;i<=N;i++)U.push((G(i)+t*sum(U,i))/(i?1-t*H/2:1));
   const res=F.map((v,i)=>Math.abs(v*(i?1-t*H/2:1)-t*sum(F,i)-G(i)));
   const err=x=>Math.abs(u(x)-choose(x,N,i=>U[i]));
   line("Sai số hàm",err,N*32);line("|rᵢ| tại nút",(_,i)=>res[i],N,orange,"5 4");
   note="Sai số lớn nhất trên lưới vẽ = "+fmt(Math.max(...lines[0].pts.map(p=>p[1])))+" · Chuẩn phần dư = "+fmt(Math.max(...res))+" · U₁ = "+fmt(U[0])+".";
  }
  if(key==="perturb"){
   const err=z=>Math.abs((1+z*t)/(r+z*s)-1/r),bound=z=>z*(Math.abs(t)+Math.abs(s)/r)/(r-z*Math.abs(s));
   axis="Tỉ lệ nhiễu";line("Sai số nghiệm",err);line("Cận nhiễu",bound,120,orange,"6 3");
   note="U = "+fmt(1/r)+" · Û = "+fmt((1+t)/(r+s))+" · Sai số = "+fmt(err(1))+" · Cận = "+fmt(bound(1))+".";
  }
  if(key==="order"){
   const err=k=>2**(-k*r)*(1+s*2**(-k))+10**t;
   axis="k, N = 2ᵏ";xmax=16;line("Bậc đo",k=>Math.log2(err(k)/err(k+1)),15,teal,"",1);line("p",()=>r,1,orange,"6 3",1);
   note="E(h) = hᵖ(1 + ch) + 10ᵃ. Bậc ở k = 16 là "+fmt(Math.log2(err(16)/err(17)))+". Thành phần không đổi làm bậc quan sát giảm về 0.";
  }
  if(key==="samples"){
   const y=vals.slice(0,5),x=vals[5],F=y.map((v,i)=>i===0?(2*v+y[1])/3:i===4?(2*v+y[3])/3:(y[i-1]+4*v+y[i+1])/6);
   xmax=4;line("Dữ liệu nối đoạn",(_,i)=>y[i],4);line("Tái tạo F",(_,i)=>F[i],4,orange,"6 3");
   F.forEach((v,i)=>dot(i,v));let Q=choose(x/4,4,i=>F[i]);dot(x,Q,blue);
   note="F = ("+F.map(fmt).join(" · ")+") · Q tại t = "+fmt(x)+" bằng "+fmt(Q)+".";
  }
  const ys=lines.flatMap(l=>l.pts.map(p=>p[1])).concat(dots.map(p=>p[1])),lo=Math.min(0,...ys),hi=Math.max(...ys),D=hi-lo||1;
  const X=x=>68+420*x/xmax,Y=y=>209-180*(y-lo)/D;
  const text=(x,y,v,k="middle")=>'<text x="'+x+'" y="'+y+'" text-anchor="'+k+'">'+v+'</text>';
  let art="";
  for(let j=0;j<=3;j++){
   let y=lo+j*D/3;
   art+='<path stroke="#d5e3e5" d="M68 '+Y(y)+'H488"/>'+text(61,Y(y)+5,Number(y.toPrecision(3)),"end")
  }
  art+='<path fill="none" stroke="#5c7583" d="M68 29V209M68 '+Y(0)+'H488"/>'+text(68,232,"0")+text(278,234,axis)+text(488,232,fmt(xmax));
  if(key==="renewal"||key==="cooling"){
   let x=key==="renewal"?t:vals[2];
   if(key==="renewal")art+='<polygon fill="#bfe7de" fill-opacity=".8" points="'+X(0)+','+Y(0)+' '+lines[0].pts.map(([u,v])=>X(u)+','+Y(v)).join(" ")+' '+X(x)+','+Y(0)+'"/>';
   art+='<path stroke="#b94415" stroke-dasharray="3 4" d="M'+X(x)+' 29 V209"/>'+text(X(x),19,fmt(x));
  }
  for(const l of lines)art+='<polyline fill="none" stroke-width="3" stroke="'+l.col+'" stroke-dasharray="'+l.dash+'" points="'+l.pts.map(([x,y])=>X(x)+","+Y(y)).join(" ")+'"/>';
  for(const [x,y,c] of dots)art+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4" fill="'+c+'"/>';
  chart.innerHTML='<svg viewBox="0 0 515 248" role="img" aria-label="'+title+'">'+art+'</svg><div class="key">'+lines.filter((v,i)=>!i||v.name!==lines[i-1].name).map(v=>'<span style="--line:'+v.col+';--dash:'+(v.dash?"dashed":"solid")+'">'+v.name+'</span>').join("")+'</div>';
  out.textContent=note;
 }
 reset.onclick=()=>{controls.forEach((c,i)=>{if(c.tagName==="SELECT")c.selectedIndex=0;else{c.max=spec[i][2];c.value=spec[i][3]}});draw()};
 panel.oninput=draw;draw()
}
})();
