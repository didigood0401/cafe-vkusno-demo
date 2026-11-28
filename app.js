(()=>{'use strict';
const S=window.SITE,B=window.BRANCHES,C=window.CATS;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rub=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const DISHES=window.MENU.map((r,i)=>{const idx=window.MENU.slice(0,i).filter(x=>x[0]==r[0]).length;return{id:r[0]+'-'+idx,cat:r[0],name:r[1],desc:r[2],comp:r[3],w:r[4],price:r[5],tags:(r[6]||'').split(' ').filter(Boolean),v:idx,img:r[7]||''}});
const cat=id=>C.find(c=>c.id==id);
const state={cart:store.get('vk_cart',{}),branch:store.get('vk_branch',B[0].id),mode:'delivery',cat:C[0].id,q:'',view:B[0].id};
if(!B.some(b=>b.id==state.branch))state.branch=B[0].id;
const branch=(id=state.branch)=>B.find(b=>b.id==id);

/* ---------- зоны ---------- */
function blob(c,r,seed){const R=Art.rng(Art.hash(seed)),k=Math.cos(c[0]*Math.PI/180),ph=[R()*6,R()*6,R()*6],p=[];for(let i=0;i<22;i++){const a=i/22*Math.PI*2,rr=r*(1+.16*Math.sin(a*2+ph[0])+.1*Math.sin(a*3+ph[1])+.05*Math.sin(a*5+ph[2]));p.push([c[0]+rr*Math.sin(a)/111.1,c[1]+rr*Math.cos(a)/(111.1*k)])}return p}
B.forEach(b=>{if(!b.poly)b.poly=blob(b.center,b.radiusKm,b.id)});
const inside=(p,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const[xi,yi]=poly[i],[xj,yj]=poly[j];if((yi>p[1])!=(yj>p[1])&&p[0]<(xj-xi)*(p[1]-yi)/(yj-yi)+xi)c=!c}return c};
const dist=(a,b)=>Math.hypot(a[0]-b[0],(a[1]-b[1])*Math.cos(a[0]*Math.PI/180));
const findZone=p=>B.filter(b=>inside(p,b.poly)).sort((x,y)=>dist(p,x.center)-dist(p,y.center))[0];
const isOpen=b=>{const t=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Moscow'})),m=t.getHours()*60+t.getMinutes(),f=s=>{const[h,mm]=s.split(':');return +h*60+ +mm},o=f(b.open),c=f(b.close);return c>o?(m>=o&&m<c):(m>=o||m<c)};

/* ---------- карточки ---------- */
const BD={hit:['bd--hit','Хит'],hot:['bd--hot','Острое'],veg:['bd--veg','Вегетарианское']};
function card(d){const c=cat(d.cat);return `<article class="card rv" style="--c1:${c.c[0]};--c2:${c.c[1]}"><div class="card__m">${d.img?`<img src="${esc(d.img)}" alt="${esc(d.name)}" loading="lazy" width="300" height="300">`:Art.svg(d.cat,d.name,d.v)}<div class="bds">${d.tags.filter(t=>BD[t]).map(t=>`<span class="bd ${BD[t][0]}">${BD[t][1]}</span>`).join('')}</div></div><div class="card__b"><h3 class="card__t">${esc(d.name)}</h3><p class="card__d">${esc(d.desc)}</p><p class="card__c"><b>Состав:</b> ${esc(d.comp)}</p><div class="card__f"><div><span class="price">${rub(d.price)}</span><span class="w">${esc(d.w)}</span></div><div class="act" data-act="${d.id}"></div></div></div></article>`}
function actHTML(d){const q=state.cart[d.id]||0;return q?`<div class="step"><button type="button" data-dec="${d.id}" aria-label="Убрать: ${esc(d.name)}">−</button><span aria-live="polite">${q}</span><button type="button" data-inc="${d.id}" aria-label="Добавить: ${esc(d.name)}">+</button></div>`:`<button class="add" type="button" data-add="${d.id}" aria-label="Добавить в корзину: ${esc(d.name)}">В корзину</button>`}
function syncActs(){$$('[data-act]').forEach(e=>{const d=DISHES.find(x=>x.id==e.dataset.act);e.innerHTML=actHTML(d)})}
function reveal(root=document){const els=$$('.rv:not(.in)',root);if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('in'));return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});els.forEach(e=>io.observe(e))}

