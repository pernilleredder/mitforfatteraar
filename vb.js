(function(){
var root=document.getElementById('vb-root');if(!root)return;
root.innerHTML="<link href=\"https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Caveat:wght@700&family=DM+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap\" rel=\"stylesheet\">\n<style id=\"boardcss\">\n/* VOICE: varm, legende og voksen, som Writers Clubhouse-salgssiden\n   IDEA: et vision board fra klubhuset: polaroid, h\u00e5ndskrevne sedler og adgangskortet\n   PICTURE: selve boardet, som bygger sig op, mens medlemmet svarer\n   COLOUR and TYPE: creme #fdfaf0, bl\u00e6k #171512, koral #ff6040; Bebas Neue, Instrument Serif kursiv, DM Sans, Caveat\n   LAYOUT: sp\u00f8rgsm\u00e5l til venstre, boardet til h\u00f8jre; under hinanden p\u00e5 mobil */\n:root{color-scheme:light;--cream:#fdfaf0;--ink:#171512;--coral:#ff6040;--soft:#6b6459;--line:rgba(23,21,18,.18)}\n#vb *{min-width:0}\n.board{width:794px;height:1123px;background:var(--cream);position:relative;padding:54px 58px 40px;overflow:hidden;font-family:\"DM Sans\",sans-serif;color:var(--ink)}\n.b-eyebrow{display:flex;align-items:center;gap:12px;font-size:11px;letter-spacing:.32em;text-transform:uppercase;color:var(--coral)}\n.b-eyebrow::after{content:\"\";width:60px;height:1px;background:var(--coral)}\n.b-title{margin-top:14px;line-height:.9}\n.b-title em{font-family:\"Instrument Serif\",serif;font-style:italic;color:var(--coral);font-size:74px;letter-spacing:-1.5px;display:block}\n.b-title b{font-family:\"Bebas Neue\",sans-serif;font-weight:400;font-size:170px;letter-spacing:1px;display:block;margin-top:-6px}\n.b-spark{color:var(--coral);position:absolute;font-size:26px;line-height:1}\n.b-name{font-family:\"Caveat\",cursive;font-size:30px;font-weight:700;position:absolute;top:96px;right:64px;max-width:250px;text-align:left;transform:rotate(-4deg);line-height:1.05}\n.b-name small{display:block;font:600 10px \"DM Sans\",sans-serif;letter-spacing:.28em;text-transform:uppercase;color:var(--soft);transform:rotate(4deg);margin-bottom:4px}\n.b-prize{position:absolute;top:178px;right:58px;width:250px;background:#fff;padding:12px 12px 14px;box-shadow:0 18px 30px -18px rgba(60,40,0,.55),0 1px 2px rgba(0,0,0,.08);transform:rotate(4deg)}\n.b-prize .img{height:220px;background:#eee center/cover no-repeat}\n.b-prize .cap{font-family:\"Caveat\",cursive;font-weight:700;font-size:25px;line-height:1.05;margin-top:10px;text-align:center;overflow-wrap:anywhere}\n.b-prize.nophoto{padding:26px 20px 24px;transform:rotate(3deg)}\n.b-prize.nophoto .img{display:none}\n.b-prize.nophoto .cap{margin-top:0;font-size:34px}\n.b-prize .pk{display:block;font:600 10px \"DM Sans\",sans-serif;letter-spacing:.28em;text-transform:uppercase;color:var(--coral);margin-bottom:6px}\n.b-tape{position:absolute;top:-12px;left:50%;width:84px;height:24px;margin-left:-42px;background:rgba(255,96,64,.25);transform:rotate(-3deg)}\n.b-label{font:600 10.5px \"DM Sans\",sans-serif;letter-spacing:.3em;text-transform:uppercase;color:var(--soft)}\n.b-goals{position:absolute;left:58px;top:372px;width:410px}\n.b-goals .b-label{margin-bottom:10px}\n.b-goal{display:flex;gap:14px;align-items:baseline;border-top:1px solid var(--line);padding:10px 0;height:100px;overflow:hidden}\n.b-goal i{font-style:normal;color:var(--coral);font-size:18px;flex:none}\n.b-goal span{font-family:\"Bebas Neue\",sans-serif;font-size:40px;line-height:.98;letter-spacing:.5px;overflow-wrap:anywhere}\n.b-somelabel{position:absolute;left:58px;top:722px}\n.b-card{position:absolute;left:58px;top:750px;width:330px;height:200px;border-radius:18px;background:linear-gradient(135deg,#24211d,#171512 60%,#0f0e0c);color:var(--cream);padding:18px 22px;box-shadow:0 30px 50px -30px rgba(60,40,0,.6)}\n.b-card .top{display:flex;justify-content:space-between;font-size:9px;letter-spacing:.28em;text-transform:uppercase;opacity:.85}\n.b-card .nums{display:flex;gap:42px;margin-top:22px}\n.b-card .n{font-family:\"Bebas Neue\",sans-serif;font-size:62px;line-height:.9;white-space:nowrap}\n.b-card .n small{display:block;font:600 9.5px \"DM Sans\",sans-serif;letter-spacing:.28em;text-transform:uppercase;color:#f0b5a6;margin-top:6px}\n.b-card .foot{position:absolute;left:22px;right:22px;bottom:14px;display:flex;justify-content:space-between;font-size:10px;opacity:.75}\n.b-milelabel{position:absolute;left:436px;top:680px}\n.b-miles{position:absolute;left:436px;top:708px;width:300px;display:grid;grid-template-columns:1fr 1fr;gap:14px}\n.b-note{background:#fff;padding:12px 12px 10px;box-shadow:0 10px 18px -12px rgba(60,40,0,.45);height:126px;overflow:hidden}\n.b-note:nth-child(1){transform:rotate(-2deg)}.b-note:nth-child(2){transform:rotate(1.5deg)}.b-note:nth-child(3){transform:rotate(1deg)}.b-note:nth-child(4){transform:rotate(-1.5deg)}\n.b-note b{font-family:\"Bebas Neue\",sans-serif;font-weight:400;font-size:21px;color:var(--coral);letter-spacing:.5px;display:block}\n.b-note p{margin:2px 0 0;font-family:\"Caveat\",cursive;font-weight:700;font-size:21px;line-height:1.05;overflow-wrap:anywhere}\n.b-logo{position:absolute;left:0;right:0;bottom:30px;text-align:center}\n.b-logo img{height:52px}\n.ghost{color:rgba(23,21,18,.22)!important}\n.b-card .ghost{color:rgba(253,250,240,.25)!important}\n</style>\n<style>\n#vb,#vb *{box-sizing:border-box}\n#vb{color:var(--ink);font:17px/1.55 \"DM Sans\",system-ui,sans-serif;text-align:left;background:var(--cream)}\n#vb button{letter-spacing:normal;text-transform:none;box-shadow:none}\n#vb h2,#vb h3,#vb p{margin-top:0}\n.app{display:grid;grid-template-columns:minmax(0,460px) minmax(0,1fr);min-height:100vh}\n.panel{padding:40px clamp(20px,4vw,48px);display:flex;flex-direction:column;border-right:1px solid var(--line)}\n.eyebrow{display:flex;align-items:center;gap:12px;font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:var(--coral)}\n.eyebrow::after{content:\"\";width:48px;height:1px;background:var(--coral)}\n.step{margin-top:28px;flex:1}\n.count{font-family:\"Bebas Neue\",sans-serif;font-size:20px;letter-spacing:.06em;color:var(--soft)}\n.bar{height:3px;background:var(--line);margin:8px 0 26px}\n.bar i{display:block;height:100%;background:var(--coral);transition:width .4s ease}\n.step h2{font-family:\"Instrument Serif\",serif;font-style:italic;font-weight:400;color:var(--coral);font-size:clamp(34px,4.2vw,46px);line-height:1.02;letter-spacing:-.5px;margin:0 0 12px;text-wrap:balance}\n.step p.help{color:var(--soft);font-size:16px;margin:0 0 22px;max-width:40ch}\n.fld{margin-bottom:18px}\n.fld label{display:block;font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;margin-bottom:4px}\n.fld input[type=text],.fld textarea{width:100%;font:18px/1.45 \"DM Sans\",sans-serif;color:var(--ink);background:transparent;border:0;border-bottom:1.5px solid var(--ink);padding:8px 2px;resize:none;border-radius:0}\n.fld textarea{min-height:64px}\n.fld input:focus,.fld textarea:focus{outline:none;border-bottom-color:var(--coral);background:rgba(255,96,64,.05)}\n.photo{display:flex;align-items:center;gap:14px;flex-wrap:wrap}\n.photo img{width:72px;height:72px;object-fit:cover;border:6px solid #fff;box-shadow:0 6px 14px -8px rgba(0,0,0,.5)}\n.btn{font:600 15px \"DM Sans\",sans-serif;min-height:46px;padding:0 24px;border-radius:999px;border:1.5px solid var(--ink);background:var(--ink);color:var(--cream);cursor:pointer;display:inline-flex;align-items:center;gap:8px}\n.btn.ghost-btn{background:transparent;color:var(--ink)}\n.btn.coral{background:var(--coral);border-color:var(--coral)}\n.btn:focus-visible,.link:focus-visible{outline:2px solid var(--coral);outline-offset:3px}\n.nav{display:flex;justify-content:space-between;gap:12px;margin-top:28px;flex-wrap:wrap}\n.link{background:none;border:0;padding:6px 0;font:500 14px \"DM Sans\",sans-serif;color:var(--soft);text-decoration:underline;cursor:pointer}\n.final{display:flex;flex-direction:column;gap:12px;align-items:flex-start}\n.result[hidden]{display:none!important}\n.result{background:#fff;padding:18px;box-shadow:0 18px 30px -22px rgba(60,40,0,.55);display:flex;flex-direction:column;gap:12px;align-items:flex-start;width:100%;max-width:360px}\n.result h3{font-family:\"Instrument Serif\",serif;font-style:italic;font-weight:400;color:var(--coral);font-size:30px;line-height:1;margin:0}\n.result video,.result img{width:100%;max-width:200px;display:block;border:1px solid var(--line)}\n.result .hint{font-size:14px;color:var(--soft);margin:0}\n.status{font-size:14px;color:var(--soft);min-height:1.5em;margin-top:6px}\n.foot{display:flex;gap:18px;flex-wrap:wrap;margin-top:24px;padding-top:14px;border-top:1px solid var(--line)}\n.stage{background:#efe8d8;display:flex;justify-content:center;align-items:flex-start;padding:32px 20px;position:sticky;top:0;height:100vh;overflow:hidden}\n.scaler{transform-origin:top center;box-shadow:0 30px 60px -30px rgba(60,40,0,.5)}\n.confirm{display:none;gap:10px;align-items:center;flex-wrap:wrap;font-size:14px}.confirm.on{display:flex}\n@media(max-width:860px){\n .app{grid-template-columns:minmax(0,1fr);min-height:0}\n .panel{border-right:0;border-bottom:1px solid var(--line)}\n .stage{position:static;height:auto;padding:20px 12px;overflow:hidden}\n}\n@media (prefers-reduced-motion:reduce){.bar i{transition:none}}\n\n#vb .remind{margin-top:30px;padding-top:22px;border-top:1px solid var(--line);max-width:420px}\n#vb .remind h3{font-family:\"Instrument Serif\",serif;font-style:italic;font-weight:400;color:var(--coral);font-size:30px;line-height:1.05;margin:0 0 8px}\n#vb .consent{display:flex;gap:10px;align-items:flex-start;font-size:14px;color:var(--soft);margin:4px 0 16px;cursor:pointer}\n#vb .consent input{width:18px;height:18px;margin-top:2px;accent-color:#ff6040;flex:none}\n#vb .step h2{font-family:\"Instrument Serif\",serif !important;font-style:italic !important;font-weight:400 !important;color:var(--coral) !important;letter-spacing:-.5px !important;text-transform:none !important}\n#vb .remind h3,#vb .result h3{font-family:\"Instrument Serif\",serif !important;font-style:italic !important;font-weight:400 !important;color:var(--coral) !important;text-transform:none !important}\n#vb .b-logo img,#vb .board img{display:inline-block !important;margin:0 auto !important;max-width:none}\n#vb .b-logo{text-align:center !important}\n#vb .fld label{color:var(--ink)}\n#vb .fld label.long{text-transform:none;letter-spacing:normal;font-size:15px;font-weight:600;line-height:1.4;margin-bottom:2px}\n#vb .btn{line-height:1;text-decoration:none}\n</style>\n<div id=\"vb\">\n\n<div class=\"app\">\n <section class=\"panel\">\n  <div class=\"eyebrow\">Writers Clubhouse</div>\n  <div class=\"step\" id=\"step\"></div>\n  <div class=\"foot\">\n   <button class=\"link\" id=\"importBtn\" type=\"button\">Hent et board, du har gemt</button>\n   <input type=\"file\" id=\"importFile\" accept=\"application/pdf,.pdf\" hidden>\n   <button class=\"link\" id=\"resetBtn\" type=\"button\">Start forfra</button>\n   <span class=\"confirm\" id=\"confirm\">Slette alt, du har skrevet? <button class=\"btn\" id=\"yes\" type=\"button\">Ja, start forfra</button><button class=\"btn ghost-btn\" id=\"no\" type=\"button\">Nej</button></span>\n  </div>\n </section>\n <section class=\"stage\" id=\"stage\" aria-label=\"Dit vision board\">\n  <div class=\"scaler\" id=\"scaler\"><div id=\"boardWrap\"></div></div>\n </section>\n</div>\n\n\n\n</div>";

{
const LOGO="https://pernilleredder.github.io/mitforfatteraar/logo.png";
const KEY='wc-visionboard-2027';
const blank=()=>({v:1,name:'',goals:['','',''],miles:['','','',''],followers:'',posts:'',prize:'',photo:''});
let S=blank(), step=0;
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.v===1)S=Object.assign(blank(),s)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){try{const t=Object.assign({},S,{photo:''});localStorage.setItem(KEY,JSON.stringify(t))}catch(e2){}}};
const Q=['Første kvartal','Andet kvartal','Tredje kvartal','Fjerde kvartal'];

