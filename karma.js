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
       chT:"Чакры", fatal:"Роковая ошибка", soul:"Код души", age:"Возрастные периоды", years:"лет", top:"Вершина", corners:"Углы", sides:"Стороны", mid:"Основание", inner:"Внутренние", y:"Год" },
  kz:{ sph:["Тұлға саласы","Рухани сала","Ақша саласы","Қарым-қатынас саласы","Денсаулық саласы"], ch:["Сахасрара","Аджна","Вишудха","Анахата","Манипура","Свадхистана","Муладхара"],
       chT:"Чакралар", fatal:"Тағдырлы қателік", soul:"Жан коды", age:"Жас кезеңдері", years:"жас", top:"Шың", corners:"Бұрыштар", sides:"Қабырғалар", mid:"Табан", inner:"Ішкі", y:"Жыл" },
  uz:{ sph:["Шахсият соҳаси","Маънавият соҳаси","Пул соҳаси","Муносабатлар соҳаси","Соғлиқ соҳаси"], ch:["Саҳасрара","Аджна","Вишудха","Анахата","Манипура","Свадхистана","Муладхара"],
       chT:"Чакралар", fatal:"Тақдирий хато", soul:"Қалб коди", age:"Ёш даврлари", years:"ёш", top:"Чўққи", corners:"Бурчаклар", sides:"Томонлар", mid:"Асос", inner:"Ички", y:"Йил" } };
const CH_COL = ["#a35cff","#3f5bff","#3fb8ff","#3fd27a","#ffd23f","#ff9a3f","#ff4b4b"];

