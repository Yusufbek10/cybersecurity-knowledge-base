(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const slides=$$("section.slide"), nav=$("#nav");
let cur=0; const seen=new Set();

/* ---------- NAV ---------- */
slides.forEach((s,i)=>{
  const a=document.createElement("a");
  a.innerHTML=`<i>${i}</i><span>${s.dataset.ic} ${s.dataset.t}</span>`;
  a.onclick=()=>{go(i);$("#sidebar").classList.remove("open")};
  nav.appendChild(a);
});
function go(i){
  i=Math.max(0,Math.min(slides.length-1,i)); cur=i; seen.add(i);
  slides.forEach((s,k)=>s.classList.toggle("on",k===i));
  $$("#nav a").forEach((a,k)=>{a.classList.toggle("on",k===i);a.classList.toggle("done",k!==i&&seen.has(k))});
  $("#pg").textContent=`${i+1}/${slides.length}`;
  $("#progress").style.width=((i+1)/slides.length*100)+"%";
  history.replaceState(null,"","#"+i); window.scrollTo({top:0});
  const act=$$("#nav a")[i]; act&&act.scrollIntoView({block:"nearest"});
  $$(".reveal",slides[i]).forEach((el,k)=>{el.classList.remove("v");setTimeout(()=>el.classList.add("v"),120+k*90)});
}
$("#prev").onclick=()=>go(cur-1); $("#next").onclick=()=>go(cur+1);
addEventListener("keydown",e=>{
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.key==="ArrowRight"||e.key==="PageDown")go(cur+1);
  else if(e.key==="ArrowLeft"||e.key==="PageUp")go(cur-1);
  else if(e.key==="f"||e.key==="F")document.body.classList.toggle("focus");
});
$("#fbtn").onclick=()=>document.body.classList.toggle("focus");
$("#pbtn").onclick=()=>{slides.forEach(s=>s.classList.add("on"));$$(".reveal").forEach(e=>e.classList.add("v"));$$(".term .out").forEach(o=>o.style.display="block");$$(".pane").forEach(p=>p.classList.add("on"));setTimeout(()=>{print();go(cur)},300)};
$("#burger").onclick=()=>$("#sidebar").classList.toggle("open");

/* ---------- COPY ---------- */
function cp(el,txt){navigator.clipboard.writeText(txt).then(()=>{el.classList.add("copied");setTimeout(()=>el.classList.remove("copied"),900)})}
$$("pre.code").forEach(p=>{p.title="Bosing — nusxalanadi";p.style.cursor="pointer";p.onclick=()=>cp(p,p.textContent)});

/* ---------- TERMINALS ---------- */
$$(".term[data-cmd]").forEach(t=>{
  const out=$(".out",t), cmd=t.dataset.cmd;
  const bar=document.createElement("div");bar.className="bar";
  bar.innerHTML=`<s></s><s></s><s></s><span>${t.dataset.host||"kali@htb"}</span><button class="cpb">📋</button><button class="run">▶ Run</button>`;
  const pc=document.createElement("pre");pc.className="cmd";pc.textContent="";
  t.prepend(pc);t.prepend(bar);
  let busy=false;
  const run=()=>{
    if(busy)return;busy=true;if(out)out.style.display="none";pc.textContent="";t.classList.add("cursor");
    let i=0;const iv=setInterval(()=>{
      pc.textContent=cmd.slice(0,++i);
      if(i>=cmd.length){clearInterval(iv);t.classList.remove("cursor");
        setTimeout(()=>{if(out){out.style.display="block";out.animate([{opacity:0},{opacity:1}],{duration:500})}busy=false},250)}
    },Math.max(6,Math.min(28,900/cmd.length)));
  };
  $(".run",bar).onclick=run; $(".cpb",bar).onclick=()=>cp(t,cmd);
});