const STEPS=[
 {h:'Skriv dit navn.',p:'',f:[{k:'name',l:'Dit navn',one:1}]},
 {h:'Hvad er dit største mål som forfatter i 2027?',p:'',f:[{k:'goals.0',l:'Mål nummer ét'}]},
 {h:'Hvad er dit næststørste mål i 2027?',p:'',f:[{k:'goals.1',l:'Mål nummer to'}]},
 {h:'Ét mål mere. Det må gerne kilde lidt i maven, når du tænker på det.',p:'',f:[{k:'goals.2',l:'Mål nummer tre'}]},
 {h:'Milepæle.',p:'Hvad skal der ske i løbet af året, så du når dine mål?',f:['1. kvartal: Årets tre første måneder: Hvad er ét delmål for dem?','2. kvartal: April til juni. Hvad vil du fokusere på her?','3. kvartal: Juli til september: Hvad skal du nå her?','4. kvartal: Hvad skal dit fokus være her?'].map((q,i)=>({k:'miles.'+i,l:q,long:1}))},
 {h:'SoMe.',p:'Hvad skal der ske på dit sociale medie i 2027?',f:[{k:'followers',l:'Sæt et mål for, hvor mange følgere, du vil have ved udgangen af 2027.',one:1,num:1,long:1},{k:'posts',l:'Hvor mange opslag vil du gå efter at oprette? (1 om ugen = 52) (2 om ugen = 104) (5 om ugen = 260)',one:1,num:1,long:1}]},
 {h:'Hvad får du, når du er i mål?',p:'Præmien er vigtig. Vælg noget, du virkelig har lyst til. Har du et billede af den, kan du lægge det ind.',f:[{k:'prize',l:'Min præmie'}],photo:1},
 {final:1}
];
const get=k=>{const [a,b]=k.split('.');return b===undefined?S[a]:S[a][+b]};
const set=(k,v)=>{const [a,b]=k.split('.');if(b===undefined)S[a]=v;else S[a][+b]=v};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* board */
const boardHTML=(d,forFile)=>{
 const g=(v,ph)=>v?`<span>${esc(v)}</span>`:(forFile?'<span></span>':`<span class="ghost">${ph}</span>`);
 const goals=d.goals.map((v,i)=>(!v&&forFile)?'':`<div class="b-goal"><i>✦</i>${g(v,['Dit vigtigste mål','Dit næste mål','Dit vilde mål'][i])}</div>`).join('');
 const notes=d.miles.map((v,i)=>(!v&&forFile)?'':`<div class="b-note"><b>${Q[i]}</b><p class="${v?'':'ghost'}">${v?esc(v):''}</p></div>`).join('');
 const num=(v,ph)=>v?esc(v):`<span class="ghost">${ph}</span>`;
 const hasPrize=d.prize||d.photo;
 const prize=hasPrize||!forFile?`<div class="b-prize ${d.photo?'':'nophoto'}"><div class="b-tape"></div>${d.photo?`<div class="img" style="background-image:url('${d.photo}')"></div>`:''}<div class="cap">${d.photo?'':'<span class="pk">Min præmie</span>'}${d.prize?(d.photo?'Min præmie: ':'')+esc(d.prize):'<span class="ghost">Din præmie</span>'}</div></div>`:'';
 const some=(d.followers||d.posts||!forFile)?`<div class="b-label b-somelabel">SoMe i 2027</div><div class="b-card"><div class="top"><span>Adgangskort · Mit 2027</span><span style="color:#ff6040">✦</span></div><div class="nums">${(d.followers||!forFile)?`<div class="n">${num(d.followers,'0')}<small>Følgere</small></div>`:''}${(d.posts||!forFile)?`<div class="n">${num(d.posts,'0')}<small>Opslag</small></div>`:''}</div><div class="foot"><span>Medlem</span><span>Nº 2027</span></div></div>`:'';
 return `<div class="board" id="board">
 <div class="b-eyebrow">Writers Clubhouse · Vision board</div>
 <div class="b-title"><em>Mit forfatterår</em><b>2027</b></div>
 <span class="b-spark" style="left:376px;top:214px">✦</span><span class="b-spark" style="left:402px;top:252px;font-size:15px">✦</span>
 ${(d.name||!forFile)?`<div class="b-name"><small>Tilhører</small>${d.name?esc(d.name):'<span class="ghost">Dit navn</span>'}</div>`:''}
 ${prize}
 ${goals?`<div class="b-goals"><div class="b-label">Mål som forfatter</div>${goals}</div>`:''}
 ${some}
 ${notes?`<div class="b-label b-milelabel">Milepæle</div><div class="b-miles">${notes}</div>`:''}
 <div class="b-logo"><img src="${LOGO}" alt="Writers Clubhouse"></div>
</div>`};
const fit=root=>{
 const shrink=(el,max,min,h)=>{let s=max;el.style.fontSize=s+'px';while(el.scrollHeight>h&&s>min){s-=1;el.style.fontSize=s+'px'}};
 root.querySelectorAll('.b-goal span').forEach(e=>shrink(e,40,20,82));
 root.querySelectorAll('.b-note p').forEach(e=>shrink(e,21,14,86));
 root.querySelectorAll('.b-name').forEach(e=>shrink(e,30,18,80));
 root.querySelectorAll('.b-card .n').forEach(e=>{const t=e.firstChild&&e.firstChild.textContent||'';e.style.fontSize=(t.length>6?44:t.length>5?52:62)+'px'});
 root.querySelectorAll('.b-prize .cap').forEach(e=>{const ph=!e.closest('.nophoto');shrink(e,ph?25:34,15,ph?110:330)});
};
const wrap=document.getElementById('boardWrap'),scaler=document.getElementById('scaler'),stage=document.getElementById('stage');
const render=()=>{wrap.innerHTML=boardHTML(S,false);fit(wrap);scale()};
const canZoom=typeof CSS!=='undefined'&&CSS.supports&&CSS.supports('zoom','0.5');
const scale=()=>{const narrow=innerWidth<=860;const availW=stage.clientWidth-40;const availH=narrow?1e9:stage.clientHeight-64;const s=Math.min(availW/794,availH/1123,1);
 scaler.style.width='794px';scaler.style.height='1123px';
 if(canZoom){scaler.style.transform='none';scaler.style.zoom=s;scaler.style.margin='0'}
 else{scaler.style.transform=`scale(${s})`;scaler.style.marginBottom=(1123*s-1123)+'px';scaler.style.marginLeft=scaler.style.marginRight=((794*s-794)/2)+'px'}};