function renderStatic(){
 $('#hA1').innerHTML=Art.svg('pizza','Пепперони',1);$('#hA2').innerHTML=Art.svg('rolls','Филадельфия классическая',0);$('#hA3').innerHTML=Art.svg('burgers','Классик',0);
 $('#catGrid').innerHTML=C.map(c=>`<button class="cat rv" type="button" data-cat="${c.id}" style="--c1:${c.c[0]};--c2:${c.c[1]}"><span class="cat__a">${Art.svg(c.id,c.name,0)}</span><span><b>${c.name}</b><small>${DISHES.filter(d=>d.cat==c.id).length} блюда · от ${rub(Math.min(...DISHES.filter(d=>d.cat==c.id).map(d=>d.price)))}</small></span></button>`).join('');
 $('#hitRow').innerHTML=DISHES.filter(d=>d.tags.includes('hit')).map(card).join('');
 $('#chips').innerHTML=C.map(c=>`<button class="chip" type="button" data-chip="${c.id}" aria-pressed="false">${c.name}</button>`).join('');
 $('#aboutT').innerHTML=S.about.map(p=>`<p>${esc(p)}</p>`).join('');
 const opts=B.map(b=>`<option value="${b.id}">${b.city}</option>`).join('');$('#hBranch').innerHTML=opts;$('#fBranch').innerHTML=B.map(b=>`<option value="${b.id}">${b.name}</option>`).join('');
 $('#dTabs').innerHTML=B.map(b=>`<button class="tab" type="button" data-view="${b.id}" style="--tc:${b.color}" aria-pressed="false"><i></i>${b.city}</button>`).join('');
 $('#bGrid').innerHTML=B.map(b=>{const[la,lo]=b.center;return `<article class="bc rv" style="--bc:${b.color}" id="b-${b.id}"><iframe loading="lazy" title="Карта: ${esc(b.name)}" src="https://yandex.ru/map-widget/v1/?ll=${lo}%2C${la}&z=15&pt=${lo}%2C${la}%2Cpm2rdm"></iframe><div class="bc__b"><h3>${esc(b.name)}</h3><span class="open" data-open="${b.id}"></span><p>📍 ${esc(b.address)}</p><p>🕐 Ежедневно ${b.open}–${b.close}</p><a class="tel" href="tel:${b.phone.replace(/[^+\d]/g,'')}">${esc(b.phone)}</a><div class="bc__a"><button class="btn btn--primary" type="button" data-order="${b.id}">Заказать здесь</button><a class="btn btn--line" target="_blank" rel="noopener" href="https://yandex.ru/maps/?rtext=~${la}%2C${lo}&rtt=auto">Маршрут</a></div></div></article>`}).join('');
 updOpen();
}
const updOpen=()=>$$('[data-open]').forEach(e=>{const b=branch(e.dataset.open),o=isOpen(b);e.textContent=o?'Открыто до '+b.close:'Закрыто · откроется в '+b.open;e.classList.toggle('off',!o)});
function renderMenu(){
 $$('[data-chip]').forEach(b=>b.setAttribute('aria-pressed',String(!state.q&&b.dataset.chip==state.cat)));
 const q=state.q.trim().toLowerCase(),list=q?DISHES.filter(d=>(d.name+' '+d.comp+' '+d.desc).toLowerCase().includes(q)):DISHES.filter(d=>d.cat==state.cat);
 $('#dishGrid').innerHTML=list.map(card).join('');$('#noRes').hidden=list.length>0;syncActs();reveal($('#dishGrid'));
}

