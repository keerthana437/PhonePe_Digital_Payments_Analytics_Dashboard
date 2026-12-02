const META={"n": 300000, "nu": 107658, "st": ["Bike", "Bike Loan", "Cable TV", "Car", "Credit Score", "DTH", "FASTag Recharge", "Gold Loan", "Health", "Mobile Recharge", "Mutual Fund", "Term Life", "To Mobile Number", "To QR Code", "To Self Account", "To UPI ID"], "svc": ["Insurance", "Loans", "Recharge_Bills", "Insurance", "Loans", "Recharge_Bills", "Recharge_Bills", "Loans", "Insurance", "Recharge_Bills", "Loans", "Insurance", "Money_Transfer", "Money_Transfer", "Money_Transfer", "Money_Transfer"], "out": ["Successful", "Server error", "Wrong PIN", "Insufficient amount", "Wrong Info", "Bank Denied"]};
const SV=['Money_Transfer','Loans','Insurance','Recharge_Bills'],SVN={Money_Transfer:'Money Transfer',Loans:'Loans',Insurance:'Insurance',Recharge_Bills:'Recharge & Bills'};
const SVC={Money_Transfer:'#5F259F',Loans:'#A57BE6',Insurance:'#F39C38',Recharge_Bills:'#2BA3D6'};
const OC=['#16A36A','#E74C3C','#F39C38','#B93A2D','#F1948A','#7B241C'];
const AG=['18-24','25-34','35-44','45-54','55-60'],AGC=['#C9B0EC','#A57BE6','#7C45C4','#5F259F','#3B1764'];
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const GREEN='#16A36A',RED='#E74C3C',OR='#F39C38',P='#5F259F';
const N=META.n,NU=META.nu,ST=META.st,SOF=META.svc,OUT=META.out;
const IC={home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',tx:'<path d="M4 7h13l-3-3M20 17H7l3 3"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',svc:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',fail:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',fin:'<path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6"/>'};
const PAGES=[['executive','Executive Overview','home','Landing summary of payments, users and success rate'],['transactions','Transaction Analysis','tx','Trends, status mix and service distribution'],['users','User Analytics','user','Age profile, registrations and activity'],['services','Service Analytics','svc','Money Transfer, Recharge & Bills, Loans and Insurance'],['failures','Payment Failure Analysis','fail','Why payments fail and where'],['finance','Financial Performance','fin','Value, growth and contribution']];
let D,U,page='executive',gran='Monthly';
const f$=v=>v>=1e7?'₹'+(v/1e7).toFixed(2)+' Cr':v>=1e5?'₹'+(v/1e5).toFixed(2)+' L':'₹'+Math.round(v).toLocaleString('en-IN');
const nf=v=>Math.round(v).toLocaleString('en-IN');
const pc=(v,d=1)=>(v*100).toFixed(d)+'%';
const cn=v=>v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e3?(v/1e3).toFixed(v>=1e5?0:1)+'K':String(Math.round(v));
const cmp=v=>v>=1e7?(v/1e7).toFixed(1)+'Cr':v>=1e5?(v/1e5).toFixed(1)+'L':v>=1e3?(v/1e3).toFixed(1)+'K':String(Math.round(v));
/* ---------- data ---------- */
async function load(){
 const t=DATA_B64;const bin=atob(t.trim()),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);const buf=u8.buffer;let o=0;
 D={d:new Uint16Array(buf,o,N)};o+=N*2;D.s=new Uint8Array(buf,o,N);o+=N;D.o=new Uint8Array(buf,o,N);o+=N;D.u=new Uint32Array(buf,o,N);o+=N*4;D.a=new Uint32Array(buf,o,N);o+=N*4;
 U={age:new Uint8Array(buf,o,NU)};o+=NU;U.jd=new Uint16Array(buf,o,NU);
 U.ag=new Uint8Array(NU);U.jm=new Uint8Array(NU);
 const base=Date.UTC(2023,7,1);
 for(let i=0;i<NU;i++){const a=U.age[i];U.ag[i]=a<=24?0:a<=34?1:a<=44?2:a<=54?3:4;const dt=new Date(base+U.jd[i]*864e5);U.jm[i]=(dt.getUTCFullYear()-2023)*12+dt.getUTCMonth()-7}
 D.m=new Uint8Array(N);D.q=new Uint8Array(N);const ds=new Uint8Array(366);
 const mdays=[];for(let i=0;i<366;i++){const dt=new Date(Date.UTC(2024,0,1+i));mdays.push(dt.getUTCMonth())}
 for(let i=0;i<N;i++)D.m[i]=mdays[D.d[i]];
 D.dow=[];for(let i=0;i<366;i++)D.dow.push((new Date(Date.UTC(2024,0,1+i)).getUTCDay()+6)%7);
}
function flt(){
 return {d1:Math.round((new Date(f1.value)-new Date('2024-01-01'))/864e5),d2:Math.round((new Date(f2.value)-new Date('2024-01-01'))/864e5),svc:fs.value,st:ft.value,o:fo.value,ag:fa.value}
}
function agg(){
 const F=flt();const okS=new Uint8Array(16),okO=new Uint8Array(6),okA=new Uint8Array(5);
 ST.forEach((t,i)=>{okS[i]=(F.svc=='All'||SOF[i]==F.svc)&&(F.st=='All'||t==F.st)?1:0});
 OUT.forEach((t,i)=>{okO[i]=F.o=='All'||(F.o=='Successful'&&i==0)||(F.o=='Failed'&&i>0)||F.o==t?1:0});
 AG.forEach((t,i)=>{okA[i]=F.ag=='All'||F.ag==t?1:0});
 const R={n:0,amt:0,sn:0,sa:0,fn:0,fa:0,
  mN:new Float64Array(12),mA:new Float64Array(12),mFn:new Float64Array(12),mSn:new Float64Array(12),
  dA:new Float64Array(366),dN:new Float64Array(366),
  svN:{},svA:{},svS:{},svF:{},stN:new Float64Array(16),stA:new Float64Array(16),stF:new Float64Array(16),
  oN:new Float64Array(6),oA:new Float64Array(6),agN:new Float64Array(5),agA:new Float64Array(5),agU:new Float64Array(5),
  uc:new Uint16Array(NU),q:new Float64Array(4),dw:new Float64Array(7),ab:new Float64Array(5)};
 SV.forEach(s=>{R.svN[s]=0;R.svA[s]=0;R.svS[s]=0;R.svF[s]=0});
 const {d,s,o,u,a,m}=D;
 for(let i=0;i<N;i++){const di=d[i];if(di<F.d1||di>F.d2)continue;const si=s[i],oi=o[i],ui=u[i];if(!okS[si]||!okO[oi])continue;const g=U.ag[ui];if(!okA[g])continue;
  const v=a[i]/100,mi=m[i],sv=SOF[si];
  R.n++;R.amt+=v;if(oi==0){R.sn++;R.sa+=v;R.mSn[mi]++}else{R.fn++;R.fa+=v;R.mFn[mi]++;R.stF[si]++;R.svF[sv]++}
  R.mN[mi]++;R.mA[mi]+=v;R.dA[di]+=v;R.dN[di]++;R.svN[sv]++;R.svA[sv]+=v;if(oi==0)R.svS[sv]++;
  R.stN[si]++;R.stA[si]+=v;R.oN[oi]++;R.oA[oi]+=v;R.agN[g]++;R.agA[g]+=v;R.uc[ui]++;R.q[mi/3|0]+=v;R.dw[D.dow[di]]++;
  R.ab[v<500?0:v<2000?1:v<10000?2:v<50000?3:4]++}
 let act=0;const th=[0,0,0,0,0,0,0,0,0,0];
 for(let i=0;i<NU;i++){const c=R.uc[i];if(c){act++;R.agU[U.ag[i]]++;th[Math.min(c,10)-1]++}}
 R.act=act;R.th=th;
 R.users=0;R.ageH=new Float64Array(14);R.reg=new Float64Array(25);R.agReg=new Float64Array(5);
 for(let i=0;i<NU;i++){if(!okA[U.ag[i]])continue;R.users++;R.ageH[Math.min(13,((U.age[i]-18)/3)|0)]++;R.reg[U.jm[i]]++;R.agReg[U.ag[i]]++}
 return R}