addEventListener('resize',scale);

/* steps */
const stepEl=document.getElementById('step');
const downscale=file=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{const m=1000,k=Math.min(1,m/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.84))};img.onerror=rej;img.src=r.result};r.onerror=rej;r.readAsDataURL(file)});
const show=()=>{
 const st=STEPS[step],total=STEPS.length-1;
 if(st.final){stepEl.innerHTML=`<div class="count">Færdig</div><div class="bar"><i style="width:100%"></i></div>
  <h2>Dit forfatterår er klar.</h2><p class="help">Hent boardet som PDF, print det, og hæng det et sted, hvor du ser det hver dag.</p>
  <div class="final"><button class="btn coral" id="pdfBtn" type="button">Hent dit vision board som PDF</button>
  <button class="btn" id="vidBtn" type="button">Lav en video til SoMe</button>
  <div class="status" id="status" aria-live="polite"></div>
  <div class="result" id="result" hidden></div>
  <canvas id="vidPrev" width="1080" height="1920" style="display:none;width:180px;height:320px;box-shadow:0 14px 30px -16px rgba(0,0,0,.5)"></canvas>
  <button class="link" id="back" type="button">Ret dine svar</button></div>
  <div class="remind" id="remind">${S.sent?`<h3>Du hører fra os.</h3><p class="help">Dine mål er gemt. Første påmindelse kommer, når første kvartal er gået.</p>`:`<h3>Skal vi huske dig på dine mål?</h3>
  <p class="help">Skriv den mail, du bruger til Writers Clubhouse. Så får du en lille påmindelse hvert kvartal med dine mål og et kort tjek-ind om, hvordan det går. Til december 2027 samler vi dit år i et Wrapped, du kan dele.</p>
  <div class="fld"><label for="remEmail">Din mail</label><input type="text" id="remEmail" inputmode="email" autocomplete="email"></div>
  <label class="consent"><input type="checkbox" id="remOk"><span>Ja tak. Mine mål gemmes hos Writers Clubhouse og bruges kun til mine påmindelser og mit Wrapped. Jeg kan altid framelde mig.</span></label>
  <button class="btn" id="remBtn" type="button">Mind mig om mine mål</button><div class="status" id="remStatus" aria-live="polite"></div>`}</div>`;
  document.getElementById('pdfBtn').onclick=makePDF;document.getElementById('vidBtn').onclick=makeVideo;const rb2=document.getElementById('remBtn');if(rb2)rb2.onclick=sendReminder;
  document.getElementById('back').onclick=()=>{step=0;show()};return}
 stepEl.innerHTML=`<div class="count">Spørgsmål ${step+1} af ${total}</div><div class="bar"><i style="width:${(step/total)*100}%"></i></div>
 <h2>${st.h}</h2>${st.p?`<p class="help">${st.p}</p>`:''}
 ${st.f.map((f,i)=>`<div class="fld"><label for="f${i}"${f.long?' class="long"':''}>${f.l}</label>${f.one?`<input type="text" id="f${i}" data-k="${f.k}" ${f.num?'inputmode="numeric"':''} autocomplete="off">`:`<textarea id="f${i}" data-k="${f.k}" rows="2"></textarea>`}</div>`).join('')}
 ${st.photo?`<div class="fld"><label>Billede af præmien (frivilligt)</label><div class="photo">${S.photo?`<img src="${S.photo}" alt="Dit billede">`:''}<button class="btn ghost-btn" id="pick" type="button">${S.photo?'Skift billede':'Vælg et billede'}</button>${S.photo?'<button class="link" id="rm" type="button">Fjern billedet</button>':''}<input type="file" id="photoIn" accept="image/*" hidden></div></div>`:''}
 <div class="nav">${step>0?'<button class="btn ghost-btn" id="prev" type="button">Tilbage</button>':'<span></span>'}<button class="btn" id="next" type="button">${step===total-1?'Se dit board':'Næste'} →</button></div>`;
 stepEl.querySelectorAll('[data-k]').forEach(el=>{el.value=get(el.dataset.k)||'';el.addEventListener('input',()=>{set(el.dataset.k,el.value.trim()?el.value:'' );render();save()});el.addEventListener('keydown',e=>{if(e.key==='Enter'&&(el.tagName==='INPUT'||!e.shiftKey)){e.preventDefault();go(1)}})});
 const first=stepEl.querySelector('[data-k]');if(first&&matchMedia('(min-width:861px)').matches)first.focus();
 const pv=document.getElementById('prev');if(pv)pv.onclick=()=>go(-1);
 document.getElementById('next').onclick=()=>go(1);
 if(st.photo){const pin=document.getElementById('photoIn');document.getElementById('pick').onclick=()=>pin.click();
  pin.onchange=async()=>{const f=pin.files[0];if(!f)return;try{S.photo=await downscale(f);save();render();show()}catch(e){}};
  const rm=document.getElementById('rm');if(rm)rm.onclick=()=>{S.photo='';save();render();show()}}
};
const go=d=>{step=Math.max(0,Math.min(STEPS.length-1,step+d));show()};