/* ---------- корзина ---------- */
const items=()=>Object.entries(state.cart).map(([id,q])=>({d:DISHES.find(x=>x.id==id),q})).filter(x=>x.d&&x.q>0);
function totals(){const it=items(),b=branch(),sub=it.reduce((s,x)=>s+x.d.price*x.q,0),del=state.mode=='delivery',fee=del&&sub>0&&sub<b.freeFrom?b.fee:0;return{it,b,sub,del,fee,total:sub+fee,count:it.reduce((s,x)=>s+x.q,0)}}
function setQty(id,q){if(q<=0)delete state.cart[id];else state.cart[id]=Math.min(q,50);store.set('vk_cart',state.cart);syncActs();renderCart()}
function renderCart(){const t=totals();
 $('#cartList').innerHTML=t.it.map(({d,q})=>{const c=cat(d.cat);return `<li class="ci" style="--c1:${c.c[0]};--c2:${c.c[1]}"><span class="ci__a">${Art.svg(d.cat,d.name,d.v)}</span><div><b>${esc(d.name)}</b><small>${rub(d.price)} · ${esc(d.w)}</small></div><div class="ci__r"><div class="step"><button type="button" data-dec="${d.id}" aria-label="Убрать одну порцию: ${esc(d.name)}">−</button><span>${q}</span><button type="button" data-inc="${d.id}" aria-label="Добавить: ${esc(d.name)}">+</button></div><button class="rm" type="button" data-rm="${d.id}" aria-label="Удалить из корзины: ${esc(d.name)}">Удалить</button></div></li>`}).join('');
 $('#cartEmpty').hidden=t.count>0;$('#orderForm').hidden=t.count==0;
 const fb=$('#freeBar');fb.hidden=!(t.del&&t.count);if(!fb.hidden){const left=t.b.freeFrom-t.sub;$('#freeTxt').textContent=left>0?`Ещё ${rub(left)} — и доставка бесплатно`:'Доставка бесплатная 🎉';$('#freeFill').style.width=Math.min(100,t.sub/t.b.freeFrom*100)+'%'}
 $('#sSub').textContent=rub(t.sub);$('#sFee').textContent=t.del?(t.fee?rub(t.fee):'бесплатно'):'—';$('#sTot').textContent=rub(t.total);
 $('#submitBtn').textContent=t.count?`Оформить заказ · ${rub(t.total)}`:'Оформить заказ';
 $('#hCount').textContent=t.count;$('#hSum').textContent=t.count?rub(t.sub):'';$('#tabSum').textContent=t.count?rub(t.sub):'Корзина';const tc=$('#tabCount');tc.hidden=!t.count;tc.textContent=t.count;$('#tabCart').classList.toggle('has',t.count>0);
 $('#addrWrap').hidden=!t.del;
 $('#demoNote').textContent=S.orderEndpoint?'':'Отправка заказов в MAX пока не подключена — см. README.';
}
let lastFocus=null;
function openCart(){lastFocus=document.activeElement;$('#scrim').hidden=false;$('#cart').hidden=false;document.body.classList.add('lock');void $('#cart').offsetWidth;$('#scrim').classList.add('open');$('#cart').classList.add('open');$('#cartClose').focus()}
function closeCart(){$('#scrim').classList.remove('open');$('#cart').classList.remove('open');document.body.classList.remove('lock');setTimeout(()=>{$('#scrim').hidden=true;$('#cart').hidden=true},380);if(lastFocus)lastFocus.focus()}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)}
function setBranch(id,say){state.branch=id;store.set('vk_branch',id);$('#hBranch').value=id;$('#fBranch').value=id;$('#fEta').textContent=branch().eta;renderCart();if(say)toast('Филиал: '+branch().city)}

