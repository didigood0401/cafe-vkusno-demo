(function(){
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
const mk=seed=>{let a=seed>>>0||1;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}};
const n=x=>Math.round(x*10)/10;
const base=(c1,c2,r1=88)=>`<circle cx="100" cy="104" r="${r1}" fill="#000" opacity=".16"/><circle cx="100" cy="100" r="${r1}" fill="${c1}"/><circle cx="100" cy="100" r="${r1-9}" fill="${c2}"/>`;
const A={};
A.rolls=(R,v,pt)=>{const F=[["#ff7a59","#ffc2ad"],["#9ccc65","#e1f0b5"],["#d92f4f","#f59aab"],["#7a4528","#c28a5a"]][v%4];
 let s='<rect x="12" y="38" width="176" height="124" rx="24" fill="#5c3d26"/><rect x="16" y="42" width="168" height="116" rx="21" fill="#86603d"/>';
 [[48,78],[92,78],[136,78],[70,118],[114,118],[158,118]].forEach(([x,y])=>{s+=`<g transform="translate(${x} ${y})"><circle r="19" cy="3" fill="#000" opacity=".2"/><circle r="18" fill="#1c2a22"/><circle r="15" fill="#faf6ec"/><circle r="8" fill="${F[0]}"/><circle cx="-2.5" cy="-2.5" r="3.4" fill="${F[1]}"/>`;for(let k=0;k<5;k++){const a=R()*6.28;s+=`<circle cx="${n(Math.cos(a)*11.5)}" cy="${n(Math.sin(a)*11.5)}" r=".9" fill="#fff0c2"/>`}s+='</g>'});
 return s+'<circle cx="168" cy="56" r="11" fill="#e9e2d0"/><circle cx="168" cy="56" r="8" fill="#3a1d12"/><ellipse cx="30" cy="146" rx="9" ry="6" fill="#9fcf3f"/><path d="M40 140q8-8 16 0q-4 10-16 6z" fill="#f4a0b0"/>'};
A.pizza=(R,v,pt)=>{let s='<circle cx="100" cy="104" r="90" fill="#000" opacity=".16"/><circle cx="100" cy="100" r="88" fill="#d99448"/><circle cx="100" cy="100" r="82" fill="#e8b05a"/><circle cx="100" cy="100" r="76" fill="#f4c964"/>';
 for(let i=0;i<14;i++){const[x,y]=pt(66);s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(5+R()*9)}" fill="#ffe08a" opacity=".6"/>`}
 const pep=c=>{for(let i=0;i<c;i++){const[x,y]=pt(60);s+=`<circle cx="${n(x)}" cy="${n(y)}" r="10" fill="#c2352a"/><circle cx="${n(x-2)}" cy="${n(y-2)}" r="3" fill="#e8574a"/>`}};
 if(v==0){for(let i=0;i<7;i++){const[x,y]=pt(58);s+=`<circle cx="${n(x)}" cy="${n(y)}" r="10" fill="#fff6df"/><circle cx="${n(x+3)}" cy="${n(y+3)}" r="5" fill="#d8402a" opacity=".8"/>`}for(let i=0;i<6;i++){const[x,y]=pt(60);s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="8" ry="4" fill="#2f8a3a" transform="rotate(${n(R()*180)} ${n(x)} ${n(y)})"/>`}}
 else if(v==1)pep(11);
 else if(v==2){["#cfd8e6","#f0a128","#fff3da","#fff6df"].forEach((c,k)=>{for(let i=0;i<4;i++){const[x,y]=pt(60);s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(8+R()*4)}" fill="${c}"/>`;if(k==0)s+=`<circle cx="${n(x)}" cy="${n(y)}" r="2" fill="#5f7fb0"/>`}})}
 else{pep(6);for(let i=0;i<7;i++){const[x,y]=pt(58);s+=`<rect x="${n(x)}" y="${n(y)}" width="13" height="9" rx="2" fill="#f2a0a0" transform="rotate(${n(R()*180)} ${n(x)} ${n(y)})"/>`}for(let i=0;i<5;i++){const[x,y]=pt(58);s+=`<circle cx="${n(x)}" cy="${n(y)}" r="6" fill="none" stroke="#58b043" stroke-width="3"/>`}}
 for(let i=0;i<8;i++){const a=i*Math.PI/4;s+=`<path d="M100 100L${n(100+Math.cos(a)*88)} ${n(100+Math.sin(a)*88)}" stroke="#b9772f" stroke-opacity=".45" stroke-width="1.5"/>`}return s};
