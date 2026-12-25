/* Karma Star — расчёт и диаграмма «Кармическая звезда» */
(function(){
const R = n => { n = Math.abs(n|0); while (n > 22) n = String(n).split("").reduce((a,b)=>a+ +b,0); return n; };
const ds = n => String(n).split("").reduce((a,b)=>a+ +b,0);
function compute(d, m, y){
  const A = R(d), B = R(m), C = R(ds(y)), D = R(A+B+C), E = R(A+B+C+D);
  const V = [A,B,C,D,E];                                   // по кругу: A слева, B верх, C справа, D низ-право, E низ-лево
  const K = V.map((v,i)=>R(v + V[(i+1)%5]));               // K[i] — угол между V[i] и V[i+1]
  const sph = V.map((v,i)=>{ const L = K[(i+4)%5], Rr = K[i];
    const mid = R(L+Rr), s1 = R(v+L), s2 = R(v+Rr);
    return { v, c1:L, c2:Rr, mid, s1, s2, in1:R(s1+s2), in2:R(mid+v) }; });
  const AB = K[0], BC = K[1];
  const chakras = [A, R(A+AB), AB, R(AB+BC), BC, R(C+BC), C];
  const soul1 = R(V.reduce((a,b)=>a+b,0)), soul2 = R(K.reduce((a,b)=>a+b,0)), soul3 = R(soul1+soul2);
  // возраст: 0,10,20…; вершины на 0/20/40/60/80, углы на 10/30/50/70/90
  const pts = {};
  for (let i=0;i<5;i++){ pts[i*20] = V[i]; pts[i*20+10] = K[i]; }
  pts[100] = A;
  for (let a=0;a<100;a+=10){ const x = pts[a], y2 = pts[a+10];
    const near = (a%20===0) ? x : y2;              // 5-летняя точка = вершина + соседний угол
    pts[a+5] = R((a%20===0 ? x : y2) + (a%20===0 ? y2 : x)); }
  const years = [];
  for (let a=0;a<100;a+=5){ const X = pts[a], Y = pts[a+5], M = R(X+Y);
    years.push({ from:a, to:a+5, X, Y, list:[[a+1,a+2,R(X+M)],[a+2,a+3,M],[a+3,a+4,R(M+Y)]] }); }
  return { A,B,C,D,E, V, K, fatal:K[3], sph, chakras, soul:[soul1,soul2,soul3], pts, years };
}

const LBL = {
  ru:{ sph:["Сфера личности","Сфера духовности","Сфера денег","Сфера отношений","Сфера здоровья"], ch:["Сахасрара","Аджна","Вишудха","Анахата","Манипура","Свадхистана","Муладхара"],
       chT:"Чакры", arcOn:"аркан на чакре", fatal:"Роковая ошибка", soul:"Код души", age:"Возрастные периоды", years:"лет", ageSame:"такой же период в", top:"Вершина", corners:"Углы", sides:"Стороны", mid:"Основание", inner:"Внутренние", y:"Год" },
  kz:{ sph:["Тұлға саласы","Рухани сала","Ақша саласы","Қарым-қатынас саласы","Денсаулық саласы"], ch:["Сахасрара","Аджна","Вишудха","Анахата","Манипура","Свадхистана","Муладхара"],
       chT:"Чакралар", arcOn:"чакрадағы аркан", fatal:"Тағдырлы қателік", soul:"Жан коды", age:"Жас кезеңдері", years:"жас", ageSame:"осындай кезең:", top:"Шың", corners:"Бұрыштар", sides:"Қабырғалар", mid:"Табан", inner:"Ішкі", y:"Жыл" },
  uz:{ sph:["Шахсият соҳаси","Маънавият соҳаси","Пул соҳаси","Муносабатлар соҳаси","Соғлиқ соҳаси"], ch:["Саҳасрара","Аджна","Вишудха","Анахата","Манипура","Свадхистана","Муладхара"],
       chT:"Чакралар", arcOn:"чакрадаги аркан", fatal:"Тақдирий хато", soul:"Қалб коди", age:"Ёш даврлари", years:"ёш", ageSame:"худди шундай давр:", top:"Чўққи", corners:"Бурчаклар", sides:"Томонлар", mid:"Асос", inner:"Ички", y:"Йил" } };
const CH_COL = ["#a35cff","#3f5bff","#3fb8ff","#3fd27a","#ffd23f","#ff9a3f","#ff4b4b"];

// угол вершин: A 198°, B 270°, C 342°, D 54°, E 126°  (0° = вправо, по часовой)
const ANG = [198,270,342,54,126].map(a=>a*Math.PI/180);
const P = (cx,cy,r,a)=>[cx+r*Math.cos(a), cy+r*Math.sin(a)];
function starSvg(c){
  const W=760, cx=380, cy=385, Ro=200, Ri=Ro*0.382, Rage=280;
  const v = ANG.map(a=>P(cx,cy,Ro,a));
  const k = ANG.map((a,i)=>P(cx,cy,Ri, a + 36*Math.PI/180));   // внутренние углы между V[i] и V[i+1]
  const star = [0,2,4,1,3].map(i=>v[i].join(",")).join(" ");
  let s = `<svg class="ks-svg" viewBox="0 0 ${W} ${W+10}" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <radialGradient id="ksg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f6dc96" stop-opacity=".55"/><stop offset="1" stop-color="#f6dc96" stop-opacity="0"/></radialGradient>
   <linearGradient id="ksl" x1="0" x2="1"><stop offset="0" stop-color="#f6dc96"/><stop offset=".5" stop-color="#c9d3e2"/><stop offset="1" stop-color="#e7b85a"/></linearGradient>
   <filter id="ksf" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <circle cx="${cx}" cy="${cy}" r="${Ro+40}" fill="url(#ksg)" class="ks-halo"/>
  <circle cx="${cx}" cy="${cy}" r="${Rage}" fill="none" stroke="rgba(201,211,226,.35)" stroke-width="1.2" stroke-dasharray="3 5" class="ks-age"/>`;
  // возрастные точки
  for (let a=0;a<100;a+=5){
    const ang = ANG[0] + (a/100)*2*Math.PI; const [x,y] = P(cx,cy,Rage,ang); const [lx,ly] = P(cx,cy,Rage+36,ang);
    const big = a%10===0;
    s += `<circle cx="${x}" cy="${y}" r="${big?15:12}" class="ks-dot ${big?'b':''}" style="animation-delay:${1.6+a/60}s"/><text x="${x}" y="${y+5}" class="ks-n s">${c.pts[a]}</text>
          <text x="${lx}" y="${ly+5}" class="ks-ageL b">${a}</text>`;
  }
  // годовые штрихи: 1–2, 2–3, 3–4 … с цифрой каждого периода
  c.years.forEach(g => g.list.forEach(([y1,y2,n]) => {
    const ang = ANG[0] + ((y1+0.5)/100)*2*Math.PI, [x,y] = P(cx,cy,Rage,ang), [ox,oy] = P(cx,cy,Rage+15,ang), [ix,iy] = P(cx,cy,Rage-14,ang);
    s += `<circle cx="${x}" cy="${y}" r="2.4" class="ks-tick"/><text x="${ox}" y="${oy+3}" class="ks-yl">${y1}-${y2}</text><text x="${ix}" y="${iy+3.5}" class="ks-yv">${n}</text>`;
  }));
  s += `<polygon points="${star}" fill="none" stroke="url(#ksl)" stroke-width="2.4" class="ks-line" filter="url(#ksf)"/>`;
  s += `<polygon points="${k.map(p=>p.join(",")).join(" ")}" fill="rgba(140,160,200,.10)" stroke="rgba(246,220,150,.45)" stroke-width="1" class="ks-line2"/>`;
  k.forEach((p,i)=>{ s += `<circle cx="${p[0]}" cy="${p[1]}" r="17" class="ks-dot k"/><text x="${p[0]}" y="${p[1]+6}" class="ks-n">${c.K[i]}</text>`; });
  v.forEach((p,i)=>{ s += `<circle cx="${p[0]}" cy="${p[1]}" r="27" class="ks-v" style="animation-delay:${.9+i*.15}s"/><text x="${p[0]}" y="${p[1]+8}" class="ks-n v">${c.V[i]}</text>`; });
  // чакры на верхней линии звезды: A (фиолетовый) → C (красный)
  const mid2=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const chP=[v[0], mid2(v[0],k[0]), k[0], mid2(k[0],k[1]), k[1], mid2(k[1],v[2]), v[2]];
  chP.forEach((p,i)=>{ const big = i===0||i===6, r = big?27:17;
    s += `<circle cx="${p[0]}" cy="${p[1]}" r="${r+5}" fill="${CH_COL[i]}" opacity=".35" class="ks-chg" style="animation-delay:${1.2+i*.12}s"/><circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${CH_COL[i]}" stroke="rgba(255,255,255,.75)" stroke-width="1.5" class="ks-ch-dot" style="animation-delay:${1.2+i*.12}s;color:${CH_COL[i]}"/><text x="${p[0]}" y="${p[1]+(big?8:6)}" class="ks-n ${big?'v':''}" style="fill:#fff">${c.chakras[i]}</text>`; });
  s += `<circle cx="${cx}" cy="${cy}" r="34" class="ks-core"/><text x="${cx}" y="${cy+9}" class="ks-n c">${c.soul[0]}</text>`;
  return s + `</svg>`;
}
function triSvg(t){
  const W=300,H=260, top=[150,26], l=[30,232], r=[270,232];
  const mid=(p,q,f=.5)=>[p[0]+(q[0]-p[0])*f, p[1]+(q[1]-p[1])*f];
  const s1=mid(top,l), s2=mid(top,r), m=mid(l,r), in1=[150,150], in2=[150,200];
  const node=(p,n,cls,rad)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${rad}" class="${cls}"/><text x="${p[0]}" y="${p[1]+6}" class="ks-n ${cls==='ks-v'?'v':''}">${n}</text>`;
  return `<svg class="ks-tri" viewBox="0 0 ${W} ${H}"><polygon points="${[top,l,r].map(p=>p.join(",")).join(" ")}" fill="rgba(140,160,200,.10)" stroke="url(#ksl2)" stroke-width="2" class="ks-line"/>
   <defs><linearGradient id="ksl2" x1="0" x2="1"><stop offset="0" stop-color="#f6dc96"/><stop offset="1" stop-color="#c9d3e2"/></linearGradient></defs>
   ${node(s1,t.s1,"ks-dot",16)}${node(s2,t.s2,"ks-dot",16)}${node(m,t.mid,"ks-dot",16)}${node(in1,t.in1,"ks-dot k",15)}${node(in2,t.in2,"ks-dot k",15)}
   ${node(l,t.c1,"ks-dot k",18)}${node(r,t.c2,"ks-dot k",18)}${node(top,t.v,"ks-v",22)}</svg>`;
}
const CSS = `
.ks-doc *{animation:none!important}.ks-doc .ks-dot,.ks-doc .ks-v,.ks-doc .ks-line2,.ks-doc .ks-ch-dot{opacity:1!important}.ks-doc .ks-line{stroke-dashoffset:0!important}
.ks-docsec{border:1px solid var(--line-soft);border-radius:14px;margin-bottom:10px;padding:12px 16px;background:linear-gradient(145deg,var(--card1),var(--card2))}
.ks-docsec h3{display:flex;align-items:center;gap:12px;font-size:18px;margin:0 0 8px}
.ks-docsec h3 .num{width:34px;height:34px;border-radius:50%;border:1px solid var(--gold2);display:flex;align-items:center;justify-content:center;font-family:Arial;font-size:15px;flex-shrink:0;color:var(--gold)}
.ks-docsec .body{line-height:1.65}

.ks-starcard{max-width:760px;margin:0 auto 18px;padding:8px}
.ks-info{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:980px;margin:0 auto}
.ks-info2{display:flex;flex-direction:column;gap:16px}.ks-info .card{margin:0}
@media(max-width:760px){.ks-info{grid-template-columns:1fr}}
.ks-tris{display:flex!important;flex-wrap:wrap;justify-content:center}.ks-tris .ks-tcard{flex:0 1 300px}
.ks-h{text-align:center;margin:34px 0 18px;font-size:26px}
.ks-fcrow{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-bottom:18px}
.ks-fc{flex:0 1 170px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:16px 10px;border:1px solid var(--line-soft);border-radius:18px;background:linear-gradient(145deg,var(--card1),var(--card2))}
.ks-fc b{width:66px;height:66px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;color:#fff5d6;background:#203a66;border:2px solid #f6dc96;box-shadow:0 0 16px rgba(246,220,150,.5)}
.ks-fc.main b{background:radial-gradient(circle,#f6dc96,#c99a45);color:#1a2438;animation:ksPulse 3s ease-in-out infinite}
@media(max-width:600px){.ks-fcrow{gap:8px}.ks-fc{flex:0 1 calc(33.3% - 6px);padding:10px 4px}.ks-fc b{width:50px;height:50px;font-size:20px}.ks-fc span{font-size:12px}.ks-fc small{font-size:10px}}
.ks-fc.dim{opacity:.55}.ks-fc span{color:var(--gold);font-size:14px}.ks-fc small{color:var(--muted);font-size:12px;line-height:1.3}
.ks-fgrid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}@media(max-width:860px){.ks-fgrid{grid-template-columns:1fr}}
.ks-fgrid .card{margin:0}
.ks-months{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ks-months i{padding:10px 2px}
.ks-months i,.ks-cal i{font-style:normal;display:flex;flex-direction:column;align-items:center;padding:7px 2px;border-radius:10px;border:1px solid var(--line-soft);color:var(--gold);font-weight:bold;font-size:16px}
.ks-months i em,.ks-cal i em{font-style:normal;font-weight:normal;color:var(--muted);font-size:11px}
.ks-months i.on,.ks-cal i.on{background:rgba(214,174,92,.22);border-color:var(--gold2);box-shadow:0 0 12px rgba(246,220,150,.35)}
.ks-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}.ks-cal u{text-decoration:none;text-align:center;font-size:11px;color:var(--muted)}
.ks-cal i{padding:4px 0;font-size:14px}.ks-cal i:empty{border:0}
.ks-sol{display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--line-soft);font-size:14px}
.ks-sol b{width:28px;height:28px;border-radius:50%;border:1px solid var(--gold2);color:var(--gold);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.ks-sol span{color:var(--gold);min-width:84px}.ks-sol em{font-style:normal;color:var(--text)}
.ks-solx{border-bottom:1px solid var(--line-soft);padding:4px 0 8px}.ks-solx .ks-sol{border-bottom:none;padding-bottom:2px}.ks-solx .ks-sol span{font-weight:bold}.ks-solx .ks-sol em{color:var(--gold);font-weight:bold;font-size:15.5px}.ks-chintro{background:rgba(214,174,92,.08);border:1px solid rgba(214,174,92,.3);border-radius:12px;padding:10px 14px;margin:0 0 16px;line-height:1.6}.ks-charc{border-top:1px dashed var(--line-soft);margin-top:8px;padding-top:6px}.ks-solx p{margin:0 0 0 38px;line-height:1.55;font-size:14px;color:var(--text)}.ks-en{width:100%;height:auto}.ks-sols{display:grid;grid-template-columns:1fr 1fr;gap:0 24px}@media(max-width:760px){.ks-sols{grid-template-columns:1fr}}.ks-ax{fill:#9fb0c8;font:11px Arial;text-anchor:middle}
.ks-now{filter:drop-shadow(0 0 8px #f6dc96);animation:ksPulse 2.6s ease-in-out infinite}
/* форма по центру */
.ks-formc{max-width:460px;margin:0 auto 24px;padding:24px}
.ks-formc label.f{margin-top:4px}.ks-formc input{margin-bottom:12px;padding:13px;font-size:16px}
.ks-formc .btn{width:100%;padding:14px;font-size:16px;margin-top:4px}

.ks-wrap{max-width:980px}
.ks-form{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:18px}
.ks-form>div{flex:1;min-width:150px}
.ks-board{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(220px,1fr);gap:18px;align-items:start}
@media(max-width:860px){.ks-board{grid-template-columns:1fr}}
.ks-svg{width:100%;height:auto;display:block}
.ks-n{fill:#f6dc96;font:700 15px Arial;text-anchor:middle}
.ks-n.s{font-size:12px}.ks-n.v{font-size:22px;fill:#fff5d6}.ks-n.c{font-size:26px;fill:#1a2438}
.ks-ageL{fill:#9fb0c8;font:11px Arial;text-anchor:middle}.ks-ageL.b{fill:#e7c477;font:bold 13px Arial}.ks-tick{fill:#c9d3e2}.ks-yl{fill:#8e9db4;font:6.6px Arial;text-anchor:middle}.ks-yv{fill:#f3d58e;font:bold 9.5px Arial;text-anchor:middle}
.ks-dot{fill:#1b2a44;stroke:rgba(201,211,226,.55);stroke-width:1.2;opacity:0;animation:ksIn .6s ease forwards}
.ks-dot.b{stroke:#e7c477}.ks-dot.k{fill:#22365a;stroke:#e7c477;opacity:1;animation:none}
.ks-v{fill:#203a66;stroke:#f6dc96;stroke-width:2.2;filter:drop-shadow(0 0 8px rgba(246,220,150,.75));opacity:0;animation:ksIn .7s ease forwards, ksPulse 3.2s ease-in-out 2s infinite}
.ks-core{fill:url(#ksg);fill:#f1d48a;filter:drop-shadow(0 0 16px rgba(246,220,150,.9));animation:ksPulse 3s ease-in-out infinite}
.ks-line{stroke-dasharray:2400;stroke-dashoffset:2400;animation:ksDraw 1.8s ease forwards}
.ks-line2{opacity:0;animation:ksIn 1s ease 1.2s forwards}
.ks-halo{animation:ksHalo 4s ease-in-out infinite}
@keyframes ksDraw{to{stroke-dashoffset:0}} @keyframes ksIn{to{opacity:1}}
@keyframes ksPulse{0%,100%{filter:drop-shadow(0 0 6px rgba(246,220,150,.55))}50%{filter:drop-shadow(0 0 18px rgba(246,220,150,1))}}
@keyframes ksHalo{0%,100%{opacity:.55}50%{opacity:1}}
.ks-ch-dot{opacity:0;filter:drop-shadow(0 0 8px currentColor);animation:ksIn .6s ease forwards}.ks-chg{opacity:0;animation:ksChg 3s ease-in-out infinite}
@keyframes ksChg{0%,100%{opacity:.18}50%{opacity:.45}}
.ks-side .card{margin-bottom:14px}
.ks-ch{display:flex;align-items:center;gap:10px;padding:5px 0;border-bottom:1px solid var(--line-soft)}
.ks-ch i{width:16px;height:16px;border-radius:50%;flex-shrink:0;box-shadow:0 0 10px currentColor}
.ks-ch span{flex:1;font-size:14px}.ks-ch b{color:var(--gold);font-size:17px;min-width:28px;text-align:right}
.ks-soul{display:flex;justify-content:center;gap:10px;margin-top:8px}
.ks-soul b{width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--gold);border:1px solid var(--gold2);box-shadow:0 0 14px rgba(246,220,150,.35) inset}
.ks-tris{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin:22px 0}
.ks-tcard{text-align:center;padding:14px}.ks-tcard h3{font-size:17px;margin-bottom:4px}
.ks-tri{width:100%;max-width:300px;height:auto}
.ks-acc{margin-top:8px}
.ks-acc details{border:1px solid var(--line-soft);border-radius:14px;margin-bottom:10px;background:linear-gradient(145deg,var(--card1),var(--card2));overflow:hidden}
.ks-acc summary{cursor:pointer;padding:14px 16px;list-style:none;display:flex;align-items:center;gap:12px;color:var(--gold);font-family:"PT Serif",Georgia,serif;font-size:17px}
.ks-acc summary::-webkit-details-marker{display:none}
.ks-acc summary::after{content:"＋";margin-left:auto;color:var(--gold2);transition:transform .3s}
.ks-acc details[open] summary::after{transform:rotate(45deg)}
.ks-acc summary .num{width:34px;height:34px;border-radius:50%;border:1px solid var(--gold2);display:flex;align-items:center;justify-content:center;font-family:Arial;font-size:15px;flex-shrink:0}
.ks-acc .body{padding:0 18px 16px;line-height:1.65;color:var(--text)}
.ks-lock{width:100%;display:flex;align-items:center;gap:12px;padding:14px 16px;margin-bottom:10px;border:1px dashed var(--line-soft);border-radius:14px;background:rgba(0,0,0,.18);color:var(--muted);font-family:"PT Serif",Georgia,serif;font-size:17px;cursor:pointer;text-align:left}
.ks-lock .num{width:34px;height:34px;border-radius:50%;border:1px solid var(--line-soft);display:flex;align-items:center;justify-content:center;font-family:Arial;font-size:15px;flex-shrink:0}.ks-lock .lk{margin-left:auto}
.ks-agett{color:var(--gold);font-family:"PT Serif",Georgia,serif;font-size:17px;font-weight:normal;margin:18px 0 8px}.ks-agemean{border-top:1px solid var(--line-soft);padding-top:10px;margin-top:10px}.ks-agemean:first-child{border-top:none;margin-top:0;padding-top:0}.ks-agehdr{margin:0 0 2px;font-size:15px}.ks-agehdr b{color:var(--gold)}.ks-agehdr span{color:var(--muted,#a9b7cb);font-size:13px}.ks-years{width:100%;border-collapse:collapse;font-size:14px}.ks-years td{padding:6px 8px;border-bottom:1px solid var(--line-soft)}.ks-years td:last-child{color:var(--gold);text-align:right;font-weight:bold}
`;

/* ===== Прогноз: личный год (3 энергии), месяц, день, 12 дней соляра, график жизненной энергии ===== */
function forecast(d, m, y, fy, fm, fd){
  const yearArc = Y => R(R(d) + m + R(ds(Y)));
  const cur = yearArc(fy), prev = yearArc(fy-1), gen = R(ds(fy));
  const monthArc = M => R(cur + M);
  const mon = monthArc(fm), day = R(mon + fd);
  const months = Array.from({length:12}, (_,i)=>monthArc(i+1));
  const dim = new Date(fy, fm, 0).getDate();
  const days = Array.from({length:dim}, (_,i)=>R(mon + i + 1));
  const firstDow = (new Date(fy, fm-1, 1).getDay() + 6) % 7;      // пн = 0
  const solar = Array.from({length:12}, (_,i)=>{ const dt = new Date(fy, m-1, d + i); return dt; });
  // график жизненной энергии: (день и месяц) × год рождения = код энергии; деления лет с 17 лет, цикл = число цифр кода
  const code = String(parseInt(String(d).padStart(2,"0") + String(m).padStart(2,"0"), 10) * y);
  const digits = code.split("").map(Number);
  const bdayY = new Date(fy, m-1, d) > new Date(fy, fm-1, fd) ? 1 : 0, ageNow = fy - y - bdayY;
  const last = Math.min(80, Math.max(ageNow + 8, 17 + digits.length*3 - 1));
  const pts = []; for (let age=17; age<=last; age++) pts.push([age, digits[(age-17) % digits.length]]);
  const bday = new Date(fy, m-1, d), fdt = new Date(fy, fm-1, fd);
  return { cur, prev, gen, mon, day, months, days, firstDow, solar, code, digits, pts, beforeBday: fdt < bday, fy, fm, fd, age: fy - y - (fdt < bday ? 1 : 0) };
}
const FL = {
  ru:{ fc:"Прогноз на", prev:"Прошлый личный год", prevH:"действует до дня рождения", cur:"Личный год", curH:"в полную силу — после дня рождения", gen:"Общая энергия года", genH:"для всех с 1 января", mon:"Месяц", day:"День",
       months:["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"], dows:["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],
       monthsT:"Арканы месяцев года", daysT:"Арканы дней месяца", solar:"12 дней соляра", solarH:"первые 12 дней после дня рождения — программа на 12 месяцев", energy:"График жизненной энергии", code:"Код энергии", ageL:"возраст",
       spheres:["Личность, внешность, тело","Доходы и деньги","Информация, обучение, общение","Род и семья","Любовь, творчество, дети","Быт, здоровье, работа","Брак и партнёры","Перемены, большие деньги, обновление","Духовность, путешествия, учёба","Карьера и цели","Друзья и единомышленники","Уединение и духовные практики"],
       yearAcc:"Прогноз на год", genAcc:"Общая энергия года", monAcc:"Прогноз на месяц", dayAcc:"Прогноз на день" },
  kz:{ fc:"Болжам:", prev:"Өткен жеке жыл", prevH:"туған күнге дейін әсер етеді", cur:"Жеке жыл", curH:"толық күшіне туған күннен кейін енеді", gen:"Жылдың жалпы энергиясы", genH:"1 қаңтардан бастап барлығына", mon:"Ай", day:"Күн",
       months:["Қаңтар","Ақпан","Наурыз","Сәуір","Мамыр","Маусым","Шілде","Тамыз","Қыркүйек","Қазан","Қараша","Желтоқсан"], dows:["Дс","Сс","Ср","Бс","Жм","Сн","Жс"],
       monthsT:"Жыл айларының арканалары", daysT:"Ай күндерінің арканалары", solar:"Солярдың 12 күні", solarH:"туған күннен кейінгі алғашқы 12 күн — 12 айдың бағдарламасы", energy:"Өмірлік энергия графигі", code:"Энергия коды", ageL:"жас",
       spheres:["Тұлға, сыртқы келбет, дене","Табыс және ақша","Ақпарат, оқу, қарым-қатынас","Ата-тек және отбасы","Махаббат, шығармашылық, балалар","Тұрмыс, денсаулық, жұмыс","Неке және серіктестер","Өзгерістер, үлкен ақша, жаңару","Руханият, саяхат, оқу","Мансап және мақсаттар","Достар мен пікірлестер","Оңашалық және рухани практикалар"],
       yearAcc:"Жылға болжам", genAcc:"Жылдың жалпы энергиясы", monAcc:"Айға болжам", dayAcc:"Күнге болжам" },
  uz:{ fc:"Прогноз:", prev:"Ўтган шахсий йил", prevH:"туғилган кунгача таъсир қилади", cur:"Шахсий йил", curH:"тўлиқ кучга туғилган кундан кейин киради", gen:"Йилнинг умумий энергияси", genH:"1 январдан ҳамма учун", mon:"Ой", day:"Кун",
       months:["Январ","Феврал","Март","Апрел","Май","Июн","Июл","Август","Сентябр","Октябр","Ноябр","Декабр"], dows:["Ду","Се","Чо","Па","Жу","Ша","Як"],
       monthsT:"Йил ойларининг арканлари", daysT:"Ой кунларининг арканлари", solar:"Солярнинг 12 куни", solarH:"туғилган кундан кейинги дастлабки 12 кун — 12 ойлик дастур", energy:"Ҳаётий энергия графиги", code:"Энергия коди", ageL:"ёш",
       spheres:["Шахсият, ташқи кўриниш, тана","Даромад ва пул","Маълумот, ўқиш, мулоқот","Насл ва оила","Муҳаббат, ижод, болалар","Турмуш, соғлиқ, иш","Никоҳ ва шериклар","Ўзгаришлар, катта пул, янгиланиш","Маънавият, саёҳат, ўқиш","Мансаб ва мақсадлар","Дўстлар ва ҳамфикрлар","Ёлғизлик ва маънавий амалиётлар"],
       yearAcc:"Йилга прогноз", genAcc:"Йилнинг умумий энергияси", monAcc:"Ойга прогноз", dayAcc:"Кунга прогноз" } };
const dd = dt => String(dt.getDate()).padStart(2,"0") + "." + String(dt.getMonth()+1).padStart(2,"0") + "." + dt.getFullYear();
function energySvg(f, L){
  const W=900, H=300, x0=40, y0=258, x1=W-16, yT=20, n=f.pts.length;
  const X = i => x0 + (x1-x0) * (n<2 ? 0 : i/(n-1)), Y = v => y0 - (y0-yT) * v/9;
  let s = `<svg class="ks-en" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ksen" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f6dc96" stop-opacity=".45"/><stop offset="1" stop-color="#f6dc96" stop-opacity="0"/></linearGradient></defs>`;
  for (let v=0; v<=9; v++) s += `<line x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(190,204,224,.14)"/><text x="${x0-12}" y="${Y(v)+4}" class="ks-ax">${v}</text>`;
  const path = f.pts.map((p,i)=>`${i?"L":"M"}${X(i).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ");
  s += `<path d="${path} L${X(n-1)},${y0} L${x0},${y0} Z" fill="url(#ksen)"/><path d="${path}" fill="none" stroke="#f3d58e" stroke-width="2.4" class="ks-line" filter="drop-shadow(0 0 4px rgba(246,220,150,.7))"/>`;
  f.pts.forEach((p,i)=>{ const now = p[0]===f.age;
    s += `<circle cx="${X(i)}" cy="${Y(p[1])}" r="${now?7:3.5}" fill="${now?"#fff3cf":"#d6ae5c"}" ${now?'class="ks-now"':""}/>`;
    if (n <= 32 || i % 2 === 0 || now) s += `<text x="${X(i)}" y="${y0+18}" class="ks-ax" style="${now?"fill:#f3d58e;font-weight:bold":""}">${p[0]}</text>`; });
  return s + `<text x="${x1}" y="${H-4}" class="ks-ax" style="text-anchor:end">${L.ageL}</text></svg>`;
}
function forecastHtml(f, L, acc, tx, trial){
  const circ = (n, t, h, cls) => `<div class="ks-fc ${cls||""}"><b>${n}</b><span>${t}</span>${h ? `<small>${h}</small>` : ""}</div>`;
  const cal = Array(f.firstDow).fill(`<i></i>`).concat(f.days.map((n,i)=>`<i class="${i+1===f.fd?"on":""}"><em>${i+1}</em>${n}</i>`)).join("");
  return `<h2 class="ks-h">✦ ${L.fc} ${String(f.fd).padStart(2,"0")}.${String(f.fm).padStart(2,"0")}.${f.fy}</h2>
    <div class="ks-fcrow">${circ(f.prev, L.prev, L.prevH, f.beforeBday ? "" : "dim")}${circ(f.cur, L.cur, L.curH, "main")}${circ(f.gen, L.gen, L.genH)}${circ(f.mon, L.mon + ": " + L.months[f.fm-1])}${circ(f.day, L.day)}</div>
    <div class="ks-fgrid"><div class="card"><h3>${L.monthsT} ${f.fy}</h3><div class="ks-months">${f.months.map((n,i)=>`<i class="${i+1===f.fm?"on":""}"><em>${L.months[i]}</em>${n}</i>`).join("")}</div></div>
      <div class="card"><h3>${L.daysT}: ${L.months[f.fm-1]}</h3><div class="ks-cal">${L.dows.map(x=>`<u>${x}</u>`).join("")}${cal}</div></div></div>
    <div class="card ks-fcard" style="margin-bottom:16px"><h3>${L.energy}</h3><p class="muted" style="margin:-4px 0 6px;font-size:13px">${L.code}: <b style="color:var(--gold);letter-spacing:2px">${f.code}</b></p>${energySvg(f, L)}</div>
    <div class="card ks-fcard" style="margin-bottom:16px"><h3>${L.solar}</h3><p class="muted" style="margin:-4px 0 10px;font-size:13px">${L.solarH}</p>${trial ? `<div class="ks-sols">${f.solar.map((dt,i)=>`<div class="ks-sol"><b>${i+1}</b><span>${dd(dt)}</span><em>${L.spheres[i]}</em></div>`).join("")}</div>` : `<div class="ks-solt">${f.solar.map((dt,i)=>`<div class="ks-solx"><div class="ks-sol"><b>${i+1}</b><span>${dd(dt)}</span><em>${L.spheres[i]}</em></div><p>${tx("solar", i+1) || ""}</p></div>`).join("")}</div>`}</div>
    <div class="ks-acc">
      ${acc(L.yearAcc, f.cur, tx("year", f.cur))}
      ${acc(L.genAcc, f.gen, tx("year", f.gen))}
      ${acc(L.monAcc, f.mon, tx("month", f.mon))}
      ${acc(L.dayAcc, f.day, tx("day", f.day))}
      ${trial ? acc(L.solar, "☀", "") : ""}
      ${acc(L.energy, "〰", tx("energy", "all"))}
    </div>`;
}
const sphKeysAll = ["personality","spirit","money","relations","health"];
function mountInner(el, c, lang, T, tx, acc, opts, sphKeys){
  el.innerHTML = `<div class="card ks-starcard">${starSvg(c)}</div>
    <div class="ks-info"><div class="card"><h3>${T.chT}</h3>${c.chakras.map((n,i)=>`<div class="ks-ch"><i style="background:${CH_COL[i]};color:${CH_COL[i]}"></i><span>${T.ch[i]}</span><b>${n}</b></div>`).join("")}</div>
      <div class="ks-info2"><div class="card" style="text-align:center"><h3>${T.soul}</h3><div class="ks-soul">${c.soul.map(n=>`<b>${n}</b>`).join("")}</div></div><div class="card" style="text-align:center"><h3>${T.fatal}</h3><div class="ks-soul"><b>${c.fatal}</b></div></div></div></div>
    <div class="ks-tris">${c.sph.map((t,i)=>`<div class="card ks-tcard"><h3>${T.sph[i]}</h3>${triSvg(t)}</div>`).join("")}</div>
    <div class="ks-acc">
      ${c.sph.map((t,i)=>acc(T.sph[i], t.v, tx(sphKeys[i], t.v))).join("")}
      ${acc(T.chT, "✦", (tx("chakraIntro", "all") || "") + c.chakras.map((n,i)=>`<div style="border-left:3px solid ${CH_COL[i]};padding-left:14px;margin-bottom:18px"><p style="margin:0 0 6px"><b style="color:${CH_COL[i]}">●</b> ${T.ch[i]} · ${T.arcOn}: <b style="color:var(--gold)">${n}</b></p>${tx("chakraInfo", i+1)}<div class="ks-charc">${tx("chakraArc", n) || ""}</div></div>`).join(""))}
      ${acc(T.fatal, c.fatal, tx("fatal", c.fatal))}
      ${acc(T.soul, c.soul[0], tx("soul", c.soul[0]))}
      ${acc(T.age, "⌛", (() => {
        // периоды по порядку: 5-летняя точка (возраст a) и годы внутри отрезка; у каждого — своя расшифровка, в скобках — в каком ещё возрасте такой же период
        const items = [], by = {};
        const add = (lbl, n) => { items.push([lbl, n]); (by[n] = by[n] || []).push(lbl); };
        c.years.forEach(g => { add(String(g.from), c.pts[g.from]); g.list.forEach(([x,y,n]) => add(x + "–" + y, n)); });
        return items.map(([lbl, n]) => { const other = by[n].filter(v => v !== lbl);
          return `<div class="ks-agemean"><p class="ks-agehdr"><b>${lbl} ${T.years}</b>${other.length ? ` <span>(${T.ageSame} ${other.join(", ")} ${T.years})</span>` : ""}</p>${tx("age", n) || `<p class="ks-an">${n}</p>`}</div>`; }).join("");
      })())}
    </div>
    ${opts.f ? forecastHtml(forecast(opts.f.d, opts.f.m, opts.f.y, opts.f.fy, opts.f.fm, opts.f.fd), FL[lang] || FL.ru, acc, tx, !!opts.trial) : ""}`;
}
function mount(el, c, lang, texts, opts){
  opts = opts || {};
  const T = LBL[lang] || LBL.ru;
  if (!document.getElementById("ks-css")) { const st=document.createElement("style"); st.id="ks-css"; st.textContent=CSS; document.head.appendChild(st); }
  const tx = (k, n) => (texts && texts[k] && texts[k][n]) || "";
  let accN = 0;
  if (opts.doc) { const docAcc = (title, num, body) => `<div class="ks-docsec"><h3><span class="num">${num}</span>${title}</h3><div class="body">${body || '<span class="muted">…</span>'}</div></div>`; return mountInner(el, c, lang, T, tx, docAcc, opts, sphKeysAll); }
  const acc = (title, num, body) => (opts.trial && accN++ > 0) ? `<button type="button" class="ks-lock" onclick="window.ksLocked && ksLocked()"><span class="num">${num}</span>${title}<span class="lk">🔒</span></button>` : `<details><summary><span class="num">${num}</span>${title}</summary><div class="body">${body || '<span class="muted">…</span>'}</div></details>`;
  return mountInner(el, c, lang, T, tx, acc, opts, sphKeysAll);
}
window.KarmaStar = { compute, mount, forecast, R, LBL, FL };
})();