/* ---------- форма заказа ---------- */
const F=$('#orderForm'),el=n=>F.elements[n];
function fmtPhone(v){let d=v.replace(/\D/g,'');if(!d)return'';if(d[0]=='8')d='7'+d.slice(1);else if(d[0]!='7')d='7'+d;d=d.slice(0,11);let r='+7';if(d.length>1)r+=' ('+d.slice(1,4);if(d.length>=4)r+=') '+d.slice(4,7);if(d.length>=7)r+='-'+d.slice(7,9);if(d.length>=9)r+='-'+d.slice(9,11);return r}
function validate(){const t=totals(),e={},nm=el('cname').value.trim(),ph=el('phone').value.replace(/\D/g,'');
 if(nm.length<2||!/[A-Za-zА-Яа-яЁё]/.test(nm))e.cname='Укажите имя';
 if(!(ph.length==11&&ph[0]=='7'))e.phone='Введите номер полностью: +7 (900) 000-00-00';
 if(t.del&&el('address').value.trim().length<6)e.address='Укажите улицу, дом и квартиру';
 if(!el('consent').checked)e.consent='Нужно согласие на обработку данных';
 if(!t.count)e.form='Корзина пуста';else if(t.del&&t.sub<t.b.min)e.form=`Минимальный заказ на доставку в этот филиал — ${rub(t.b.min)}. Добавьте блюда или выберите самовывоз.`;
 return e}
function showErr(e){['cname','phone','address','consent','form'].forEach(k=>{const s=$('#e-'+k);s.textContent=e[k]||'';const i=el(k);if(i&&i.setAttribute)i.setAttribute('aria-invalid',e[k]?'true':'false')});const first=['cname','phone','address','consent'].find(k=>e[k]);if(first)el(first).focus()}
const orderText=o=>`Заказ ${o.id} · ${o.branchName}\n${o.items.map(i=>`• ${i.name} × ${i.qty} = ${rub(i.price*i.qty)}`).join('\n')}\nБлюда: ${rub(o.subtotal)}${o.mode=='delivery'?'\nДоставка: '+(o.fee?rub(o.fee):'бесплатно'):''}\nИтого: ${rub(o.total)}\n\n${o.mode=='delivery'?'Доставка: '+o.customer.address:'Самовывоз'}\n${o.customer.name}, ${o.customer.phone}${o.customer.comment?'\nКомментарий: '+o.customer.comment:''}`;
function buildOrder(){const t=totals();return{id:'В'+Date.now().toString(36).toUpperCase().slice(-6),branchId:t.b.id,branchName:t.b.name,mode:state.mode,items:t.it.map(x=>({id:x.d.id,name:x.d.name,qty:x.q,price:x.d.price})),subtotal:t.sub,fee:t.fee,total:t.total,customer:{name:el('cname').value.trim(),phone:el('phone').value,address:t.del?el('address').value.trim():'',comment:el('comment').value.trim()},consent:true,createdAt:new Date().toISOString()}}
function copy(txt){if(navigator.clipboard)return navigator.clipboard.writeText(txt).then(()=>toast('Заказ скопирован'),()=>{});const a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('Заказ скопирован')}catch(e){}a.remove()}
function showRes(html,cb){$('#cartMain').hidden=true;const r=$('#orderRes');r.hidden=false;r.innerHTML='<div class="res">'+html+'</div>';r.querySelector('h3').setAttribute('tabindex','-1');r.querySelector('h3').focus();if(cb)cb(r)}
function backToForm(){$('#orderRes').hidden=true;$('#cartMain').hidden=false}
let sending=false;
F.addEventListener('submit',async ev=>{ev.preventDefault();if(sending)return;const e=validate();showErr(e);if(Object.keys(e).length)return;if(F.elements.website.value)return;
 const o=buildOrder(),txt=orderText(o),b=branch(o.branchId),tel=b.phone.replace(/[^+\d]/g,'');
 if(!S.orderEndpoint){showRes(`<h3>Заказ пока не отправлен</h3><p class="warn">Онлайн-отправка заказов в MAX ещё не подключена к этому сайту, поэтому заказ никуда не ушёл. Позвоните в филиал или скопируйте заказ.</p><pre></pre><a class="btn btn--primary" href="tel:${tel}">Позвонить: ${esc(b.phone)}</a><button class="btn btn--line" type="button" data-copy>Скопировать заказ</button><button class="btn btn--line" type="button" data-back>Вернуться к заказу</button>`,r=>{r.querySelector('pre').textContent=txt;r.querySelector('[data-copy]').onclick=()=>copy(txt);r.querySelector('[data-back]').onclick=backToForm});return}
 sending=true;const btn=$('#submitBtn');btn.disabled=true;btn.textContent='Отправляем…';
 try{const r=await fetch(S.orderEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});if(!r.ok)throw new Error(r.status);
  state.cart={};store.set('vk_cart',state.cart);syncActs();renderCart();showRes(`<h3>Спасибо! Заказ ${o.id} принят</h3><p>Филиал «${esc(b.city)}» получил заказ и скоро свяжется с вами по номеру ${esc(o.customer.phone)}.</p><button class="btn btn--primary" type="button" data-back>Отлично</button>`,r=>r.querySelector('[data-back]').onclick=()=>{backToForm();closeCart()});F.reset();setBranch(o.branchId)}
 catch(err){showRes(`<h3>Не удалось отправить</h3><p class="warn">Заказ не ушёл, корзина сохранена. Позвоните в филиал или попробуйте ещё раз.</p><a class="btn btn--primary" href="tel:${tel}">Позвонить: ${esc(b.phone)}</a><button class="btn btn--line" type="button" data-copy>Скопировать заказ</button><button class="btn btn--line" type="button" data-back>Попробовать снова</button>`,r=>{r.querySelector('[data-copy]').onclick=()=>copy(txt);r.querySelector('[data-back]').onclick=backToForm})}
 finally{sending=false;btn.disabled=false;renderCart()}});
