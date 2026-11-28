/* Cloudflare Worker: принимает заказ с сайта и отправляет в чат MAX нужного филиала.
   НЕ ПРОТЕСТИРОВАНО с реальным ботом MAX — проверьте на тестовом чате до запуска.
   Секреты (Settings → Variables → Secrets):
     MAX_BOT_TOKEN  — токен бота MAX (создаётся на https://business.max.ru → Чат-боты)
     MAX_CHAT_ryazan, MAX_CHAT_kasimov, MAX_CHAT_skopin, MAX_CHAT_sasovo — chat_id чатов филиалов
   Переменная ALLOWED_ORIGIN — адрес сайта, например https://didigood0401.github.io */
export default{async fetch(req,env){
 const cors={'Access-Control-Allow-Origin':env.ALLOWED_ORIGIN||'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST,OPTIONS'};
 if(req.method==='OPTIONS')return new Response(null,{headers:cors});
 if(req.method!=='POST')return new Response('Method not allowed',{status:405,headers:cors});
 let o;try{o=await req.json()}catch{return new Response('Bad JSON',{status:400,headers:cors})}
 const chat=env['MAX_CHAT_'+o.branchId];
 if(!chat||!o.consent||!Array.isArray(o.items)||!o.items.length||!o.customer||!o.customer.phone)return new Response('Bad order',{status:400,headers:cors});
 const rub=n=>n+' ₽';
 const text=`🆕 Заказ ${o.id} · ${o.branchName}\n`+o.items.map(i=>`• ${String(i.name).slice(0,80)} × ${i.qty|0} = ${rub(i.price*i.qty)}`).join('\n')+`\n\nИтого: ${rub(o.total)} (доставка: ${rub(o.fee)})\n${o.mode==='delivery'?'Доставка: '+String(o.customer.address).slice(0,200):'Самовывоз'}\n${String(o.customer.name).slice(0,60)}, ${String(o.customer.phone).slice(0,20)}`+(o.customer.comment?`\nКомментарий: ${String(o.customer.comment).slice(0,300)}`:'');
 const r=await fetch('https://platform-api.max.ru/messages?chat_id='+encodeURIComponent(chat),{method:'POST',headers:{'Authorization':env.MAX_BOT_TOKEN,'Content-Type':'application/json'},body:JSON.stringify({text})});
 return new Response(r.ok?'ok':'MAX error '+r.status,{status:r.ok?200:502,headers:cors});
}}