/* ---------- chart helpers ---------- */
const tt=(t)=>`<title>${t}</title>`;
function barV(items,{fmt=cn,h=190,max}={}){const W=560,b=22,mx=(max||Math.max(...items.map(i=>i.v),1))*1.12,bw=(W-12)/items.length;
 let s=`<svg viewBox="0 0 ${W} ${h+b}" role="img">`;[0,.5,1].forEach(t=>{const y=h-h*t/1.12;s+=`<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="#EEE8F6"/>`});
 items.forEach((it,i)=>{const bh=Math.max(0,h*it.v/mx),x=6+i*bw;s+=`<rect x="${x+bw*.16}" y="${h-bh}" width="${bw*.68}" height="${bh}" rx="4" fill="${it.c||P}">${tt(it.l+': '+(it.t||fmt(it.v)))}</rect><text x="${x+bw/2}" y="${h-bh-4}" text-anchor="middle">${it.lab??fmt(it.v)}</text><text x="${x+bw/2}" y="${h+14}" text-anchor="middle">${it.l}</text>`});return s+'</svg>'}
function barH(items,{fmt=cn,max}={}){const W=560,pad=120,rh=26,mx=max||Math.max(...items.map(i=>i.v),1);
 return `<svg viewBox="0 0 ${W} ${items.length*rh+4}" role="img">`+items.map((it,i)=>{const w=Math.max(1,(W-pad-70)*it.v/mx);return `<text x="${pad-8}" y="${i*rh+17}" text-anchor="end">${it.l}</text><rect x="${pad}" y="${i*rh+4}" width="${w}" height="18" rx="4" fill="${it.c||P}">${tt(it.l+': '+(it.t||fmt(it.v)))}</rect><text x="${pad+w+6}" y="${i*rh+17}">${fmt(it.v)}</text>`}).join('')+'</svg>'}