el('phone').addEventListener('input',e=>{e.target.value=fmtPhone(e.target.value)});
$$('input[name=mode]',F).forEach(r=>r.addEventListener('change',()=>{state.mode=r.value;if(r.checked)renderCart()}));
$('#fBranch').addEventListener('change',e=>setBranch(e.target.value,true));$('#hBranch').addEventListener('change',e=>setBranch(e.target.value,true));

/* ---------- карта ---------- */
const loadJS=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
const loadCSS=u=>{const l=document.createElement('link');l.rel='stylesheet';l.href=u;document.head.appendChild(l)};
async function geocodeNominatim(q){const r=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=ru&q='+encodeURIComponent(/рязан/i.test(q)?q:q+', Рязанская область'));const j=await r.json();return j[0]?[+j[0].lat,+j[0].lon]:null}
async function leafletMap(node){loadCSS('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');await loadJS('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js');node.innerHTML='';
 const m=L.map(node,{scrollWheelZoom:false,dragging:!L.Browser.mobile,tap:false}).setView(branch().center,9);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(m);
 const P={};B.forEach(b=>{P[b.id]=L.polygon(b.poly,{color:b.color,fillColor:b.color,weight:2,fillOpacity:.22}).addTo(m).bindTooltip(b.name);L.circleMarker(b.center,{radius:7,color:'#fff',weight:2,fillColor:b.color,fillOpacity:1}).addTo(m).bindPopup(`<b>${esc(b.name)}</b><br>${esc(b.address)}`)});let pin;
 return{kind:'OpenStreetMap',focus(id){B.forEach(b=>P[b.id].setStyle({fillOpacity:b.id==id?.4:.1,weight:b.id==id?3:1.5}));m.fitBounds(P[id].getBounds(),{padding:[20,20]})},onClick(cb){m.on('click',e=>cb([e.latlng.lat,e.latlng.lng]))},pin(p){if(pin)m.removeLayer(pin);pin=L.marker(p).addTo(m);m.panTo(p)},geocode:geocodeNominatim}}
async function yandexMap(node){await loadJS('https://api-maps.yandex.ru/2.1/?lang=ru_RU&apikey='+encodeURIComponent(S.ymapsKey));await new Promise(r=>ymaps.ready(r));node.innerHTML='';
 const m=new ymaps.Map(node,{center:branch().center,zoom:9,controls:['zoomControl']},{suppressMapOpenBlock:true});m.behaviors.disable('scrollZoom');const P={};
 B.forEach(b=>{P[b.id]=new ymaps.Polygon([b.poly],{hintContent:b.name},{fillColor:b.color+'40',strokeColor:b.color,strokeWidth:3});m.geoObjects.add(P[b.id]);m.geoObjects.add(new ymaps.Placemark(b.center,{balloonContent:`<b>${esc(b.name)}</b><br>${esc(b.address)}`},{preset:'islands#dotIcon',iconColor:b.color}))});let pin;
 return{kind:'Яндекс.Карты',focus(id){B.forEach(b=>P[b.id].options.set({fillColor:b.color+(b.id==id?'66':'1a'),strokeWidth:b.id==id?4:2}));m.setBounds(P[id].geometry.getBounds(),{checkZoomRange:true,zoomMargin:30})},onClick(cb){m.events.add('click',e=>cb(e.get('coords')))},pin(p){if(pin)m.geoObjects.remove(pin);pin=new ymaps.Placemark(p);m.geoObjects.add(pin);m.setCenter(p)},async geocode(q){const r=await ymaps.geocode(/рязан/i.test(q)?q:q+', Рязанская область',{results:1});const g=r.geoObjects.get(0);return g?g.geometry.getCoordinates():null}}}
let MAP=null,mapP=null;
function initMap(){if(mapP)return mapP;const node=$('#map');mapP=(async()=>{try{MAP=S.ymapsKey?await yandexMap(node):await leafletMap(node)}catch(e){try{MAP=await leafletMap(node);$('#mapNote').textContent='Яндекс.Карты не загрузились — показан запасной вариант OpenStreetMap.'}catch(e2){node.innerHTML='<p class="mapload">Карта недоступна. Проверьте адрес по телефону филиала.</p>';return null}}
 if(!$('#mapNote').textContent)$('#mapNote').textContent=S.ymapsKey?'':'Сейчас показана карта OpenStreetMap: чтобы подключить Яндекс.Карты, укажите ключ в data.js (ymapsKey).';
 MAP.onClick(p=>verdict(p,'точка на карте'));MAP.focus(state.view);return MAP})();return mapP}
function setView(id){state.view=id;$$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view==id)));const b=branch(id);
 $('#zInfo').innerHTML=`<div><dt>Доставка</dt><dd>${rub(b.fee)}</dd></div><div><dt>Бесплатно от</dt><dd>${rub(b.freeFrom)}</dd></div><div><dt>Мин. заказ</dt><dd>${rub(b.min)}</dd></div><div><dt>Время</dt><dd>${b.eta} мин</dd></div>`;if(MAP)MAP.focus(id)}