/* påmindelser via Kajabi-formular */
const FORM_ID='2149800439';
const MAP={name:'name',email:'email','goals.0':'custom_28','goals.1':'custom_29','goals.2':'custom_30','miles.0':'custom_31','miles.1':'custom_32','miles.2':'custom_33','miles.3':'custom_34',followers:'custom_35',posts:'custom_36',prize:'custom_37'};
async function sendReminder(){
 const st=document.getElementById('remStatus'),em=document.getElementById('remEmail').value.trim(),ok=document.getElementById('remOk').checked;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){st.textContent='Skriv en gyldig mailadresse.';return}
 if(!ok){st.textContent='Sæt flueben, så vi må gemme dine mål.';return}
 const f=document.querySelector('form[action*="/forms/'+FORM_ID+'/"]');
 if(!f){st.textContent='Det lykkedes ikke at gemme. Prøv igen om lidt.';return}
 const val=k=>k==='email'?em:k==='name'?(S.name||em.split('@')[0]):(get(k)||'');
 for(const [k,hh] of Object.entries(MAP)){const el=f.querySelector('[name="form_submission['+hh+']"]');if(el)el.value=val(k)}
 st.textContent='Gemmer dine mål …';
 const btn=document.getElementById('remBtn');btn.disabled=true;
 try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),credentials:'same-origin',headers:{'Accept':'text/html'}});
  const u=r.url||'';
  if(!r.ok||u.includes('form_submission_error')){st.textContent=u.includes('reason=email')?'Den mailadresse kunne vi ikke bruge. Tjek, at den er stavet rigtigt, og prøv igen.':'Det lykkedes ikke at gemme. Prøv igen om lidt.';btn.disabled=false;return}
  S.sent=true;save();show()}
 catch(e){st.textContent='Det lykkedes ikke at gemme. Tjek din forbindelse, og prøv igen.';btn.disabled=false}
}