function line(series,labels,{fmt=cmp,h=200,every,min=0,area}={}){const W=560,L=44,R=18,T=10,B=22,iw=W-L-R,ih=h-T-B;const all=series.flatMap(s=>s.v);let mx=Math.max(...all,1),mn=min=='auto'?Math.min(...all):min;if(mx==mn)mx=mn+1;mx+= (mx-mn)*.08;const n=labels.length;
 const X=i=>L+iw*(n==1?.5:i/(n-1)),Y=v=>T+ih-ih*(v-mn)/(mx-mn);let s=`<svg viewBox="0 0 ${W} ${h}" role="img">`;
 for(let t=0;t<=4;t++){const v=mn+(mx-mn)*t/4,y=Y(v);s+=`<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" stroke="#EEE8F6"/><text x="${L-5}" y="${y+3}" text-anchor="end">${fmt(v)}</text>`}
 const ev=every||Math.ceil(n/12);labels.forEach((l,i)=>{if(i%ev==0)s+=`<text x="${X(i)}" y="${h-6}" text-anchor="middle">${l}</text>`});
 series.forEach(se=>{const pts=se.v.map((v,i)=>[X(i),Y(v)]);if(area)s+=`<polygon points="${L},${T+ih} ${pts.map(p=>p.join(',')).join(' ')} ${X(n-1)},${T+ih}" fill="${se.c}" opacity=".12"/>`;
  s+=`<polyline fill="none" stroke="${se.c}" stroke-width="2.4" stroke-linejoin="round" points="${pts.map(p=>p.join(',')).join(' ')}"/>`;
  if(n<=26)pts.forEach((p,i)=>s+=`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${se.c}">${tt(labels[i]+' · '+se.n+': '+fmt(se.v[i]))}</circle>`);
  else{const lp=pts[n-1];s+=`<circle cx="${lp[0]}" cy="${lp[1]}" r="3.5" fill="${se.c}"/>`}});
 s+='</svg>';if(series.length>1||series[0].n)s+='<div class="lg">'+series.map(x=>`<span><i style="background:${x.c}"></i>${x.n}</span>`).join('')+'</div>';return s}