function verdict(p,label){const v=$('#verdict');if(MAP)MAP.pin(p);const z=findZone(p);
 if(z){v.className='verdict ok';v.innerHTML=`✅ Доставляем! Обслуживает «${esc(z.name)}»: ${z.eta} мин, доставка ${rub(z.fee)}, бесплатно от ${rub(z.freeFrom)}.<button class="btn btn--primary" type="button" id="useZone">Заказать из этого филиала</button>`;setView(z.id);$('#useZone').onclick=()=>{setBranch(z.id,true);if(label!='точка на карте'&&!el('address').value)el('address').value=$('#addr').value;location.hash='#menu'}}
 else{v.className='verdict no';v.textContent='❌ Этот адрес вне зон доставки. Вы можете сделать заказ на самовывоз в ближайшем филиале.'}}
$('#addrForm').addEventListener('submit',async e=>{e.preventDefault();const q=$('#addr').value.trim(),v=$('#verdict');if(q.length<3){v.className='verdict no';v.textContent='Введите адрес.';return}
 v.className='verdict wait';v.textContent='Ищем адрес…';try{const m=await initMap();const p=await (m||{geocode:geocodeNominatim}).geocode(q);if(!p){v.className='verdict no';v.textContent='Адрес не найден. Уточните город и улицу или нажмите на карту.';return}verdict(p,q)}catch(err){v.className='verdict no';v.textContent='Поиск адреса сейчас недоступен. Нажмите на карту, чтобы проверить точку.'}});