A.burgers=(R,v)=>{const pc=v==2?"#d9a13b":"#4e2c19";
 let s='<ellipse cx="100" cy="176" rx="72" ry="8" fill="#000" opacity=".22"/><path d="M34 146h132v6a8 8 0 0 1-8 8H42a8 8 0 0 1-8-8z" fill="#d68a38"/>';
 s+=`<rect x="30" y="126" width="140" height="22" rx="11" fill="${pc}"/>`;
 if(v==3)s+='<path d="M30 124q14 10 28 0t28 0 28 0 28 0 28 0" stroke="#a63a24" stroke-width="7" fill="none"/>';
 s+='<path d="M30 120h140l-10 16-14-8-16 14-16-14-16 14-16-14-16 12z" fill="#ffc733"/><rect x="34" y="108" width="132" height="11" rx="5" fill="#d83a2b"/><path d="M26 108q10-10 20 0t20 0 20 0 20 0 20 0 20 0 14 0v8H26z" fill="#6fb544"/><path d="M30 106C30 60 66 38 100 38s70 22 70 68z" fill="#e3a04c"/><path d="M44 88C52 64 76 50 100 50" stroke="#f6c47c" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>';
 for(let i=0;i<12;i++)s+=`<ellipse cx="${n(60+R()*80)}" cy="${n(52+R()*34)}" rx="3.2" ry="1.7" fill="#fff0c2" transform="rotate(${n(R()*180)} 100 70)"/>`;return s};
A.wok=(R,v,pt)=>{const nc=["#f2dfae","#f6efe0","#8d6b4b","#f0cf7a"][v];
 let s='<circle cx="100" cy="104" r="90" fill="#000" opacity=".2"/><circle cx="100" cy="100" r="88" fill="#2b2521"/><circle cx="100" cy="100" r="80" fill="#3b322c"/>';
 for(let i=0;i<34;i++){const[x,y]=pt(52),dx=-24+R()*48,dy=-18+R()*36;s+=`<path d="M${n(x)} ${n(y)}q${n(dx/2)} ${n(dy*1.2)} ${n(dx)} ${n(dy)}" stroke="${nc}" stroke-width="${n(4+R()*2.5)}" fill="none" stroke-linecap="round"/>`}
 const pc=["#f0d09a","#ff8f6b","#7a3f26","#fff3d6"][v];
 for(let i=0;i<9;i++){const[x,y]=pt(58);s+=`<rect x="${n(x)}" y="${n(y)}" width="12" height="9" rx="3" fill="${pc}" transform="rotate(${n(R()*180)} ${n(x)} ${n(y)})"/>`}
 [["#ff8a1f",10],["#5fb64a",9],["#e23b2e",6]].forEach(([c,k])=>{for(let i=0;i<k;i++){const[x,y]=pt(58);s+=`<rect x="${n(x)}" y="${n(y)}" width="10" height="4" rx="2" fill="${c}" transform="rotate(${n(R()*180)} ${n(x)} ${n(y)})"/>`}});
 return s+'<line x1="14" y1="16" x2="90" y2="92" stroke="#c9a06a" stroke-width="3" stroke-linecap="round"/><line x1="26" y1="10" x2="98" y2="84" stroke="#b78d57" stroke-width="3" stroke-linecap="round"/>'};
A.fry=(R,v,pt)=>{let s=base("#f7f4ee","#ece7dc");
 if(v==0)for(let i=0;i<26;i++){const[x,y]=pt(40);s+=`<rect x="${n(x-3)}" y="${n(y-20)}" width="7" height="${n(34+R()*10)}" rx="2.5" fill="${R()>.5?"#f6c84a":"#e9b236"}" transform="rotate(${n(R()*360)} ${n(x)} ${n(y)})"/>`}
 else for(let i=0;i<7;i++){const a=i/7*6.28,x=n(100+Math.cos(a)*40),y=n(100+Math.sin(a)*40),g=`transform="translate(${x} ${y}) rotate(${n(R()*360)})"`;
  s+=v==1?`<g ${g}><rect x="-15" y="-11" width="30" height="22" rx="10" fill="#d79335"/><rect x="-13" y="-9" width="26" height="18" rx="8" fill="#eab14c"/></g>`:v==2?`<g ${g}><path d="M-18 4q2-18 20-16q16 3 14 20q-3-12-14-10q-8 1-8 10z" fill="#f0a24a"/><path d="M12 6l10 6-4-10z" fill="#e5733a"/></g>`:`<g ${g}><circle r="12" fill="none" stroke="#e0a53c" stroke-width="9"/><circle r="12" fill="none" stroke="#f3c565" stroke-width="3"/></g>`}
 return s+`<circle cx="152" cy="150" r="14" fill="#fff"/><circle cx="152" cy="150" r="10" fill="${["#d9342b","#f2b134","#c2442e","#e8e0c8"][v]}"/>`};