/* PDF + video */
const loadScript=src=>new Promise((res,rej)=>{if(document.querySelector(`script[src="${src}"]`))return res();const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
const saveFile=async(name,blob,st,ok)=>{try{const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);st.textContent=ok}catch(e){st.textContent='Hentningen blev afbrudt. Prøv igen.'}};
const packData=()=>btoa(unescape(encodeURIComponent(JSON.stringify(Object.assign({},S,{photo:''})))));
let busy=false;
const slug=()=>{const n=(S.name||'').toLowerCase().replace(/æ/g,'ae').replace(/ø/g,'oe').replace(/å/g,'aa').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');return 'mit-forfatteraar-2027'+(n?'-'+n:'')};
let lastURL=null;
const showResult=(title,mediaHTML,btnLabel,onSave)=>{const r=document.getElementById('result');if(lastURL&&!mediaHTML.includes(lastURL)){}
 r.hidden=false;r.innerHTML=`<h3>${title}</h3>${mediaHTML}<p class="hint">Filen havner i din mappe med overførsler.</p><button class="btn coral" type="button" id="saveBtn">${btnLabel}</button>`;
 document.getElementById('saveBtn').onclick=onSave;r.scrollIntoView({behavior:'smooth',block:'nearest'})};
async function makePDF(){
 if(busy)return;busy=true;const st=document.getElementById('status');st.textContent='Laver din PDF …';
 try{
  await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
  await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  const host=document.createElement('div');host.id='vb';host.style.cssText='position:fixed;left:-10000px;top:0;width:auto;min-height:0;background:none';host.innerHTML=boardHTML(S,true);document.body.appendChild(host);
  if(document.fonts)await document.fonts.ready;fit(host);
  const fix=document.createElement('style');fix.textContent='body>div>img[width="1"][height="1"]{display:inline!important;max-width:none!important;width:1px!important;height:1px!important;margin:0!important;float:none!important}';document.head.appendChild(fix);
  let c;try{c=await html2canvas(host.querySelector('.board'),{scale:2.2,backgroundColor:'#fdfaf0',useCORS:true,logging:false})}finally{fix.remove()}
  host.remove();
  const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait'});
  pdf.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,210,297);
  pdf.setProperties({title:'Mit forfatterår 2027',subject:'Writers Clubhouse vision board',keywords:'wc2027:'+packData(),creator:'Writers Clubhouse'});
  const pblob=pdf.output('blob'),thumb=c.toDataURL('image/jpeg',.6);st.textContent='';
  showResult('Din PDF er klar',`<img src="${thumb}" alt="Dit vision board">`,'Gem din PDF',()=>saveFile(slug()+'.pdf',pblob,st,'Din PDF er gemt. Print den, og gem den til næste år.'));
 }catch(e){st.textContent='PDF\'en kunne ikke laves. Prøv igen om lidt.'}
 busy=false;
}

const W=1080,H=1920;
const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);
const wrapLines=(ctx,text,maxW)=>{const words=String(text).split(/\s+/).filter(Boolean);const lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t}if(cur)lines.push(cur);return lines};
const fitText=(ctx,text,font,max,min,maxW,maxLines)=>{let s=max,lines;do{ctx.font=font(s);lines=wrapLines(ctx,text,maxW);if(lines.length<=maxLines)break;s-=2}while(s>min);return {s,lines}};
const parseNum=v=>{const d=String(v).replace(/[.\s]/g,'').replace(',','.');return /^\d+(\.\d+)?$/.test(d)?parseFloat(d):null};
const fmt=n=>Math.round(n).toLocaleString('da-DK');
const spark=(ctx,x,y,r)=>{ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.quadraticCurveTo(x,y,x,y+r);ctx.quadraticCurveTo(x,y,x-r,y);ctx.quadraticCurveTo(x,y,x,y-r);ctx.fill()};
function buildScenes(){
 const sc=[];sc.push({k:'title',d:3});
 const goals=S.goals.filter(Boolean);if(goals.length)sc.push({k:'goals',d:1.2+goals.length*1.3,goals});
 if(S.miles.some(Boolean))sc.push({k:'miles',d:3});
 if(S.followers||S.posts)sc.push({k:'some',d:3});
 if(S.prize||S.photo)sc.push({k:'prize',d:3});
 sc.push({k:'end',d:2.6});
 let t=0;sc.forEach(s=>{s.t0=t;t+=s.d});return {sc,total:t};
}
function drawFrame(ctx,t,plan,imgs){
 ctx.fillStyle='#fdfaf0';ctx.fillRect(0,0,W,H);
 const s=plan.sc.find(x=>t>=x.t0&&t<x.t0+x.d)||plan.sc[plan.sc.length-1];
 ctx.save();if(s.k!=='end')ctx.translate(0,170);
 const lt=t-s.t0,fadeOut=Math.min(1,(s.d-lt)/0.35);ctx.globalAlpha=s.k==='end'?1:Math.max(0,fadeOut);
 const coral='#ff6040',ink='#171512',soft='#6b6459';
 const eyebrow=(txt,y,a)=>{ctx.globalAlpha*=1;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=coral;ctx.font='600 30px "DM Sans"';ctx.textAlign='left';ctx.letterSpacing='9px';ctx.fillText(txt.toUpperCase(),90,y);ctx.restore()};
 ctx.textBaseline='alphabetic';
 if(s.k==='title'){
  eyebrow('Writers Clubhouse',300,ease(lt/0.5));
  ctx.save();const a=ease((lt-0.2)/0.7);ctx.globalAlpha*=a;ctx.fillStyle=coral;ctx.font='italic 400 150px "Instrument Serif"';ctx.fillText('Mit forfatterår',80,520+40*(1-a));ctx.restore();
  ctx.save();const b=ease((lt-0.6)/0.8);ctx.globalAlpha*=b;ctx.fillStyle=ink;ctx.font='400 430px "Bebas Neue"';ctx.fillText('2027',70,900+80*(1-b));ctx.restore();
  ctx.save();ctx.globalAlpha*=ease((lt-1.2)/0.5);ctx.fillStyle=coral;spark(ctx,860,640,36);spark(ctx,920,720,20);ctx.restore();
  if(S.name){ctx.save();const c=ease((lt-1.5)/0.6);ctx.globalAlpha*=c;ctx.translate(110,1100);ctx.rotate(-0.06);ctx.fillStyle=soft;ctx.font='600 28px "DM Sans"';ctx.letterSpacing='8px';ctx.fillText('TILHØRER',0,0);ctx.letterSpacing='0px';ctx.fillStyle=ink;const f=fitText(ctx,S.name,z=>`700 ${z}px Caveat`,96,48,820,1);ctx.font=`700 ${f.s}px Caveat`;ctx.fillText(f.lines[0]||'',0,f.s);ctx.restore()}
 }
 if(s.k==='goals'){
  eyebrow('Mål som forfatter',300,ease(lt/0.4));
  let y=400;s.goals.forEach((g,i)=>{const a=ease((lt-0.5-i*1.3)/0.6);if(a<=0){return}
   const f=fitText(ctx,g.toUpperCase(),z=>`400 ${z}px "Bebas Neue"`,104,56,820,2);const lh=f.s*0.98;const hgt=f.lines.length*lh;
   ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle='rgba(23,21,18,.18)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(90,y);ctx.lineTo(990,y);ctx.stroke();
   ctx.fillStyle=coral;spark(ctx,112,y+60,20);ctx.fillStyle=ink;ctx.font=`400 ${f.s}px "Bebas Neue"`;f.lines.forEach((l,j)=>ctx.fillText(l,160+40*(1-a),y+30+f.s*0.85+j*lh));ctx.restore();
   y+=hgt+90});
 }
 if(s.k==='miles'){
  eyebrow('Milepæle',300,ease(lt/0.4));
  const pos=[[90,380,-0.035],[560,410,0.03],[100,910,0.02],[570,935,-0.03]];
  S.miles.forEach((m,i)=>{const a=ease((lt-0.3-i*0.4)/0.5);if(a<=0)return;const [x,y,r]=pos[i];
   ctx.save();ctx.globalAlpha*=a;ctx.translate(x+210,y+230);ctx.rotate(r);ctx.scale(0.85+0.15*a,0.85+0.15*a);ctx.translate(-210,-230);
   ctx.shadowColor='rgba(60,40,0,.25)';ctx.shadowBlur=30;ctx.shadowOffsetY=16;ctx.fillStyle='#fff';ctx.fillRect(0,0,420,460);ctx.shadowColor='transparent';
   ctx.fillStyle=coral;ctx.font='400 54px "Bebas Neue"';ctx.fillText(Q[i].toUpperCase(),34,80);
   ctx.fillStyle=m?ink:'rgba(23,21,18,.25)';const f=fitText(ctx,m||'…',z=>`700 ${z}px Caveat`,64,32,352,5);ctx.font=`700 ${f.s}px Caveat`;f.lines.forEach((l,j)=>ctx.fillText(l,34,160+j*f.s*1.05));ctx.restore()});
 }
 if(s.k==='some'){
  eyebrow('SoMe i 2027',300,ease(lt/0.4));
  const a=ease((lt-0.2)/0.7);ctx.save();ctx.globalAlpha*=a;ctx.translate(0,200*(1-a));
  const x=90,y=560,w=900,hh=560,r=48;const g=ctx.createLinearGradient(x,y,x+w,y+hh);g.addColorStop(0,'#24211d');g.addColorStop(.6,'#171512');g.addColorStop(1,'#0f0e0c');
  ctx.shadowColor='rgba(60,40,0,.45)';ctx.shadowBlur=60;ctx.shadowOffsetY=40;ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x,y,w,hh,r);ctx.fill();ctx.shadowColor='transparent';
  ctx.fillStyle='rgba(253,250,240,.8)';ctx.font='500 24px "DM Sans"';ctx.letterSpacing='7px';ctx.fillText('ADGANGSKORT · MIT 2027',x+56,y+80);ctx.fillStyle=coral;spark(ctx,x+w-70,y+72,16);
  const p=ease((lt-0.6)/1.6);const items=[[S.followers,'FØLGERE'],[S.posts,'OPSLAG']].filter(i=>i[0]);
  items.forEach(([v,l],i)=>{const n=parseNum(v);const txt=n===null?v:fmt(n*p);ctx.letterSpacing='0px';ctx.fillStyle='#fdfaf0';const f=fitText(ctx,txt,z=>`400 ${z}px "Bebas Neue"`,190,80,380,1);ctx.font=`400 ${f.s}px "Bebas Neue"`;ctx.fillText(txt,x+56+i*420,y+330);ctx.fillStyle='#f0b5a6';ctx.font='600 26px "DM Sans"';ctx.letterSpacing='8px';ctx.fillText(l,x+60+i*420,y+390)});
  ctx.letterSpacing='0px';ctx.fillStyle='rgba(253,250,240,.7)';ctx.font='400 26px "DM Sans"';ctx.fillText('Medlem',x+56,y+hh-50);ctx.textAlign='right';ctx.fillText('Nº 2027',x+w-56,y+hh-50);ctx.textAlign='left';ctx.restore();
 }
 if(s.k==='prize'){
  eyebrow('Min præmie',300,ease(lt/0.4));
  const a=ease((lt-0.2)/0.8);ctx.save();ctx.globalAlpha*=a;ctx.translate(540,830-120*(1-a));ctx.rotate(0.05*a+0.12*(1-a));
  const pw=760,photo=imgs.photo;const capF=fitText(ctx,S.prize||'',z=>`700 ${z}px Caveat`,photo?70:96,40,pw-100,photo?3:6);const capH=S.prize?capF.lines.length*capF.s*1.05:0;
  const ph=photo?520:0;const total=(photo?40+ph+40:70)+capH+(photo?60:70);
  ctx.shadowColor='rgba(60,40,0,.4)';ctx.shadowBlur=50;ctx.shadowOffsetY=30;ctx.fillStyle='#fff';ctx.fillRect(-pw/2,-total/2,pw,total);ctx.shadowColor='transparent';
  ctx.fillStyle='rgba(255,96,64,.28)';ctx.save();ctx.translate(0,-total/2);ctx.rotate(-0.05);ctx.fillRect(-120,-26,240,52);ctx.restore();
  let yy=-total/2+40;
  if(photo){const iw=photo.width,ih=photo.height,tw=pw-80,k=Math.max(tw/iw,ph/ih);const sw=tw/k,sh=ph/k;ctx.drawImage(photo,(iw-sw)/2,(ih-sh)/2,sw,sh,-tw/2,yy,tw,ph);yy+=ph+40}else yy+=30;
  ctx.fillStyle=ink;ctx.textAlign='center';ctx.font=`700 ${capF.s}px Caveat`;capF.lines.forEach((l,j)=>ctx.fillText(l,0,yy+capF.s*0.9+j*capF.s*1.05));ctx.textAlign='left';ctx.restore();
 }
 if(s.k==='end'){
  const a=ease(lt/0.6);ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';ctx.fillStyle=coral;ctx.font='italic 400 110px "Instrument Serif"';ctx.fillText('Mit forfatterår',540,760);
  ctx.fillStyle=ink;ctx.font='400 300px "Bebas Neue"';ctx.fillText('2027',540,1040);ctx.fillStyle=coral;spark(ctx,850,820,28);
  if(imgs.logo){const lw=520,lh=lw*imgs.logo.height/imgs.logo.width;ctx.drawImage(imgs.logo,540-lw/2,1180,lw,lh)}
  ctx.textAlign='left';ctx.restore();
 }
 ctx.restore();ctx.globalAlpha=1;
}
const loadImg=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();if(/^https?:/.test(src))i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function makeVideo(){
 if(busy)return;const st=document.getElementById('status');
 if(typeof MediaRecorder==='undefined'){st.textContent='Din browser kan ikke lave video. Prøv i Chrome, Edge eller Safari.';return}
 busy=true;
 const cv=document.getElementById('vidPrev');cv.style.display='block';const ctx=cv.getContext('2d');
 try{await Promise.all(['400 100px "Bebas Neue"','italic 400 100px "Instrument Serif"','700 60px Caveat','600 30px "DM Sans"','400 30px "DM Sans"','500 30px "DM Sans"'].map(f=>document.fonts.load(f)))}catch(e){}
 const imgs={photo:await loadImg(S.photo),logo:await loadImg(LOGO)};
 const plan=buildScenes();
 const types=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'];const type=types.find(t=>MediaRecorder.isTypeSupported(t))||'';
 const stream=cv.captureStream(30);let rec;try{rec=new MediaRecorder(stream,type?{mimeType:type,videoBitsPerSecond:8000000}:undefined)}catch(e){st.textContent='Videoen kunne ikke startes i denne browser.';busy=false;return}
 const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
 const done=new Promise(r=>rec.onstop=r);
 drawFrame(ctx,0,plan,imgs);rec.start(250);
 const t0=performance.now();
 await new Promise(res=>{const tick=()=>{const t=(performance.now()-t0)/1000;drawFrame(ctx,Math.min(t,plan.total),plan,imgs);st.textContent=`Optager din video … ${Math.max(0,Math.ceil(plan.total-t))} sek.`;if(t<plan.total+0.3)requestAnimationFrame(tick);else res()};requestAnimationFrame(tick)});
 rec.stop();await done;
 const mime=(rec.mimeType||type||'video/webm').split(';')[0];const ext=mime.includes('mp4')?'mp4':'webm';
 const blob=new Blob(chunks,{type:mime});
 cv.style.display='none';st.textContent='';
 if(lastURL)URL.revokeObjectURL(lastURL);lastURL=URL.createObjectURL(blob);
 showResult('Din video er klar',`<video src="${lastURL}" autoplay muted loop playsinline></video>`,'Gem videoen',()=>saveFile(slug()+'.'+ext,blob,st,ext==='mp4'?'Din video er gemt. Del den som story eller reel.':'Din video er gemt. Den er i webm-format, så åbn den gerne i Chrome eller CapCut, før du deler den.'));
 busy=false;
}

