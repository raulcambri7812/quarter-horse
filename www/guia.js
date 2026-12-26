/* Guía para jugadores nuevos: señala el botón real de cada paso y avanza cuando el jugador lo hace.
   Solo lee el estado del juego (G, UI, AUC). Guarda su avance en G.guia; una partida sin G.guia nunca la ve. */
(function(){
  const css=document.createElement('style');css.textContent=`
  #gFoco{position:fixed;z-index:60;border-radius:14px;box-shadow:0 0 0 3px #f0c75e,0 0 0 9999px rgba(4,8,6,.6);pointer-events:none;transition:left .2s,top .2s,width .2s,height .2s}
  #gFoco.no{box-shadow:none}
  #gCaja{position:fixed;z-index:61;left:12px;right:12px;max-width:440px;margin:0 auto;background:#fff6e2;color:#21190f;border:2px solid #d4a83c;border-radius:16px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.55);font:400 16px/1.4 'Source Sans 3',sans-serif}
  #gCaja b.t{display:block;font:700 19px/1.2 Oswald,sans-serif;margin-bottom:3px}
  #gCaja .p{display:flex;gap:4px;margin-bottom:8px}#gCaja .p i{flex:1;height:5px;border-radius:3px;background:#dccfae}#gCaja .p i.on{background:#2d7a4c}
  #gCaja .f{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-top:8px}
  #gCaja button{font:700 16px Oswald,sans-serif;min-height:42px;border:0;border-radius:10px;padding:0 18px;background:#2d7a4c;color:#fff}
  #gCaja button.s{background:none;color:#6b5a3a;padding:0;font:600 14px 'Source Sans 3',sans-serif;text-decoration:underline}
  @media(prefers-reduced-motion:reduce){#gFoco{transition:none}}`;document.head.append(css);
  const EN={
"Así termina una carrera": "That is a race",
"Arriba ves tu lugar y lo que ganaste. Si no ganó, es normal: apenas lo estás conociendo. Toca Continuar.": "Above you see your finish and what you earned. If it did not win, that is normal: you are still getting to know it. Tap Continue.",
"Se lo llevó otra cuadra": "Another stable got it",
"Pasa seguido y no perdiste dinero. Sal y vamos por otro.": "It happens a lot and you lost no money. Leave and we will find another.",
"Remate en vivo": "Live auction",
"Aquí compites contra otras cuadras. Lo detuve para que lo veas con calma: pon tu tope y el juego puja por ti hasta esa cantidad.": "You bid against other stables here. I paused it so you can take a look: set your limit and the game bids for you up to that amount.",
"Empezar remate": "Start auction",
"Vas ganando": "You are winning",
"Espera a que el rematador cuente. Si te pasan, puedes subir o retirarte.": "Wait for the auctioneer to count. If you are outbid, you can raise or drop out.",
"Pon tu tope": "Set your limit",
"Toca aquí y el juego sube tu oferta solo, sin pasarse de la cantidad de la izquierda.": "Tap here and the game raises your bid for you, never above the amount on the left.",
"Compra tu primer caballo": "Buy your first horse",
"Tienes ": "You have ",
" y la cuadra vacía. Los caballos se compran en el Mercado.": " and an empty stable. Horses are bought in the Market.",
"Entra a la Subasta": "Open the Auction",
"Aquí salen caballos nuevos cada semana.": "New horses come up here every week.",
"Esta semana no hay uno bueno para empezar": "No good starter horse this week",
"Avanza una semana y salen caballos nuevos.": "Advance one week and new horses will come up.",
"Mira todos los lotes": "See every lot",
"Quita el filtro para ver el que te recomiendo.": "Clear the filter to see the one I recommend.",
"Este te conviene: ": "A good pick: ",
" por unos ": " for about ",
". Te queda dinero para inscripciones y clínica, que es lo que más se olvida.": ". You keep money for entry fees and the vet, which is what most people forget.",
"¡Ya es tuyo!": "It is yours!",
"Vamos a conocerlo.": "Let us meet it.",
"La ficha de tu caballo": "Your horse’s profile",
"Velocidad, Arranque y Resistencia dicen qué tan bueno es. La Condición es su energía: con menos de 40 no puede correr. Su distancia ideal se descubre corriéndolo.": "Speed, Start and Stamina tell you how good it is. Condition is its energy: below 40 it cannot race. You find its ideal distance by racing it.",
"Entendido": "Got it",
"Conoce a tu caballo": "Meet your horse",
"Tus corredores viven en la Cuadra.": "Your runners live in the Stable.",
"Toca su tarjeta para abrir su ficha.": "Tap its card to open its profile.",
"Hoy no puede correr": "It cannot race today",
"Necesita descansar o recuperarse. Avanza una semana y seguimos.": "It needs rest or recovery. Advance one week and we will go on.",
"Todo listo": "All set",
"El porcentaje es su probabilidad de ganar. Puedes cambiar jinete y número de arrancada, o dejarlo así y correr.": "The percentage is its chance to win. You can change the jockey and gate number, or leave it and race.",
"No hay carrera para él esta semana": "No race for it this week",
"Avanza una semana: salen carreras nuevas.": "Advance one week: new races come up.",
"A la pista": "To the track",
"Vamos a inscribirlo en su primera carrera contigo.": "Let us enter it in its first race with you.",
"Elige ": "Pick ",
" yardas": " yards",
"Cada caballo tiene su distancia. Aquí es donde mejor oportunidad tiene esta semana.": "Every horse has its distance. This is its best chance this week.",
"Esta carrera le queda": "This race fits",
"Compara el rating del lote con el de tu caballo (": "Compare the field rating with your horse’s (",
" aquí). En esta nadie te lo puede reclamar.": " here). Nobody can claim it from you in this one.",
"Entrena una vez": "Train once",
"Mejora al caballo, pero le quita 15 de condición. Después de correr y entrenar, le toca descanso.": "It improves the horse but costs 15 condition. After racing and training, it needs rest.",
"Ahora, a mejorarlo": "Now, make it better",
"Entre carrera y carrera se entrena. Regresa a tu Cuadra.": "You train between races. Go back to your Stable.",
"Abre su ficha": "Open its profile",
"Ahí están los entrenamientos.": "Training is in there.",
"Pasa la semana": "Advance the week",
"Tu caballo quedó cansado, así que no lo entrenes hoy. ": "Your horse is tired, so do not train it today. ",
"Tu caballo descansa, pagas su mantenimiento y salen carreras y subastas nuevas.": "Your horse rests, you pay its upkeep, and new races and auctions come up.",
"Tu reporte semanal": "Your weekly report",
"Aquí ves cuánto gastaste, cuánto ganaste y qué pasó en el hipódromo. Ciérralo cuando termines.": "Here you see what you spent, what you earned and what happened at the track. Close it when you are done.",
"Terminar la guía": "Finish the guide",
"Saltar guía": "Skip guide",
"La guía está en el menú ⋯ → Cómo se juega": "You can find the guide in the ⋯ menu, under How to play",
"Ya sabes lo básico": "You know the basics",
"Compra, corre, entrena y descansa: así se lleva una cuadra. ¿Qué quieres hacer ahora?": "Buy, race, train and rest: that is how you run a stable. What do you want to do now?",
"Correr otra vez": "Race again",
"Criar mis propios potros": "Breed my own foals",
"Ver los clásicos y la Triple Corona": "See the classics and the Triple Crown",
"Retar a un amigo en Parejeras": "Challenge a friend to a match race",
"Leer el manual completo": "Read the full manual",
"Seguir por mi cuenta": "Carry on by myself",
"¿Es tu primera vez aquí?": "Is this your first time here?",
"Te acompaño mientras compras tu primer caballo, lo corres y pasas tu primera semana. Juegas de verdad: lo que ganes se queda contigo.": "I will be with you while you buy your first horse, race it and finish your first week. It is the real game: you keep what you win.",
"Enséñame jugando": "Teach me as I play",
"Prefiero leer el manual": "I would rather read the manual",
"Ya sé jugar": "I know how to play"
};
  const _=t=>window.QH_LANG==='en'?(EN[t]||t):t;
  const PASOS=['compra','conoce','corre','entrena','semana'];
  const q=s=>document.querySelector(s), vis=s=>{const e=q(s);return !!e&&!e.classList.contains('hidden');};
  const g=()=>typeof G!=='undefined'&&G&&G.guia&&!G.guia.fin?G.guia:null;
  const mio=()=>G.horses.filter(h=>h.status==='race'&&!isFoal(h)&&!h.listed).sort((a,b)=>rating(b)-rating(a))[0];
  let foco,caja,clave='',lote=null,t0=0;

  /* el mejor corredor que no se coma el dinero: rating alto, sano y barato (máx. 1/4 del capital) */
  function mejorLote(){
    const ok=(G.auction||[]).filter(a=>a.status==='race'&&!isFoal(a)&&!a.usaK&&!a.rna&&!a.inj&&a.cond>=60&&a.age>=104&&(a.rs||0)<MAXRS);
    if(lote&&ok.some(a=>a.id===lote))return ok.find(a=>a.id===lote);
    for(const parte of [.25,.4,.7]){const c=ok.filter(a=>a.price<=G.money*parte);if(c.length){const m=c.sort((a,b)=>rating(b)-rating(a))[0];lote=m.id;return m;}}
    return null;}
  /* la carrera con mejor oportunidad, sin riesgo de que se lo reclamen */
  function mejorCarrera(h){
    const c=G.races.filter(r=>!r.ran&&r.tier!=='claim'&&!r.fut&&!r.aaf&&!r.aafq&&!r.cc&&rOK(r,h)&&r.fee<=G.money*.1);
    return c.map(r=>[winProb(h,r),r]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])[0]||null;}

  function remate(s,paso){const A=AUC;
        if(!A.g&&!A.done){A.g=1;A.mx=Math.max(aucMinBid(A),Math.min(G.money,Math.round((A.h.price||0)*1.4/50)*50));const e=q('#amx');if(e)e.value=A.mx;}
        if(A.done)return {k:'afin',paso,el:'[data-act=aucexit]',t:_("Se lo llevó otra cuadra"),x:_("Pasa seguido y no perdiste dinero. Sal y vamos por otro.")};
        if(!s.remate){if(A.timer)aucStop();return {k:'aini',paso,el:null,t:_("Remate en vivo"),x:_("Aquí compites contra otras cuadras. Lo detuve para que lo veas con calma: pon tu tope y el juego puja por ti hasta esa cantidad."),ok:[_("Empezar remate"),()=>{s.remate=1;aucSheet();aucStart(A);}]};}
        if(A.lead==='me')return {k:'agano',paso,el:'#aucb',no:1,t:_("Vas ganando"),x:_("Espera a que el rematador cuente. Si te pasan, puedes subir o retirarte.")};
        if(+A.mx&&+A.mx<aucMinBid(A))return {k:'apaso',paso,el:'[data-act=aucpass]',t:b2('Ya pasó de tu tope','It went over your limit'),x:b2('Retírate: no te cuesta nada y hay más caballos. Pagar de más es el error más común.','Drop out: it costs you nothing and there are more horses. Overpaying is the most common mistake.')};
        return {k:'apuja',paso,el:'[data-act=aucmax]',t:_("Pon tu tope"),x:_("Toca aquí y el juego sube tu oferta solo, sin pasarse de la cantidad de la izquierda.")};}

  /* ---------- guías cortas: criar, vender y parejeras ---------- */
  const b2=(es,en)=>window.QH_LANG==='en'?en:es, SIG=()=>b2('Siguiente','Next');
  const MINI={criar:4,vender:4,parejeras:5};
  const visto=k=>{const o=G.guia=G.guia||{fin:1,salto:1};(o.m=o.m||{})[k]=1;};
  const acaba=()=>{visto(G.mini.k);G.mini=null;save();};
  function mejorYegua(){const c=(G.auction||[]).filter(a=>(a.sex==='H'||a.sex==='F')&&a.lot==='mare'&&!a.rna&&!a.preg);
    for(const p of [.3,.5,.8]){const o=c.filter(a=>a.price<=G.money*p).sort((a,b)=>rating(b)-rating(a));if(o.length){const z=o.find(a=>a.id===G.mini.lote)||o[0];G.mini.lote=z.id;return z;}}return null;}
  function mini(){const s=G.mini,hoja=vis('#sheet');if(!s||vis('#race'))return null;const m=pasoMini(s,hoja);if(m)m.n=MINI[s.k];return m;}
  function pasoMini(s,hoja){
    if(s.k==='criar'){
      if(s.y){const m=H(s.y);if(!m||m.preg)return hoja?null:{k:'cfin',paso:3,el:null,t:b2('¡Va un potro en camino!','A foal is on the way!'),x:b2('Nace en 4 semanas y lo encuentras en el Rancho. Mientras, sigue corriendo y pasando semanas.','It is born in 4 weeks and you will find it in the Ranch. Meanwhile, keep racing and advancing weeks.'),ok:[b2('Entendido','Got it'),acaba]};}
      const ys=G.horses.filter(isMare);
      if(!ys.length){
        if(hoja&&typeof AUC!=='undefined'&&AUC)return AUC.done&&/tuyo/.test(AUC.done)?{k:'cmia',paso:0,el:'[data-act=aucexit]',t:b2('Ya es tuya','She is yours'),x:b2('Toca Salir.','Tap Leave.')}:remate(s,0);
        if(hoja)return null;
        if(UI.tab!=='mercado')return {k:'cmer',paso:0,el:'#nav [data-v=mercado]',t:b2('Primero, una yegua de cría','First, a broodmare'),x:b2('No tienes ninguna. Puedes retirar a una yegua corredora desde su ficha o, más fácil, comprar una en el Mercado.','You have none. You can retire a racing mare from her profile or, easier, buy one in the Market.')};
        if(UI.mtab!=='sub')return {k:'csub',paso:0,el:'[data-act=mtab][data-v=sub]',t:b2('Entra a la Subasta','Open the Auction'),x:b2('Ahí se venden las yeguas de cría.','Broodmares are sold there.')};
        if(UI.lot!=='mare')return {k:'cflt',paso:0,el:'[data-act=lot][data-v=mare]',t:b2('Filtra las yeguas','Show only mares'),x:b2('Así ves solo las que sirven para criar.','This way you only see the ones for breeding.')};
        const a=mejorYegua();if(!a)return {k:'cno',paso:0,el:'[data-act=week]',t:b2('Hoy no hay una a tu alcance','None you can afford today'),x:b2('Junta un poco más o avanza una semana: salen lotes nuevos.','Save a bit more or advance one week: new lots come up.')};
        return {k:'cl'+a.id,paso:0,el:'[data-act=aucopen][data-id="'+a.id+'"]',card:1,t:b2('Buena madre: ','Good dam: ')+a.name,x:b2('Rating ','Rating ')+Math.round(rating(a))+b2(' por unos ',' for about ')+fmt(a.price)+b2('. Hereda la mitad de lo que será el potro.','. She passes on half of what the foal will be.')};}
      if(typeof AUC!=='undefined'&&AUC&&AUC.done&&hoja)return {k:'cmia',paso:0,el:'[data-act=aucexit]',t:b2('Ya es tuya','She is yours'),x:b2('Toca Salir y vamos a buscarle pareja.','Tap Leave and we will find her a match.')};
      if(hoja)return null;
      if(UI.tab!=='crianza')return {k:'ccri',paso:1,el:'#nav [data-v=crianza]',t:b2('Vamos a Crianza','Go to Breeding'),x:b2('Aquí juntas a tu yegua con un semental.','Here you pair your mare with a stallion.')};
      const y=H(UI.mare);
      if(!y||!isMare(y)){const o=ys.sort((a,b)=>rating(b)-rating(a))[0];return {k:'cy',paso:1,el:'[data-act=pickmare][data-id="'+o.id+'"]',t:b2('Elige a la madre','Pick the dam'),x:b2('Toca a ','Tap ')+o.name+'.'};}
      const z=UI.sire&&findSire(UI.sire);
      if(!z||related(y,z)){
        if(UI.stype!=='mkt')return {k:'cst',paso:2,el:'[data-act=stype][data-v=mkt]',t:b2('Sementales del Mercado','Market stallions'),x:b2('Pagas su servicio, sin tener que comprarlo.','You pay the stud fee, with no need to buy him.')};
        const o=sireList().filter(x=>!related(y,x)&&!rsSold(x)),pw=x=>rating(x);
        const c=[.1,.2,.5].map(p=>o.filter(x=>sireCost(x)+VET_BREED<=G.money*p).sort((a,b)=>pw(b)-pw(a))[0]).find(Boolean);
        if(!c)return {k:'csin',paso:2,el:null,t:b2('No alcanza para un semental','Not enough for a stallion'),x:b2('Corre algunas carreras para juntar dinero y regresa cuando quieras.','Run some races to raise money and come back any time.'),ok:[b2('Entendido','Got it'),acaba]};
        if(!q('[data-act=picksire][data-id="'+c.id+'"]')){UI.scat=scatOf(c);render();}
        return {k:'cs'+c.id,paso:2,el:'[data-act=picksire][data-id="'+c.id+'"]',card:1,t:b2('Un buen padre: ','A good sire: ')+c.name,x:b2('Su servicio cuesta ','His fee is ')+fmt(sireCost(c))+b2(', más el veterinario. Toca su tarjeta.',', plus the vet. Tap his card.')};}
      s.y=y.id;
      return {k:'cb',paso:3,el:'[data-act=breed]',t:b2('Mira qué puede salir','See what may come out'),x:b2('Arriba está la probabilidad de que salga Excelente, Bueno, Regular o Malo. Padres buenos ayudan, pero no lo aseguran. Si te convence, cruza.','Above is the chance of Excellent, Good, Fair or Poor. Good parents help but do not guarantee it. If you like it, breed.')};}
    if(s.k==='vender'){
      const hs=G.horses.filter(h=>h.status==='race'&&!isFoal(h)&&!h.listed&&!h.syn).sort((a,b)=>rating(a)-rating(b)),v=s.v||0,ir=n=>()=>{s.v=n;save();};
      if(v===4)return {k:'vf',paso:3,el:null,t:b2('¿Cuándo conviene vender?','When should you sell?'),x:b2('Cuando ya no mejora, te cuesta más de lo que gana o necesitas dinero para algo mejor. "Vender ya" paga al instante, pero solo el 80% de su valor.','When it stops improving, costs more than it earns, or you need money for something better. "Sell now" pays at once, but only 80% of its value.'),ok:[b2('Entendido','Got it'),acaba]};
      if(!hs.length)return hoja?null:{k:'v0',paso:0,el:null,t:b2('Aún no tienes qué vender','Nothing to sell yet'),x:b2('Compra o cría un caballo y vuelve a esta guía desde el menú.','Buy or breed a horse and open this guide again from the menu.'),ok:[b2('Entendido','Got it'),acaba]};
      if(hoja&&q('#lp'))return [
        {k:'v1',paso:2,el:'#lp',t:b2('Tú pones el precio','You set the price'),x:b2('Empieza un 10% arriba de su valor. Mientras más pidas, menos probable es que se venda.','It starts 10% above its value. The more you ask, the less likely it sells.'),ok:[SIG(),ir(1)]},
        {k:'v2',paso:2,el:'[data-act=aucsell]',t:b2('Remate en vivo','Live auction'),x:b2('Sale a subasta en este momento. Si nadie llega a tu precio, se queda contigo. Comisión: 6%.','It goes to auction right now. If nobody meets your price, it stays with you. Fee: 6%.'),ok:[SIG(),ir(2)]},
        {k:'v3',paso:2,el:'[data-act=listok]:not([data-usa])',t:b2('Dejarlo en la subasta','Leave it at the auction'),x:b2('Sin prisa: se resuelve cuando pasas la semana.','No rush: it is settled when you advance the week.'),ok:[SIG(),ir(3)]},
        {k:'v4',paso:3,el:'[data-act=listok][data-usa]',t:'Heritage Place, '+b2('EE.UU.','USA'),x:b2('Pagan hasta 35% más, con comisión del 8%. Solo acepta rating 78 o más, o ganadores de Clásicos.','They pay up to 35% more, with an 8% fee. Only rating 78 or higher, or Classic winners.'),ok:[SIG(),()=>{s.v=4;save();closeSheet();}]}][v];
      const h=hs[0];
      if(hoja)return q('#sheetBody [data-act=list][data-id="'+h.id+'"]')?{k:'vl',paso:1,el:'#sheetBody [data-act=list]',t:b2('Toca Subastar','Tap Auction'),x:b2('Todavía no se vende: primero ves tus opciones.','It is not sold yet: first you see your options.')}:null;
      if(UI.tab!=='cuadra')return {k:'vc',paso:0,el:'#nav [data-v=cuadra]',t:b2('Vender un caballo','Sell a horse'),x:b2('Se vende desde su ficha, en la Cuadra.','You sell from its profile, in the Stable.')};
      return {k:'vh',paso:0,el:'[data-act=horse][data-id="'+h.id+'"]',card:1,t:b2('Abre la ficha de ','Open the profile of ')+h.name,x:hs.length>1?b2('Es el de menor rating. Solo vamos a ver cómo se hace; tú decides si lo vendes.','It has your lowest rating. We will just see how it works; selling is up to you.'):b2('Es tu único corredor, así que hoy solo vamos a ver cómo se hace.','It is your only runner, so today we will just see how it works.')};}
    if(s.k==='parejeras'){
      if(hoja)return null;
      if(UI.tab!=='parejeras')return {k:'pn',paso:0,el:'#nav [data-v=parejeras]',t:b2('Carreras de uno contra uno','One-on-one races'),x:b2('Tu caballo contra otro, con apuesta.','Your horse against another, with a bet.')};
      if(PJ.st!=='lobby')return null;
      const ir=n=>()=>{s.v=n;save();};
      return [
        {k:'p1',paso:0,el:'[data-act=pjrst]',t:b2('Practica contra una cuadra','Practice against a stable'),x:b2('Eliges caballo y distancia, y retas a una cuadra del juego. No necesitas otro jugador. Empieza por aquí.','You choose horse and distance and challenge a stable in the game. No other player needed. Start here.'),ok:[SIG(),ir(1)]},
        {k:'p2',paso:1,el:'#pjBetR',t:b2('Cuida tu apuesta','Mind your bet'),x:b2('Es dinero del juego, pero el que pierde lo paga. Apuesta poco hasta conocer a tu caballo: también se puede lesionar.','It is game money, but the loser pays. Bet little until you know your horse: it can also get injured.'),ok:[SIG(),ir(2)]},
        {k:'p3',paso:2,el:'[data-act=pjsearch]',t:b2('Contra otro jugador','Against another player'),x:b2('Busca a alguien que esté esperando rival. Si no hay nadie, tu sala queda abierta para el siguiente.','Finds someone waiting for a rival. If nobody is there, your room stays open for the next one.'),ok:[SIG(),ir(3)]},
        {k:'p4',paso:3,el:'[data-act=pjhost]',t:b2('Contra un amigo','Against a friend'),x:b2('Crea tu sala y te da un código. Se lo mandas y listo.','Create your room and you get a code. Send it to your friend and that is it.'),ok:[SIG(),ir(4)]},
        {k:'p5',paso:4,el:'#pjCode',t:b2('Si tu amigo hizo la sala','If your friend made the room'),x:b2('Escribe o pega aquí su código para entrar. Estas carreras no cuentan para récords ni temporada.','Type or paste the code here to join. These races do not count for records or the season.'),ok:[b2('Terminar','Finish'),acaba]}][s.v||0];}
    return null;}
  /* la primera vez que entra a una sección, se ofrece; nunca a quien saltó la guía ni a partidas viejas */
  function oferta(){const o=G.guia;if(!o||!o.fin||o.salto||vis('#sheet')||vis('#race'))return null;const m=o.m||{};
    const k=UI.tab==='crianza'&&!m.criar?'criar':UI.tab==='parejeras'&&!m.parejeras&&PJ.st==='lobby'?'parejeras':UI.tab==='cuadra'&&!m.vender&&G.horses.filter(h=>h.status==='race'&&!isFoal(h)).length>=3?'vender':null;
    if(!k)return null;const t={criar:b2('¿Te explico cómo criar?','Shall I show you how to breed?'),parejeras:b2('¿Te explico las Parejeras?','Shall I explain Match Races?'),vender:b2('¿Te explico cómo vender?','Shall I show you how to sell?')}[k];
    return {k:'of'+k,paso:-1,n:MINI[k],el:null,t,x:b2('Es rápido, y la puedes repetir desde el menú ⋯.','It is quick, and you can repeat it from the ⋯ menu.'),no2:b2('No, gracias','No, thanks'),of:k,ok:[b2('Sí, enséñame','Yes, show me'),()=>guiaMini(k)]};}

  /* regresa qué señalar ahora: {k:clave, paso, el:selector, t:título, x:texto, ok:[botón, acción]} */
  function ahora(){
    if(typeof G==='undefined'||!G)return null;if(G.mini)return mini();
    const s=g();if(!s)return oferta();const hoja=vis('#sheet'),h=mio();
    if(vis('#race')){ if(q('#rRes')&&q('#rRes').children.length&&!s.vio)return {k:'res',paso:2,el:'[data-act=endrace]',arriba:1,t:_("Así termina una carrera"),x:_("Arriba ves tu lugar y lo que ganaste. Si no ganó, es normal: apenas lo estás conociendo. Toca Continuar.")}; return null; }
    if(!s.compra){
      if(h){s.compra=1;save();return ahora();}
      if(hoja&&typeof AUC!=='undefined'&&AUC)return remate(s,0);
      if(hoja)return null;
      if(UI.tab!=='mercado')return {k:'nmer',paso:0,el:'#nav [data-v=mercado]',t:_("Compra tu primer caballo"),x:_("Tienes ")+fmt(G.money)+_(" y la cuadra vacía. Los caballos se compran en el Mercado.")};
      if(UI.mtab!=='sub')return {k:'msub',paso:0,el:'[data-act=mtab][data-v=sub]',t:_("Entra a la Subasta"),x:_("Aquí salen caballos nuevos cada semana.")};
      const a=mejorLote();if(!a)return {k:'sinl',paso:0,el:'[data-act=week]',t:_("Esta semana no hay uno bueno para empezar"),x:_("Avanza una semana y salen caballos nuevos.")};
      if(UI.lot&&UI.lot!=='all'&&!q('[data-act=aucopen][data-id="'+a.id+'"]'))return {k:'mall',paso:0,el:'[data-act=lot][data-v=all]',t:_("Mira todos los lotes"),x:_("Quita el filtro para ver el que te recomiendo.")};
      return {k:'lote'+a.id,paso:0,el:'[data-act=aucopen][data-id="'+a.id+'"]',card:1,t:_("Este te conviene: ")+a.name,x:'Rating '+Math.round(rating(a))+_(" por unos ")+fmt(a.price)+_(". Te queda dinero para inscripciones y clínica, que es lo que más se olvida.")};}
    if(typeof AUC!=='undefined'&&AUC&&AUC.done&&hoja)return {k:'atuyo',paso:0,el:'[data-act=aucexit]',t:_("¡Ya es tuyo!"),x:_("Vamos a conocerlo.")};
    if(!h)return null;
    if(!s.conoce){
      if(hoja)return q('#sheetBody [data-act=train]')?{k:'ficha',paso:1,el:'#sheetBody',no:1,t:_("La ficha de tu caballo"),x:_("Velocidad, Arranque y Resistencia dicen qué tan bueno es. La Condición es su energía: con menos de 40 no puede correr. Su distancia ideal se descubre corriéndolo."),ok:[_("Entendido"),()=>{s.conoce=1;save();closeSheet();render();}]}:null;
      if(UI.tab!=='cuadra')return {k:'ncua',paso:1,el:'#nav [data-v=cuadra]',t:_("Conoce a tu caballo"),x:_("Tus corredores viven en la Cuadra.")};
      return {k:'hcard',paso:1,el:'[data-act=horse][data-id="'+h.id+'"]',t:h.name,x:_("Toca su tarjeta para abrir su ficha.")};}
    if(!s.corre){
      if(G.races.some(r=>r.ran)||h.races>(s.r0||0)&&h.rs){s.corre=1;s.vio=1;save();return ahora();}
      if(!eligible(h))return hoja?null:{k:'desc',paso:2,el:'[data-act=week]',t:_("Hoy no puede correr"),x:_("Necesita descansar o recuperarse. Avanza una semana y seguimos.")};
      const r=mejorCarrera(h);
      if(hoja)return q('#sheetBody [data-act=run]')?{k:'run',paso:2,el:'#sheetBody [data-act=run]',t:_("Todo listo"),x:_("El porcentaje es su probabilidad de ganar. Puedes cambiar jinete y número de arrancada, o dejarlo así y correr.")}:null;
      if(!r)return {k:'sinr',paso:2,el:'[data-act=week]',t:_("No hay carrera para él esta semana"),x:_("Avanza una semana: salen carreras nuevas.")};
      if(UI.tab!=='carreras')return {k:'ncar',paso:2,el:'#nav [data-v=carreras]',t:_("A la pista"),x:_("Vamos a inscribirlo en su primera carrera contigo.")};
      if(UI.dist!==r.D)return {k:'dist'+r.D,paso:2,el:'[data-act=dist][data-v="'+r.D+'"]',t:_("Elige ")+r.D+_(" yardas"),x:_("Cada caballo tiene su distancia. Aquí es donde mejor oportunidad tiene esta semana.")};
      return {k:'ent'+r.id,paso:2,el:'[data-act=enter][data-id="'+r.id+'"]',card:1,t:_("Esta carrera le queda"),x:_("Compara el rating del lote con el de tu caballo (")+Math.round(peff(h,r.D))+_(" aquí). En esta nadie te lo puede reclamar.")};}
    if(!s.entrena){
      const caro=G.trSus>0||h.cond<30||h.inj;
      if(caro){s.entrena=2;save();return ahora();}
      if(s.c0==null){s.c0=Math.round(h.cond);s.s0=STATS.map(k=>h[k[0]]).join();}
      if(STATS.map(k=>h[k[0]]).join()!==s.s0||h.cond<s.c0-8){s.entrena=1;save();if(hoja)closeSheet();return ahora();}
      if(hoja)return q('#sheetBody [data-act=train]')?{k:'tr',paso:3,el:'#sheetBody [data-act=train]',t:_("Entrena una vez"),x:_("Mejora al caballo, pero le quita 15 de condición. Después de correr y entrenar, le toca descanso.")}:null;
      if(UI.tab!=='cuadra')return {k:'ncu2',paso:3,el:'#nav [data-v=cuadra]',t:_("Ahora, a mejorarlo"),x:_("Entre carrera y carrera se entrena. Regresa a tu Cuadra.")};
      return {k:'hc2',paso:3,el:'[data-act=horse][data-id="'+h.id+'"]',t:_("Abre su ficha"),x:_("Ahí están los entrenamientos.")};}
    if(!s.semana){
      if(s.w0==null){s.w0=G.week;save();}
      if(G.week>s.w0){s.semana=1;save();return ahora();}
      if(hoja)return null;
      return {k:'sem',paso:4,el:'[data-act=week]',t:_("Pasa la semana"),x:(s.entrena===2?_("Tu caballo quedó cansado, así que no lo entrenes hoy. "):'')+_("Tu caballo descansa, pagas su mantenimiento y salen carreras y subastas nuevas.")};}
    if(hoja)return {k:'rep',paso:4,el:'#sheetBody',no:1,t:_("Tu reporte semanal"),x:_("Aquí ves cuánto gastaste, cuánto ganaste y qué pasó en el hipódromo. Ciérralo cuando termines."),ok:[_("Terminar la guía"),fin]};
    fin();return null;}

  function fin(){const s=G.guia;s.fin=1;save();quita();closeSheet();render();
    openSheet(`<h3>${_("Ya sabes lo básico")}</h3><p class="sub" style="font-size:16px;line-height:1.45">${_("Compra, corre, entrena y descansa: así se lleva una cuadra. ¿Qué quieres hacer ahora?")}</p>
    <button class="btn gold" data-act="tutgo" data-v="carreras">${_("Correr otra vez")}</button>
    <button class="btn" onclick="guiaMini('criar')">${b2('Aprender a criar','Learn to breed')}</button>
    <button class="btn" onclick="guiaMini('vender')">${b2('Aprender a vender','Learn to sell')}</button>
    <button class="btn" onclick="guiaMini('parejeras')">${b2('Aprender las Parejeras','Learn Match Races')}</button>
    <button class="btn ghost" data-act="tut" data-v="0">${_("Leer el manual completo")}</button>
    <button class="btn ghost" data-act="close">${_("Seguir por mi cuenta")}</button>`);}
  function quita(){if(foco){foco.remove();caja.remove();foco=caja=null;}clave='';}
  function salta(p){if(p&&p.of){visto(p.of);save();quita();return;}if(G.mini){acaba();quita();return;}const s=g();if(s){s.fin=1;s.salto=1;save();}quita();toast(_("La guía está en el menú ⋯ → Cómo se juega"));}

  function pinta(){
    let p=null;try{p=ahora();}catch(e){console.error('guia',e);}
    if(!p||vis('#intro')&&q('#intro')&&!q('#intro').classList.contains('out')){quita();return;}
    let el=p.el?q(p.el):null;if(p.el&&!el){quita();return;}
    if(!foco){foco=document.createElement('div');foco.id='gFoco';caja=document.createElement('div');caja.id='gCaja';caja.setAttribute('role','status');document.body.append(foco,caja);}
    if(clave!==p.k){clave=p.k;t0=performance.now();
      caja.innerHTML='<div class="p">'+Array.from({length:p.n||5},(z,i)=>'<i class="'+(i<=p.paso?'on':'')+'"></i>').join('')+'</div><b class="t"></b><span class="x"></span><div class="f"><button class="s" type="button">'+_("Saltar guía")+'</button></div>';
      caja.querySelector('.t').textContent=p.t;caja.querySelector('.x').textContent=p.x;caja.querySelector('.s').onclick=()=>salta(p);if(p.no2)caja.querySelector('.s').textContent=p.no2;
      if(p.ok){const b=document.createElement('button');b.type='button';b.className='go';b.textContent=p.ok[0];b.onclick=e=>{e.stopPropagation();p.ok[1]();clave='';pinta();};caja.querySelector('.f').append(b);}
      if(p.el==='#sheetBody')el.scrollTop=0;
      if(el&&!p.no&&!el.closest('#nav,header'))el.scrollIntoView({block:p.card?'end':'center'});
      if(el&&p.card)window.scrollBy(0,150);}
    /* si algo cargó tarde y empujó el botón fuera de la pantalla, vuelve a centrarlo (solo al inicio del paso) */
    if(el&&!p.no&&!el.closest('#nav,header')&&performance.now()-t0<1800){const z=el.getBoundingClientRect();if(!p.card&&(z.top<50||z.bottom>innerHeight-10))el.scrollIntoView({block:'center'});}
    const H=innerHeight,ch=caja.offsetHeight;let top;
    if(el&&!p.no){const r=(p.card?el.closest('.card')||el:el).getBoundingClientRect(),b=el.getBoundingClientRect(),y0=Math.max(4,r.top-4),y1=Math.min(H-4,r.bottom+4);
      foco.className='';Object.assign(foco.style,{left:r.left-4+'px',top:y0+'px',width:r.width+8+'px',height:Math.max(0,y1-y0)+'px'});
      const abajo=H-y1,sobra=y0; top=p.card?Math.max(8,Math.min(y0-ch-10,H)):(abajo>ch+16?y1+12:sobra>ch+16?y0-ch-12:8);
      if(p.card&&y0<ch+18)top=Math.max(60,b.top-ch-14>60?60:8);
    }else{foco.className='no';foco.style.width='0';top=p.el&&p.no?(p.k==='agano'?H-ch-14:H-ch-14):H*.5-ch/2;}
    if(el&&!p.no&&el!==document.body){const b=el.getBoundingClientRect(),t=Math.max(8,Math.min(top,H-ch-8));if(t<b.bottom+6&&t+ch>b.top-6)top=b.top-ch-12>=8?b.top-ch-12:b.bottom+12;}
    if(p.arriba)top=Math.min(top,H-ch-90);
    caja.style.top=Math.round(Math.max(8,Math.min(top,H-ch-8)))+'px';}
  setInterval(pinta,220);addEventListener('scroll',()=>{if(foco)pinta();},{passive:true});addEventListener('resize',pinta);

  /* al crear una cuadra nueva: preguntar en vez de abrir 9 pantallas de texto */
  window.guiaPregunta=function(){const tt=q('#toast');if(tt)tt.style.display='none';openSheet(`<h3>${_("¿Es tu primera vez aquí?")}</h3><p class="sub" style="font-size:16px;line-height:1.45">${_("Te acompaño mientras compras tu primer caballo, lo corres y pasas tu primera semana. Juegas de verdad: lo que ganes se queda contigo.")}</p>
    <button class="btn gold" onclick="guiaInicia()">${_("Enséñame jugando")}</button><button class="btn ghost" data-act="tut" data-v="0">${_("Prefiero leer el manual")}</button><button class="btn ghost" data-act="tutend">${_("Ya sé jugar")}</button>`);};
  window.guiaInicia=function(){try{localStorage.setItem('hdm_tut','1');}catch(e){}G.mini=null;G.guia={v:1,m:(G.guia&&G.guia.m)||{}};save();closeSheet();UI.tab='cuadra';render();window.scrollTo(0,0);pinta();};
  window.guiaMini=function(k){if(typeof PJ!=='undefined'&&PJ.st!=='lobby'){toast(b2('Termina primero tu parejera','Finish your match race first'));return;}if(G.guia&&!G.guia.fin){G.guia.fin=1;}visto(k);G.mini={k};save();closeSheet();quita();window.scrollTo(0,0);pinta();};
  window.guiaBotones=()=>'<div class="title">'+b2('Guías cortas','Short guides')+'</div><button class="btn gold" onclick="guiaInicia()">'+b2('Primeros pasos','First steps')+'</button><div class="row" style="gap:6px">'+[['criar',b2('Criar','Breed')],['vender',b2('Vender','Sell')],['parejeras',b2('Parejeras','Match races')]].map(x=>'<button class="btn" style="flex:1" onclick="guiaMini(\''+x[0]+'\')">'+x[1]+'</button>').join('')+'</div>';
  window.__guia={ahora,pinta};
})();