A.salads=(R,v,pt)=>{let s=base("#f5f2ea","#e4dfd3",88)+'<circle cx="100" cy="100" r="72" fill="#4e8f3c"/>';const G=["#6cbf4a","#8ed25b","#3f9a3a","#a6dc6a","#2f7d34"];
 for(let i=0;i<46;i++){const[x,y]=pt(62);s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(9+R()*8)}" ry="${n(4+R()*4)}" fill="${G[i%5]}" transform="rotate(${n(R()*180)} ${n(x)} ${n(y)})"/>`}
 const T={tom:(x,y)=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#e0382b"/><circle cx="${x-2}" cy="${y-2}" r="2.4" fill="#ff8a7a"/>`,cuke:(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="#9bd36b"/><circle cx="${x}" cy="${y}" r="5" fill="#d9f1b4"/>`,feta:(x,y)=>`<rect x="${x}" y="${y}" width="11" height="11" fill="#fffaf0"/>`,olive:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="#2c2a35"/>`,crouton:(x,y)=>`<rect x="${x}" y="${y}" width="9" height="9" rx="2" fill="#e5b25d"/>`,chicken:(x,y)=>`<rect x="${x}" y="${y}" width="16" height="6" rx="3" fill="#f1d3a0"/>`,salmon:(x,y)=>`<rect x="${x}" y="${y}" width="16" height="7" rx="3" fill="#ff8a6e"/>`,avocado:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#c5e07a"/>`,parm:(x,y)=>`<rect x="${x}" y="${y}" width="14" height="2.5" fill="#fff"/>`,beef:(x,y)=>`<rect x="${x}" y="${y}" width="15" height="6" rx="3" fill="#8a4a2c"/>`,pepper:(x,y)=>`<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#f6b01e" stroke-width="3"/>`};
 [[["crouton",9],["chicken",6],["parm",8],["tom",4]],[["tom",6],["cuke",8],["olive",6],["feta",4],["pepper",3]],[["salmon",6],["avocado",5],["tom",5],["cuke",4]],[["beef",7],["pepper",5],["tom",4],["olive",3]]][v].forEach(([t,c])=>{for(let i=0;i<c;i++){const[x,y]=pt(56);s+=T[t](n(x),n(y))}});return s};
A.soups=(R,v,pt)=>{const B=["#e5632a","#9d1228","#caa078","#f1c96b"][v];let s=base("#f6f3ec","#dcd6c9",88)+`<circle cx="100" cy="100" r="72" fill="${B}"/>`;
 for(let i=0;i<22;i++){const[x,y]=pt(64);s+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(2+R()*4)}" fill="#fff" opacity=".22"/>`}
 if(v==0){for(let i=0;i<3;i++){const[x,y]=pt(40);s+=`<path d="M${n(x-12)} ${n(y)}q12-18 24 0q-6 8-12 6z" fill="#ff9f7e"/>`}for(let i=0;i<4;i++){const[x,y]=pt(50);s+=`<circle cx="${n(x)}" cy="${n(y)}" r="7" fill="#efe3cf"/>`}}
 if(v==1)s+='<circle cx="100" cy="100" r="15" fill="#fffaf0"/><path d="M92 96l6 6M108 94l-6 8M100 90v8" stroke="#4b9a3a" stroke-width="2"/>';
 if(v==2)s+='<path d="M100 100m-4 0a4 4 0 1 1 8 0a12 12 0 1 1-20 0a22 22 0 1 1 44 0" fill="none" stroke="#fff" stroke-width="4" opacity=".75" stroke-linecap="round"/>';
 if(v==3)for(let i=0;i<14;i++){const[x,y]=pt(50),dx=-18+R()*36;s+=`<path d="M${n(x)} ${n(y)}q${n(dx/2)} 10 ${n(dx)} 0" stroke="#f6e2a0" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 for(let i=0;i<8;i++){const[x,y]=pt(56);s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="4" ry="2" fill="#3fa046" transform="rotate(${n(R()*180)} ${n(x)} ${n(y)})"/>`}return s};
A.pasta=(R,v,pt)=>{let s=base("#f7f4ee","#ece7dc",90);for(let k=0;k<6;k++)s+=`<ellipse cx="${n(100+R()*4-2)}" cy="${n(100+R()*4-2)}" rx="${14+k*8}" ry="${12+k*7}" fill="none" stroke="#f1cf7a" stroke-width="7" transform="rotate(${n(R()*90)} 100 100)"/>`;
 s+=`<circle cx="100" cy="100" r="28" fill="${["#fbe9b8","#a8402a","#fde2d0","#6fa83a"][v]}"/>`;
 for(let i=0;i<7;i++){const[x,y]=pt(22);s+=v==0?`<rect x="${n(x)}" y="${n(y)}" width="7" height="5" rx="1.5" fill="#b4543a"/>`:v==2?`<path d="M${n(x-6)} ${n(y)}q6-10 12 0q-3 5-6 3z" fill="#ff9f7e"/>`:`<circle cx="${n(x)}" cy="${n(y)}" r="3" fill="${v==1?"#d8402a":"#f3e6b8"}"/>`}
 return s+'<ellipse cx="96" cy="92" rx="7" ry="3" fill="#2f8a3a" transform="rotate(-30 96 92)"/>'};
A.drinks=(R,v)=>{const C=["#c0213c","#8fd14f","#f39b4a","#ff9d1c"][v];
 let s='<ellipse cx="100" cy="178" rx="60" ry="7" fill="#000" opacity=".22"/><rect x="112" y="8" width="7" height="116" rx="3" fill="#fff" transform="rotate(14 115 60)"/><rect x="112" y="30" width="7" height="12" fill="#e23b2e" transform="rotate(14 115 60)"/><rect x="112" y="56" width="7" height="12" fill="#e23b2e" transform="rotate(14 115 60)"/>';
 s+=`<path d="M58 36h84l-14 126a10 10 0 0 1-10 9H82a10 10 0 0 1-10-9z" fill="#fff" opacity=".28"/><path d="M60.3 58h79.4l-11.8 104a8 8 0 0 1-8 7H80a8 8 0 0 1-8-7z" fill="${C}" opacity=".92"/><path d="M70 66h10l-5 96h-6z" fill="#fff" opacity=".28"/>`;
 [[84,74],[108,84],[92,108],[112,126]].forEach(([x,y],i)=>s+=`<rect x="${x}" y="${y}" width="22" height="22" rx="5" fill="#fff" opacity=".5" transform="rotate(${i*17-20} ${x+11} ${y+11})"/>`);
 s+=`<path d="M58 36h84l-1 9H59z" fill="#fff" opacity=".45"/>`;
 if(v==0)for(let i=0;i<8;i++)s+=`<circle cx="${n(78+R()*44)}" cy="${n(64+R()*10)}" r="4" fill="#8a0f26"/>`;
 if(v==1||v==3)s+=`<g transform="translate(140 40)"><circle r="17" fill="${v==1?"#6fb544":"#ff9d1c"}"/><circle r="13" fill="${v==1?"#d9f2a8":"#ffd36b"}"/><path d="M0-13v26M-13 0h26M-9-9l18 18M9-9l-18 18" stroke="${v==1?"#6fb544":"#ff9d1c"}" stroke-width="1.5"/></g>`;
 if(v==1)s+='<ellipse cx="86" cy="52" rx="10" ry="5" fill="#2f9a3a" transform="rotate(-25 86 52)"/>';
 return s};
window.Art={rng:mk,hash,svg(cat,name,v){const R=mk(hash(name)),pt=r=>{const a=R()*6.283,d=Math.sqrt(R())*r;return[100+Math.cos(a)*d,100+Math.sin(a)*d]};return `<svg class="art" viewBox="0 0 200 200" aria-hidden="true" focusable="false">${(A[cat]||A.pizza)(R,v,pt)}</svg>`}};
})();