function donut(items,{ctr,sub}={}){const Rr=70,r=45,T=items.reduce((a,b)=>a+b.v,0);let a=-Math.PI/2,s='<svg viewBox="0 0 200 160" style="max-width:250px;margin:auto" role="img"><g transform="translate(100,80)">';
 if(T>0)items.forEach(it=>{if(!it.v)return;let d=it.v/T*2*Math.PI;if(d>6.28)d=6.2799;const x=Math.cos,y=Math.sin,l=d>Math.PI?1:0;s+=`<path d="M${Rr*x(a)},${Rr*y(a)}A${Rr},${Rr} 0 ${l} 1 ${Rr*x(a+d)},${Rr*y(a+d)}L${r*x(a+d)},${r*y(a+d)}A${r},${r} 0 ${l} 0 ${r*x(a)},${r*y(a)}Z" fill="${it.c}">${tt(it.l+': '+nf(it.v)+' ('+pc(it.v/T)+')')}</path>`;a+=d});
 s+=`<text text-anchor="middle" y="2" style="font:600 17px Poppins;fill:#22143A">${ctr??cn(T)}</text><text text-anchor="middle" y="17">${sub||'total'}</text></g></svg><div class="lg">`+items.map(i=>`<span><i style="background:${i.c}"></i>${i.l} ${T?pc(i.v/T):''}</span>`).join('')+'</div>';return s}
const kp=(l,v,s,c=P)=>`<div class="k" style="--c:${c}"><small>${l}</small><b>${v}</b><span>${s||'&nbsp;'}</span></div>`;
const card=(t,s,b,w='')=>`<section class="c ${w}"><h2>${t}</h2><div class="s">${s}</div>${b}</section>`;
const rate=(a,b)=>b?a/b:0;
function dayIdx(R){const a=Math.max(0,flt().d1),b=Math.min(364,flt().d2),o=[];for(let i=a;i<=b;i++)o.push(i);return o}
const dlab=i=>{const d=new Date(Date.UTC(2024,0,1+i));return d.getUTCDate()+' '+MN[d.getUTCMonth()]};
/* ---------- pages ---------- */
function P1(R){const m=[...MN];return `<div class="kpis">${kp('Total transactions',nf(R.n),'filtered selection')}${kp('Transaction amount',f$(R.amt),'all statuses','#7C45C4')}${kp('Total users',nf(R.users),'registered, in age filter','#3B1764')}${kp('Successful',nf(R.sn),f$(R.sa),GREEN)}${kp('Failed',nf(R.fn),f$(R.fa),RED)}${kp('Success rate',pc(rate(R.sn,R.n)),'successful ÷ total',rate(R.sn,R.n)>=.96?GREEN:OR)}${kp('Avg transaction value',f$(rate(R.amt,R.n)),'amount ÷ count',OR)}</div>
<div class="g">${card('Transaction volume over time','Monthly count of transactions',line([{n:'Transactions',c:P,v:[...R.mN]}],m,{area:1,every:1}),'w8')}
${card('Successful vs failed','Share of transactions',donut([{l:'Successful',v:R.sn,c:GREEN},{l:'Failed',v:R.fn,c:RED}],{ctr:pc(rate(R.sn,R.n)),sub:'success rate'}),'w4')}
${card('Transactions by service','Count',barH(SV.map(s=>({l:SVN[s],v:R.svN[s],c:SVC[s]}))))}
${card('Transaction amount by service','₹ value',barV(SV.map(s=>({l:SVN[s].split(' ')[0],v:R.svA[s],c:SVC[s],t:f$(R.svA[s])})),{fmt:cmp}))}
${card('Monthly transaction performance','Amount (columns) and success rate (line, right scale 94%–98%)',combo(R),'w12')}</div>`}
function combo(R){const W=1120,h=170,mx=Math.max(...R.mA,1)*1.15,bw=W/12;let s=`<svg viewBox="0 0 ${W} ${h+22}">`;
 R.mA.forEach((v,i)=>{const bh=h*v/mx;s+=`<rect x="${i*bw+8}" y="${h-bh}" width="${bw-16}" height="${bh}" rx="4" fill="${P}" opacity=".9">${tt(MN[i]+': '+f$(v))}</rect><text x="${i*bw+bw/2}" y="${h+15}" text-anchor="middle">${MN[i]}</text>`});
 const pts=[...R.mN].map((n,i)=>[i*bw+bw/2,h-8-(h-30)*(Math.min(.98,Math.max(.94,rate(R.mSn[i],n)))-.94)/.04,rate(R.mSn[i],n)]);
 s+=`<polyline fill="none" stroke="${GREEN}" stroke-width="2.6" points="${pts.map(p=>p[0]+','+p[1]).join(' ')}"/>`+pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${GREEN}" stroke="#fff" stroke-width="1.5">${tt(MN[i]+' success rate: '+pc(p[2],2))}</circle>`).join('');
 return s+`</svg><div class="lg"><span><i style="background:${P}"></i>Amount</span><span><i style="background:${GREEN}"></i>Success rate</span></div>`}