/* ---------- STEPPERS ---------- */
$$(".stepper").forEach(st=>{
  const nodes=st.dataset.nodes.split(";").map(x=>x.split("|"));
  const steps=st.dataset.steps.trim().split("\n").map(x=>{const j=x.indexOf("|");return[+x.slice(0,j),x.slice(j+1)]});
  st.innerHTML=`<div class="nodes">${nodes.map(n=>`<div class="n"><b>${n[0]}</b>${n[1]}</div>`).join("")}</div>
   <div class="cap">▶ <i>"Keyingi qadam"</i> tugmasini bosing.</div>
   <div class="ctl"><button class="btn" data-a="p">← Orqaga</button><button class="btn pri" data-a="n">Keyingi qadam →</button><button class="btn" data-a="r">↺</button><button class="btn" data-a="a">⏵ Avto</button><span class="st"></span></div>
   <div class="dots"><div></div></div>`;
  let k=-1,timer=null;
  const ns=$$(".n",st),cap=$(".cap",st);
  const show=()=>{
    ns.forEach(n=>n.classList.remove("on","past"));
    if(k<0){cap.innerHTML="▶ <i>\"Keyingi qadam\"</i> tugmasini bosing.";$(".dots div",st).style.width="0";$(".st",st).textContent="";return}
    for(let i=0;i<k;i++)ns[steps[i][0]].classList.add("past");
    ns[steps[k][0]].classList.remove("past");ns[steps[k][0]].classList.add("on");
    cap.innerHTML=steps[k][1];
    $(".st",st).textContent=`${k+1} / ${steps.length}`;
    $(".dots div",st).style.width=((k+1)/steps.length*100)+"%";
  };
  const next=()=>{if(k<steps.length-1){k++;show();return true}return false};
  st.addEventListener("click",e=>{
    const a=e.target.dataset&&e.target.dataset.a;if(!a)return;
    if(a!=="a"){clearInterval(timer);timer=null}
    if(a==="n")next();else if(a==="p"){k=Math.max(-1,k-1);show()}else if(a==="r"){k=-1;show()}
    else if(a==="a"){clearInterval(timer);k=-1;show();timer=setInterval(()=>{if(!next())clearInterval(timer)},2600)}
  });
});

/* ---------- TABS (generic) ---------- */
$$(".tabs[data-g]").forEach(tb=>{
  const g=tb.dataset.g;
  $$("button",tb).forEach(b=>b.onclick=()=>{
    $$("button",tb).forEach(x=>x.classList.remove("sel"));b.classList.add("sel");
    $$(`.pane[data-g="${g}"]`).forEach(p=>p.classList.toggle("on",p.id===b.dataset.p));
  });
});
/* ---------- TABLE FILTER ---------- */
$$(".tabs[data-filter]").forEach(tb=>{
  const tbl=$("#"+tb.dataset.filter);
  $$("button",tb).forEach(b=>b.onclick=()=>{
    $$("button",tb).forEach(x=>x.classList.remove("sel"));b.classList.add("sel");
    $$("tbody tr",tbl).forEach(tr=>tr.style.display=(b.dataset.f==="all"||tr.dataset.k===b.dataset.f)?"":"none");
  });
});
/* ---------- REVEAL-ON-CLICK (flip) ---------- */
$$(".flip").forEach(f=>f.onclick=()=>f.classList.toggle("open"));