/* import + reset */
const imp=document.getElementById('importFile');
document.getElementById('importBtn').onclick=()=>imp.click();
imp.onchange=async()=>{const f=imp.files[0];if(!f)return;try{
 await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
 const lib=window.pdfjsLib;lib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
 const pdf=await lib.getDocument({data:new Uint8Array(await f.arrayBuffer())}).promise;const md=await pdf.getMetadata();const kw=(md.info&&md.info.Keywords)||'';
 if(kw.startsWith('wc2027:')){const d=JSON.parse(decodeURIComponent(escape(atob(kw.slice(7)))));if(d&&d.v===1){S=Object.assign(blank(),d,{photo:S.photo||''});save();render();step=STEPS.length-1;show()}}
}catch(e){}imp.value=''};
const conf=document.getElementById('confirm'),rb=document.getElementById('resetBtn');
rb.onclick=()=>{conf.classList.add('on');rb.style.display='none'};
document.getElementById('no').onclick=()=>{conf.classList.remove('on');rb.style.display=''};
document.getElementById('yes').onclick=()=>{S=blank();try{localStorage.removeItem(KEY)}catch(e){}conf.classList.remove('on');rb.style.display='';step=0;render();show()};

render();show();
if(document.fonts)document.fonts.ready.then(render);
}

})();