function P2(R){
 let ser,lab;if(gran=='Daily'){const ix=dayIdx();ser=ix.map(i=>R.dN[i]);lab=ix.map(dlab);}else if(gran=='Monthly'){ser=[...R.mN];lab=MN}else{ser=[R.n];lab=['2024']}
 const mat=SV.map(s=>{const t=R.svN[s],sc=R.svS[s];return `<tr class="cl" data-svc="${s}"><td><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${SVC[s]};margin-right:8px"></i>${SVN[s]}</td><td class="r">${nf(sc)}</td><td class="r">${nf(R.svF[s])}</td><td class="r">${nf(t)}</td><td class="r">${f$(R.svA[s])}</td><td class="r">${f$(rate(R.svA[s],t))}</td><td class="r"><span class="pill" style="background:${rate(sc,t)>=.96?GREEN:rate(sc,t)>=.95?OR:RED}">${pc(rate(sc,t))}</span></td></tr>`}).join('');
 return `<div class="kpis">${kp('Total amount',f$(R.amt),'',P)}${kp('Transactions',nf(R.n),'','#7C45C4')}${kp('Successful',nf(R.sn),pc(rate(R.sn,R.n)),GREEN)}${kp('Failed',nf(R.fn),pc(rate(R.fn,R.n)),RED)}${kp('Avg amount',f$(rate(R.amt,R.n)),'',OR)}</div>
<div class="g">${card('Transaction trend','Switch the time grain. The dataset covers 2024 only, so the yearly view has a single point.',`<div class="seg">${['Daily','Monthly','Yearly'].map(x=>`<button class="${x==gran?'on':''}" data-g="${x}">${x}</button>`).join('')}</div>`+(gran=='Yearly'?barV([{l:'2024',v:R.n,c:P}]):line([{n:'Transactions',c:P,v:ser}],lab,{area:1,every:gran=='Daily'?31:1})),'w8')}
${card('Transaction status','Outcome distribution',donut(OUT.map((l,i)=>({l,v:R.oN[i],c:OC[i]})),{ctr:nf(R.n),sub:'transactions'}),'w4')}
${card('Amount and count by month','Clustered columns: count (purple) and amount in ₹ lakh (orange)',clus(R),'w8')}
${card('Distribution by service','Share of transactions',donut(SV.map(s=>({l:SVN[s],v:R.svN[s],c:SVC[s]}))),'w4')}
${card('Service × status matrix','Click a row to filter the whole report to that service (drill-through)',`<div class="tw"><table><thead><tr><th>Service</th><th class="r">Successful</th><th class="r">Failed</th><th class="r">Total</th><th class="r">Amount</th><th class="r">Avg</th><th class="r">Success %</th></tr></thead><tbody>${mat}</tbody></table></div>`,'w12')}</div>`}
function clus(R){const W=560,h=190,bw=W/12,mxN=Math.max(...R.mN,1)*1.1,mxA=Math.max(...R.mA.map(x=>x/1e5),1)*1.1;let s=`<svg viewBox="0 0 ${W} ${h+22}">`;
 MN.forEach((m,i)=>{const a=h*R.mN[i]/mxN,b=h*(R.mA[i]/1e5)/mxA;s+=`<rect x="${i*bw+6}" y="${h-a}" width="${bw/2-6}" height="${a}" rx="3" fill="${P}">${tt(m+' count: '+nf(R.mN[i]))}</rect><rect x="${i*bw+bw/2}" y="${h-b}" width="${bw/2-6}" height="${b}" rx="3" fill="${OR}">${tt(m+' amount: '+f$(R.mA[i]))}</rect><text x="${i*bw+bw/2}" y="${h+15}" text-anchor="middle">${m}</text>`});
 return s+`</svg><div class="lg"><span><i style="background:${P}"></i>Count (axis scaled independently)</span><span><i style="background:${OR}"></i>Amount (axis scaled independently)</span></div>`}