// угол вершин: A 198°, B 270°, C 342°, D 54°, E 126°  (0° = вправо, по часовой)
const ANG = [198,270,342,54,126].map(a=>a*Math.PI/180);
const P = (cx,cy,r,a)=>[cx+r*Math.cos(a), cy+r*Math.sin(a)];
function starSvg(c){
  const W=640, cx=320, cy=330, Ro=200, Ri=Ro*0.382, Rage=268;
  const v = ANG.map(a=>P(cx,cy,Ro,a));
  const k = ANG.map((a,i)=>P(cx,cy,Ri, a + 36*Math.PI/180));   // внутренние углы между V[i] и V[i+1]
  const star = [0,2,4,1,3].map(i=>v[i].join(",")).join(" ");
  let s = `<svg class="ks-svg" viewBox="0 0 ${W} ${W+20}" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <radialGradient id="ksg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f6dc96" stop-opacity=".55"/><stop offset="1" stop-color="#f6dc96" stop-opacity="0"/></radialGradient>
   <linearGradient id="ksl" x1="0" x2="1"><stop offset="0" stop-color="#f6dc96"/><stop offset=".5" stop-color="#c9d3e2"/><stop offset="1" stop-color="#e7b85a"/></linearGradient>
   <filter id="ksf" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <circle cx="${cx}" cy="${cy}" r="${Ro+40}" fill="url(#ksg)" class="ks-halo"/>
  <circle cx="${cx}" cy="${cy}" r="${Rage}" fill="none" stroke="rgba(201,211,226,.35)" stroke-width="1.2" stroke-dasharray="3 5" class="ks-age"/>`;
  // возрастные точки
  for (let a=0;a<100;a+=5){
    const ang = ANG[0] + (a/100)*2*Math.PI; const [x,y] = P(cx,cy,Rage,ang); const [lx,ly] = P(cx,cy,Rage+30,ang);
    const big = a%10===0;
    s += `<circle cx="${x}" cy="${y}" r="${big?15:12}" class="ks-dot ${big?'b':''}" style="animation-delay:${1.6+a/60}s"/><text x="${x}" y="${y+5}" class="ks-n s">${c.pts[a]}</text>
          <text x="${lx}" y="${ly+4}" class="ks-ageL">${a}</text>`;
  }
  s += `<polygon points="${star}" fill="none" stroke="url(#ksl)" stroke-width="2.4" class="ks-line" filter="url(#ksf)"/>`;
  s += `<polygon points="${k.map(p=>p.join(",")).join(" ")}" fill="rgba(140,160,200,.10)" stroke="rgba(246,220,150,.45)" stroke-width="1" class="ks-line2"/>`;
  k.forEach((p,i)=>{ s += `<circle cx="${p[0]}" cy="${p[1]}" r="17" class="ks-dot k"/><text x="${p[0]}" y="${p[1]+6}" class="ks-n">${c.K[i]}</text>`; });
  v.forEach((p,i)=>{ s += `<circle cx="${p[0]}" cy="${p[1]}" r="27" class="ks-v" style="animation-delay:${.9+i*.15}s"/><text x="${p[0]}" y="${p[1]+8}" class="ks-n v">${c.V[i]}</text>`; });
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
.ks-wrap{max-width:980px}
.ks-form{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:18px}
.ks-form>div{flex:1;min-width:150px}
.ks-board{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(220px,1fr);gap:18px;align-items:start}
@media(max-width:860px){.ks-board{grid-template-columns:1fr}}
.ks-svg{width:100%;height:auto;display:block}
.ks-n{fill:#f6dc96;font:700 15px Arial;text-anchor:middle}
.ks-n.s{font-size:12px}.ks-n.v{font-size:22px;fill:#fff5d6}.ks-n.c{font-size:26px;fill:#1a2438}
.ks-ageL{fill:#9fb0c8;font:11px Arial;text-anchor:middle}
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
.ks-years{width:100%;border-collapse:collapse;font-size:14px}.ks-years td{padding:6px 8px;border-bottom:1px solid var(--line-soft)}.ks-years td:last-child{color:var(--gold);text-align:right;font-weight:bold}
`;
function mount(el, c, lang, texts, opts){
  opts = opts || {};
  const T = LBL[lang] || LBL.ru;
  if (!document.getElementById("ks-css")) { const st=document.createElement("style"); st.id="ks-css"; st.textContent=CSS; document.head.appendChild(st); }
  const tx = (k, n) => (texts && texts[k] && texts[k][n]) || "";
  let accN = 0;
  const acc = (title, num, body) => (opts.trial && accN++ > 0) ? `<button type="button" class="ks-lock" onclick="window.ksLocked && ksLocked()"><span class="num">${num}</span>${title}<span class="lk">🔒</span></button>` : `<details><summary><span class="num">${num}</span>${title}</summary><div class="body">${body || '<span class="muted">…</span>'}</div></details>`;
  const sphKeys = ["personality","spirit","money","relations","health"];
  el.innerHTML = `<div class="ks-board"><div class="card" style="padding:8px">${starSvg(c)}</div>
    <div class="ks-side"><div class="card"><h3>${T.chT}</h3>${c.chakras.map((n,i)=>`<div class="ks-ch"><i style="background:${CH_COL[i]};color:${CH_COL[i]}"></i><span>${T.ch[i]}</span><b>${n}</b></div>`).join("")}</div>
      <div class="card" style="text-align:center"><h3>${T.soul}</h3><div class="ks-soul">${c.soul.map(n=>`<b>${n}</b>`).join("")}</div></div><div class="card" style="text-align:center"><h3>${T.fatal}</h3><div class="ks-soul"><b>${c.fatal}</b></div></div></div></div>
    <div class="ks-tris">${c.sph.map((t,i)=>`<div class="card ks-tcard"><h3>${T.sph[i]}</h3>${triSvg(t)}</div>`).join("")}</div>
    <div class="ks-acc">
      ${c.sph.map((t,i)=>acc(T.sph[i], t.v, tx(sphKeys[i], t.v))).join("")}
      ${acc(T.chT, "✦", c.chakras.map((n,i)=>`<p><b style="color:${CH_COL[i]}">${T.ch[i]} — ${n}</b><br>${tx("chakra", n)}</p>`).join(""))}
      ${acc(T.fatal, c.fatal, tx("fatal", c.fatal))}
      ${acc(T.soul, c.soul[0], tx("soul", c.soul[0]))}
      ${acc(T.age, "⌛", `<table class="ks-years">${c.years.map(g=>g.list.map(([a,b,n])=>`<tr><td>${a}–${b} ${T.years}</td><td>${n}</td></tr>`).join("")).join("")}</table>`)}
    </div>`;
}
window.KarmaStar = { compute, mount, R };
})();