/* ---------- события ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const g=a=>t.getAttribute(a);
 if(t.dataset.add){setQty(t.dataset.add,1);$('#cartBtn').classList.remove('bump');void $('#cartBtn').offsetWidth;$('#cartBtn').classList.add('bump');toast('Добавлено: '+DISHES.find(d=>d.id==t.dataset.add).name)}
 else if(t.dataset.inc)setQty(t.dataset.inc,(state.cart[t.dataset.inc]||0)+1);
 else if(t.dataset.dec)setQty(t.dataset.dec,(state.cart[t.dataset.dec]||0)-1);
 else if(t.dataset.rm)setQty(t.dataset.rm,0);
 else if(t.dataset.cat){state.cat=t.dataset.cat;state.q='';$('#q').value='';renderMenu();location.hash='#menu';document.getElementById('menu').scrollIntoView({behavior:'smooth'})}
 else if(t.dataset.chip){state.cat=t.dataset.chip;state.q='';$('#q').value='';renderMenu()}
 else if(t.dataset.view){setView(t.dataset.view);initMap()}
 else if(t.dataset.order){setBranch(t.dataset.order,true);document.getElementById('menu').scrollIntoView({behavior:'smooth'})}
 else if(t.id=='cartBtn'||t.id=='tabCart')openCart();
 else if(t.id=='cartClose')closeCart();
 else if(t.id=='privBtn'||t.hasAttribute('data-priv'))$('#privacy').showModal()});
$('#scrim').addEventListener('click',closeCart);
document.addEventListener('keydown',e=>{const c=$('#cart');if(c.hidden)return;if(e.key=='Escape')closeCart();if(e.key=='Tab'){const f=$$('button,input,select,textarea,a[href]',c).filter(x=>!x.disabled&&x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}});
$('#q').addEventListener('input',e=>{state.q=e.target.value;renderMenu()});
$('#privacy').addEventListener('click',e=>{if(e.target==e.currentTarget)e.currentTarget.close()});

/* ---------- запуск ---------- */
renderStatic();renderMenu();setBranch(state.branch);setView(state.view);reveal();
const dl=$('#delivery');if('IntersectionObserver'in window){new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){initMap();o.disconnect()}},{rootMargin:'500px'}).observe(dl)}else initMap();
const nearMap=()=>{if(mapP)return;if(dl.getBoundingClientRect().top<innerHeight*2){initMap()}};addEventListener('scroll',nearMap,{passive:true});setTimeout(nearMap,1500);
if('IntersectionObserver'in window){const so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)$$('.tabbar a,.nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+x.target.id))}),{rootMargin:'-45% 0px -50% 0px'});['top','menu','delivery','branches'].forEach(i=>so.observe(document.getElementById(i)))}
setInterval(updOpen,60000);
const ld={'@context':'https://schema.org','@graph':B.map(b=>({'@type':'Restaurant',name:S.brand+' — '+b.city,url:S.url,telephone:b.phone,servesCuisine:['Японская','Итальянская','Американская','Паназиатская'],address:{'@type':'PostalAddress',streetAddress:b.address,addressLocality:b.city,addressRegion:'Рязанская область',addressCountry:'RU'},geo:{'@type':'GeoCoordinates',latitude:b.center[0],longitude:b.center[1]},openingHours:`Mo-Su ${b.open}-${b.close}`,hasMenu:S.url+'#menu'}))};
const sc=document.createElement('script');sc.type='application/ld+json';sc.textContent=JSON.stringify(ld);document.head.appendChild(sc);
window.__app={state,DISHES,validate,totals,fmtPhone,findZone,inside,setQty};
})();