function P3(R){const bins=Array.from({length:14},(_,i)=>{const a=18+i*3;return {l:i==13?'57-60':a+'-'+(a+2),v:R.ageH[i],c:P}});
 const mon=Array.from({length:25},(_,i)=>{const t=7+i;return MN[t%12]+" '"+(23+Math.floor(t/12))});
 const act=R.act,top=R.uc.reduce((a,c)=>c>=6?a+1:a,0);
 return `<div class="kpis">${kp('Registered users',nf(R.users),'in age filter')}${kp('Active users',nf(act),'with ≥1 filtered transaction',GREEN)}${kp('Activation',pc(rate(act,R.users)),'active ÷ registered','#7C45C4')}${kp('Txns per active user',rate(R.n,act).toFixed(2),'',OR)}${kp('Avg age',(()=>{let s=0,c=0;for(let i=0;i<NU;i++){if(fa.value=='All'||AG[U.ag[i]]==fa.value){s+=U.age[i];c++}}return c?(s/c).toFixed(1):'-'})(),'years','#3B1764')}</div>
<div class="g">${card('Age distribution','Registered users by age (3-year bins)',barV(bins,{h:170}),'w8')}
${card('Users by age category','Registered users',donut(AG.map((l,i)=>({l,v:R.agReg[i],c:AGC[i]})),{ctr:nf(R.users),sub:'users'}),'w4')}
${card('User registration trend','New users per month. Aug 2025 is partial: joins in the file end on 2 Aug 2025',line([{n:'New users',c:P,v:[...R.reg]}],mon,{area:1,every:3}),'w12')}
${card('Age-group comparison','Active users, transactions and amount by group',`<div class="tw"><table><thead><tr><th>Age group</th><th class="r">Registered</th><th class="r">Active</th><th class="r">Transactions</th><th class="r">Amount</th><th class="r">Avg per user</th></tr></thead><tbody>${AG.map((a,i)=>`<tr><td><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${AGC[i]};margin-right:8px"></i>${a}</td><td class="r">${nf(R.agReg[i])}</td><td class="r">${nf(R.agU[i])}</td><td class="r">${nf(R.agN[i])}</td><td class="r">${f$(R.agA[i])}</td><td class="r">${f$(rate(R.agA[i],R.agU[i]))}</td></tr>`).join('')}</tbody></table></div>`,'w8')}
${card('Transactions per active user','Users by number of transactions',barV(R.th.map((v,i)=>({l:i==9?'10+':String(i+1),v,c:i>=5?OR:P})),{h:150}),'w4')}</div>`}
function P4(R){const sa=ST.map((t,i)=>({l:t,v:R.stN[i],a:R.stA[i],c:SVC[SOF[i]],s:SOF[i]})).filter(x=>x.v>0);
 return `<div class="kpis">${SV.map(s=>kp(SVN[s],nf(R.svN[s]),f$(R.svA[s])+' · '+pc(rate(R.svS[s],R.svN[s]))+' success',SVC[s])).join('')}</div>
<div class="g">${card('Service-wise transaction count','Transactions',barV(SV.map(s=>({l:SVN[s].split(' ')[0],v:R.svN[s],c:SVC[s]}))))}
${card('Service-wise transaction amount','₹ value',barV(SV.map(s=>({l:SVN[s].split(' ')[0],v:R.svA[s],c:SVC[s],t:f$(R.svA[s])})),{fmt:cmp}))}
${card('Service category comparison','Share of count vs share of amount',cat(R),'w6')}
${card('Average ticket by service','₹ per transaction',barV(SV.map(s=>({l:SVN[s].split(' ')[0],v:rate(R.svA[s],R.svN[s]),c:SVC[s],t:f$(rate(R.svA[s],R.svN[s]))})),{fmt:v=>'₹'+nf(v)}),'w6')}
${card('Service type distribution','Transactions by service type, coloured by service',barH(sa.sort((a,b)=>b.v-a.v).map(x=>({l:x.l,v:x.v,c:x.c,t:nf(x.v)+' txns · '+f$(x.a)}))),'w6')}
${card('Amount by service type','₹ value',barH(sa.sort((a,b)=>b.a-a.a).map(x=>({l:x.l,v:x.a,c:x.c,t:f$(x.a)})),{fmt:cmp}),'w6')}</div>`}
function cat(R){const W=560,rh=34;let s=`<svg viewBox="0 0 ${W} ${SV.length*rh*1+4}">`;SV.forEach((sv,i)=>{const a=rate(R.svN[sv],R.n),b=rate(R.svA[sv],R.amt),y=i*rh;
 s+=`<text x="100" y="${y+13}" text-anchor="end">${SVN[sv]}</text><rect x="108" y="${y+2}" width="${Math.max(1,a*380)}" height="12" rx="3" fill="${P}">${tt('Count share '+pc(a))}</rect><text x="${114+a*380}" y="${y+12}">${pc(a,0)}</text><rect x="108" y="${y+17}" width="${Math.max(1,b*380)}" height="12" rx="3" fill="${OR}">${tt('Amount share '+pc(b))}</rect><text x="${114+b*380}" y="${y+27}">${pc(b,0)}</text>`});
 return s+`</svg><div class="lg"><span><i style="background:${P}"></i>Share of transactions</span><span><i style="background:${OR}"></i>Share of amount</span></div>`}