/* ---------- ENCODER (optional widget) ---------- */
const enc=$("#encin");
if(enc){const upd=()=>{const v=enc.value;let b64="";try{b64=btoa(unescape(encodeURIComponent(v)))}catch(e){}
  $("#enc-url").textContent=encodeURIComponent(v);$("#enc-b64").textContent=b64;
  $("#enc-hex").textContent=[...new TextEncoder().encode(v)].map(x=>x.toString(16).padStart(2,"0")).join("");
  $("#enc-html").textContent=v.replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");};enc.oninput=upd;upd();}

/* ---------- CVSS widget (optional) ---------- */
const cv=$("#cvssin");
if(cv){const r=()=>{const s=parseFloat(cv.value);let t="None",c="l";if(s>=9)t="Critical",c="h";else if(s>=7)t="High",c="h";else if(s>=4)t="Medium",c="m";else if(s>0)t="Low",c="l";
  $("#cvssout").innerHTML=`<span class="risk ${c}">${s.toFixed(1)} — ${t}</span>`;};cv.oninput=r;r();}

/* ---------- CHEAT SHEET ---------- */
const CH=window.CH||[], ch=$("#cheat");
function mk(c){
  const d=document.createElement("div");d.className="dork";
  d.innerHTML=`<span class="mono"></span><div class="dd">${c[1]} • <i>bosing → nusxalash</i></div>`;
  $("span",d).textContent=c[0];d.onclick=()=>cp(d,c[0]);return d;
}
function renderCheat(q){
  if(!ch)return;ch.innerHTML="";q=(q||"").toLowerCase();let n=0;const all=[];
  CH.forEach(g=>{
    const items=g[1].filter(c=>!q||(c[0]+" "+c[1]+" "+g[0]).toLowerCase().includes(q));
    if(!items.length)return;
    const h=document.createElement("h3");h.textContent=g[0];ch.appendChild(h);
    items.forEach(c=>{ch.appendChild(mk(c));n++;all.push(c[0])});
  });
  $("#cfn").textContent=n+" ta yozuv";ch._all=all;
}
if(ch){$("#cf").oninput=e=>renderCheat(e.target.value);
$("#cfall").onclick=()=>{navigator.clipboard.writeText((ch._all||[]).join("\n"));$("#cfall").textContent="✅ Nusxalandi";setTimeout(()=>$("#cfall").textContent="📋 Hammasini nusxalash",1300)};
renderCheat("");}

/* ---------- QUIZ ---------- */
const QZ=window.QZ||[];let sc=0,ans=0;
function renderQuiz(){
  const q=$("#quiz");if(!q)return;q.innerHTML="";sc=0;ans=0;upd();
  QZ.forEach((x,qi)=>{
    const d=document.createElement("div");d.className="q";
    d.innerHTML=`<h4>${qi+1}. ${x[0].replace(/`([^`]+)`/g,"<code>$1</code>")}</h4>`+x[1].map((o,i)=>`<button class="o" data-i="${i}"></button>`).join("")+`<div class="ex">💡 ${x[3]}</div>`;
    $$(".o",d).forEach((b,i)=>b.textContent=x[1][i]);
    let done=false;
    $$(".o",d).forEach(b=>b.onclick=()=>{
      if(done)return;done=true;ans++;
      const ok=+b.dataset.i===x[2];if(ok)sc++;
      b.classList.add(ok?"ok":"bad");if(!ok)$$(".o",d)[x[2]].classList.add("ok");
      $(".ex",d).style.display="block";upd();
    });
    q.appendChild(d);
  });
}
function upd(){const s=$("#score");if(s)s.textContent=`Natija: ${sc} / ${QZ.length}  (javob berildi: ${ans})`+(ans===QZ.length&&QZ.length?(sc>=QZ.length*.8?"  🏆 Ajoyib!":"  📚 Yana takrorlang"):"")}
if($("#qreset")){$("#qreset").onclick=renderQuiz;renderQuiz();}

/* ---------- Background canvas ---------- */
const cvs=$("#bg"),cx=cvs.getContext("2d");let W,H,P=[];
function rs(){W=cvs.width=innerWidth;H=cvs.height=innerHeight;P=Array.from({length:Math.min(80,Math.floor(W*H/18000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))}
addEventListener("resize",rs);rs();
(function draw(){
  cx.clearRect(0,0,W,H);
  for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    cx.fillStyle="rgba(45,255,154,.8)";cx.beginPath();cx.arc(p.x,p.y,1.7,0,7);cx.fill()}
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
    const dx=P[i].x-P[j].x,dy=P[i].y-P[j].y,d=Math.hypot(dx,dy);
    if(d<140){cx.strokeStyle=`rgba(39,211,255,${.25*(1-d/140)})`;cx.beginPath();cx.moveTo(P[i].x,P[i].y);cx.lineTo(P[j].x,P[j].y);cx.stroke()}}
  requestAnimationFrame(draw);
})();

go(Math.max(0,Math.min(slides.length-1,parseInt(location.hash.slice(1))||0)));
})();