function P5(R){const fr=OUT.slice(1).map((l,i)=>({l,v:R.oN[i+1],a:R.oA[i+1],c:OC[i+1]}));
 return `<div class="kpis">${kp('Successful payments',nf(R.sn),pc(rate(R.sn,R.n)),GREEN)}${kp('Failed payments',nf(R.fn),pc(rate(R.fn,R.n))+' of all',RED)}${kp('Failed value',f$(R.fa),'amount at risk',RED)}${kp('Top failure cause',(()=>{const t=[...fr].sort((a,b)=>b.v-a.v)[0];return t&&t.v?t.l:'-'})(),'by count',OR)}${kp('Avg failed amount',f$(rate(R.fa,R.fn)),'',OR)}</div>
<div class="g">${card('Payment failure breakdown','Share of failed payments by reason',donut(fr,{ctr:nf(R.fn),sub:'failed'}),'w4')}
${card('Failure reason comparison','Failed transactions by reason',barH(fr.map(x=>({l:x.l,v:x.v,c:x.c}))),'w8')}
${card('Failed amount by reason','₹ value. Wrong Info and Bank Denied are few but average about ₹50K each',barH(fr.map(x=>({l:x.l,v:x.a,c:x.c,t:f$(x.a)})),{fmt:cmp}),'w6')}
${card('Monthly failure trend','Failed ÷ total, by month',line([{n:'Failure rate',c:RED,v:[...R.mN].map((n,i)=>rate(R.mFn[i],n)*100)}],MN,{fmt:v=>v.toFixed(1)+'%',every:1,min:'auto'}),'w6')}
${card('Success rate by service','Successful ÷ total',barV(SV.map(s=>({l:SVN[s].split(' ')[0],v:rate(R.svS[s],R.svN[s])*100,c:GREEN,t:pc(rate(R.svS[s],R.svN[s]),2)})),{fmt:v=>v.toFixed(1)+'%',max:100}),'w6')}
${card('Failure percentage by service','Failed ÷ total',barV(SV.map(s=>({l:SVN[s].split(' ')[0],v:rate(R.svF[s],R.svN[s])*100,c:RED,t:pc(rate(R.svF[s],R.svN[s]),2)})),{fmt:v=>v.toFixed(2)+'%'}),'w6')}</div>
${fo.value=='Successful'?'<p class="note">Payment status is set to Successful, so no failures are in the selection.</p>':''}`}
function P6(R){const mg=[...R.mA].map((v,i)=>i&&R.mA[i-1]?(v/R.mA[i-1]-1):0);const bi=R.mA.indexOf(Math.max(...R.mA)),act=R.mA.filter(x=>x>0);
 let cum=0;const cu=[...R.mA].map(v=>cum+=v);
 return `<div class="kpis">${kp('Total value',f$(R.amt),'selection',P)}${kp('Successful value',f$(R.sa),pc(rate(R.sa,R.amt))+' of total',GREEN)}${kp('Failed value',f$(R.fa),'',RED)}${kp('Avg transaction',f$(rate(R.amt,R.n)),'',OR)}${kp('Best month',R.amt?MN[bi]:'-',f$(R.mA[bi]),'#7C45C4')}${kp('Yearly total (2024)',f$(R.amt),'only 2024 in dataset','#3B1764')}</div>
<div class="g">${card('Monthly transaction value','₹ per month',line([{n:'Amount',c:P,v:[...R.mA]}],MN,{fmt:cmp,area:1,every:1}),'w8')}
${card('Service-wise contribution','Share of value',donut(SV.map(s=>({l:SVN[s],v:R.svA[s],c:SVC[s]})),{ctr:f$(R.amt).replace('₹',''),sub:'value'}),'w4')}
${card('Monthly growth','Change vs previous month',barV(mg.map((v,i)=>({l:MN[i],v:Math.abs(v)*100,c:v>=0?GREEN:RED,t:(v>=0?'+':'-')+(Math.abs(v)*100).toFixed(1)+'%',lab:(v>=0?'+':'-')+(Math.abs(v)*100).toFixed(1)+'%'})),{fmt:v=>v.toFixed(1)+'%',h:170}),'w6')}
${card('Quarterly comparison','₹ value',barV([...R.q].map((v,i)=>({l:'Q'+(i+1),v,c:[P,'#7C45C4','#A57BE6','#3B1764'][i],t:f$(v)})),{fmt:cmp}),'w6')}
${card('Daily transaction amount','₹ per day across the year',line([{n:'Daily amount',c:P,v:dayIdx().map(i=>R.dA[i])}],dayIdx().map(dlab),{every:31,fmt:cmp}),'w12')}
${card('Cumulative value','Running total through 2024',line([{n:'Cumulative',c:GREEN,v:cu}],MN,{area:1,every:1}),'w12')}</div>
<p class="note">Month-on-month growth bars show magnitude with colour for direction (green up, red down). January has no prior month.</p>`}
/* ---------- wiring ---------- */
const PG={executive:P1,transactions:P2,users:P3,services:P4,failures:P5,finance:P6};
const fsEl=id=>document.getElementById(id);let f1,f2,fs,ft,fo,fa;
function render(){const R=agg();const p=PAGES.find(x=>x[0]==page);pt.textContent=p[1];ps.textContent=p[3];out.innerHTML=R.n||page=='users'?PG[page](R):'<div class="c empty">No transactions match the selected filters. Use Reset to clear them.</div>';
 [...nav.querySelectorAll('button')].forEach(b=>b.toggleAttribute('aria-current',b.dataset.p==page)||0);[...nav.querySelectorAll('button')].forEach(b=>{if(b.dataset.p==page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 out.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{gran=b.dataset.g;render()});
 out.querySelectorAll('tr[data-svc]').forEach(r=>r.onclick=()=>{fs.value=r.dataset.svc;fillTypes();render()})}
function fillTypes(){const cur=ft.value;ft.innerHTML='<option>All</option>'+ST.filter((t,i)=>fs.value=='All'||SOF[i]==fs.value).map(t=>`<option>${t}</option>`).join('');if([...ft.options].some(o=>o.value==cur))ft.value=cur}
function go(k){page=k;try{history.replaceState(null,'','#'+k)}catch(e){}render();scrollTo(0,0)}
function init(){
 f1=fsEl('f1');f2=fsEl('f2');fs=fsEl('fs');ft=fsEl('ft');fo=fsEl('fo');fa=fsEl('fa');
 nav.insertAdjacentHTML('beforeend',PAGES.map(p=>`<button data-p="${p[0]}"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[p[2]]}</svg><span class="t">${p[1]}</span></button>`).join('')+'<small>Source: Phonepe-Final-Dataset.xlsx<br>Jan–Dec 2024</small>');
 nav.querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.p));
 fs.innerHTML='<option value="All">All</option>'+SV.map(s=>`<option value="${s}">${SVN[s]}</option>`).join('');
 fo.innerHTML=['All','Successful','Failed',...OUT.slice(1)].map(x=>`<option>${x}</option>`).join('');
 fa.innerHTML='<option>All</option>'+AG.map(x=>`<option>${x}</option>`).join('');
 fillTypes();fs.onchange=()=>{fillTypes();render()};[f1,f2,ft,fo,fa].forEach(e=>e.onchange=render);
 fsEl('fr').onclick=()=>{f1.value='2024-01-01';f2.value='2024-12-31';fs.value='All';fillTypes();fo.value='All';fa.value='All';render()};
 const h=location.hash.slice(1);if(PG[h])page=h;
 render()}
load().then(init).catch(e=>{document.getElementById('out').innerHTML='<div class="c empty">Could not load data ('+e.message+')</div>'});
