"use strict";

const icons = {
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>', back:'<path d="M20 12H5m6-6-6 6 6 6"/>',
  right:'<path d="m9 6 6 6-6 6"/>', upRight:'<path d="M6 18 18 6M7 6h11v11"/>',
  book:'<path d="M3 5c3-1 6-.5 9 1.5C15 4.5 18 4 21 5v14c-3-1-6-.5-9 1.5C9 18.5 6 18 3 19ZM12 7v13"/>',
  expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
  grid:'<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.4"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.4"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.4"/><rect x="14" y="14" width="6.5" height="6.5" rx="1.4"/>',
  shield:'<path d="M12 3 4.5 6v5c0 5 3 8 7.5 10 4.5-2 7.5-5 7.5-10V6Z"/><path d="m8.5 12 2.2 2.2 4.6-4.7"/>',
  case:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5c0-1 .7-2 2-2h3c1.3 0 2 1 2 2v2M3 11c5 3 13 3 18 0m-9 1v3"/>',
  plane:'<path d="m21 3-6 18-3-8-9-3 18-7ZM12 13l9-10"/>',
  syringe:'<path d="m14 4 6 6m-2-8 4 4m-8.5 1.5 3 3-8 8-3-3Zm2.8 1.4 3.3-3.3M6 18l-4 4m6.5-10 3 3"/>',
  stomach:'<path d="M12 3v5c0 2-2 3-3 3-2 0-4 2-4 5v3h3c0-2 1-3 3-3 2 0 4 2 6 1 4-2 4-9 1-11-2-1-3-.5-4-3"/>',
  wallet:'<path d="M20 8H6c-2.7 0-3.4-3-1-3.6l12-2V8M4 7v11a2 2 0 0 0 2 2h14V8m0 4h-5v4h5"/>',
  drop:'<path d="M12 2C10 6 5 10.5 5 15a7 7 0 0 0 14 0c0-4.5-5-9-7-13Z"/><path d="M8.5 15.5c.2 1.7 1.5 2.8 3 3"/>',
  pulse:'<path d="M2 12h5l3-7 4 14 3-7h5"/>',chart:'<path d="M3 3v17h18M6 14l4-4 4 2 6-7"/>',
  check:'<path d="m5 12 4 4L19 6"/>', leaf:'<path d="M5 20C4 9 10 4 21 3c0 11-5 16-13 15m-3 3L16 9"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',zoom:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>'
};
const icon = (key) => '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
const main = document.querySelector("main");
const dialog = document.querySelector("#detail");
const stages = ["explore","recognize","recommend"];
const titles = ["Explore","Recognize","Recommend"];
const photo = p => "assets/profiles/"+p.id+".webp";
const figure = n => "assets/evidence/figure-"+n+".webp";
const remembered = new Map();
let lastProfile = "";
let opener = null;

function readRoute(){
  const [page,id,topic] = location.hash.slice(1).split("/");
  const profile = profiles.find(p => p.id === id);
  if(!stages.includes(page) || (page !== "explore" && !profile)) return {page:"explore",profile:null};
  return {page,profile,topic:profile && (profile.topics.includes(topic) ? topic : profile.topics[0])};
}
function link(page,p,topic){
  if(!p) return "#explore";
  return "#"+page+"/"+p.id+(page === "recommend" ? "/"+(topic || remembered.get(p.id) || p.topics[0]) : "");
}
function renderSteps(page,p){
  const i = stages.indexOf(page);
  document.querySelector("#steps").innerHTML=stages.map((stage,j)=>{
    const label = '<span class="step-num">'+(j<i ? icon("check") : "0"+(j+1))+'</span>'+titles[j];
    return (j ? '<span class="step-line" aria-hidden="true"></span>' : '')+
      (j && !p ? '<span class="step inactive" aria-disabled="true">'+label+'</span>' :
        '<a class="step '+(j===i ? 'current' : '')+'" '+(j===i?'aria-current="step"':'')+' href="'+link(stage,p)+'">'+label+'</a>');
  }).join("");
}
function explore(p){
  return `<section class="explore page"><div class="hero"><div class="hero-copy"><div class="overline light"><span class="rule"></span>Luteal Phase Support · ART</div>
  <h1>Profil pasien mana yang<br><em>sering Dokter temui?</em></h1>
  <p>Pilih satu profil untuk membahas kebutuhan pasien dan dukungan fase luteal.</p></div></div>
  <div class="section-heading"><h2>Pilih profil pasien</h2><span>${icon('grid')} 9 profil</span></div>
  <div class="profiles">${profiles.map((item)=>`<a class="profile-card ${item.id===p?.id?'selected':''}" href="${link('recognize',item)}" data-profile="${item.id}">
  <img class="thumb" src="${photo(item)}" alt=""><div class="card-copy"><span class="card-icon">${icon(item.icon)}</span><h3>${item.name}</h3><span class="card-sub" lang="en">${item.original}</span></div>
  <span class="round-arrow">${icon(item.id===p?.id?'check':'upRight')}</span></a>`).join("")}</div></section>`;
}
function topRow(p){
  return `<div class="context-row"><a class="backlink" href="${link('explore',p)}">${icon('back')} Ganti profil</a><span>${icon(p.icon)} ${p.name}</span></div>`;
}
function recognize(p){
  return `<section class="page inner">${topRow(p)}<div class="recognize-layout">
  <div class="portrait"><img src="${photo(p)}" alt=""><div class="portrait-label"><span>${p.group}</span><h2>${p.name}</h2><small lang="en">${p.original}</small></div></div>
  <div class="recognize-copy"><div class="overline"><span class="rule"></span>Recognize</div><h1>${p.question}</h1>
  <ul class="prompts">${p.points.map(s=>'<li>'+icon('right')+'<span>'+s+'</span></li>').join('')}</ul>
  <div class="need"><div class="overline">${icon('leaf')} Kebutuhan pasien</div><p>${p.need}</p></div>
  <a class="primary next" href="${link('recommend',p)}">Lihat rekomendasi ${icon('arrow')}</a></div></div></section>`;
}
function renderEvidence(t,key,p){
  const figs = key==="type" && p.id==="p4" ? [[11,"Perbandingan pesari dan kapsul pada dosis vaginal 800 mg/hari"]] : (t.figs || []);
  return `<article class="evidence" aria-labelledby="evidence-title"><div class="overline">${icon('book')} ${t.type}</div><h2 id="evidence-title">${t.title}</h2><p>${t.text}</p>
  ${figs.length?`<div class="figures">${figs.map(([num,caption],i)=>`<button class="fig-preview" data-fig="${num}" aria-label="Perbesar gambar: ${caption}"><img src="${figure(num)}" alt="${caption}"><span>${icon('zoom')}${figs.length>1?'Grafik '+(i+1):'Perbesar gambar'}</span></button>`).join('')}</div>`:''}
  <div class="source-row"><small>${t.refs.map(id=>sources[id][0]).join(' · ')}</small><button class="text-button" data-refs>${icon('book')} Referensi</button></div></article>`;
}
function recommend(p,key){
  const t=topics[key];
  return `<section class="page inner">${topRow(p)}<div class="recommend-layout">
  <div class="regimen"><div class="overline light"><span class="rule"></span>Recommend</div><h1>Dukungan fase luteal</h1>
  <p class="summary-need">${p.need}</p><dl><div><dt>Regimen dalam panduan</dt><dd>Cygest 400 mg <small>dua kali sehari</small></dd></div><div><dt>Rute pemberian</dt><dd>${p.route || 'Vaginal atau rektal'}</dd></div></dl>
  <p class="fit">${p.fit}</p><details class="compact-fit"><summary>Kebutuhan dan kesesuaian</summary><p>${p.need}</p><p>${p.fit}</p></details><a class="reg-back" href="${link('recognize',p)}">${icon('back')} Kebutuhan pasien</a></div>
  <div class="study-panel"><div class="study-heading"><h2>Bukti pendukung</h2><span>${p.topics.indexOf(key)+1} / ${p.topics.length}</span></div>
  <label class="compact-topics">Topik bukti<select id="topic-picker">${p.topics.map(k=>'<option value="'+k+'" '+(key===k?'selected':'')+'>'+topics[k].tab+'</option>').join("")}</select></label>
  <div class="topic-links" aria-label="Topik bukti">${p.topics.map(k=>'<a href="'+link('recommend',p,k)+'" data-topic="'+k+'" '+(k===key?'aria-current="true"':'')+'>'+topics[k].tab+'</a>').join('')}</div>
  ${renderEvidence(t,key,p)}</div></div></section>`;
}
function selectTopic(p,key){
  if(!p.topics.includes(key))return;
  history.replaceState(null,"",link("recommend",p,key));
  remembered.set(p.id,key);
  document.querySelector(".study-heading>span").textContent=(p.topics.indexOf(key)+1)+" / "+p.topics.length;
  for(const a of document.querySelectorAll("[data-topic]")){
    if(a.dataset.topic===key)a.setAttribute("aria-current","true");
    else a.removeAttribute("aria-current");
  }
  document.querySelector("#topic-picker").value=key;
  document.querySelector(".evidence").outerHTML=renderEvidence(topics[key],key,p);
  renderSteps("recommend",p);
}
main.addEventListener("change",e=>{
  if(e.target.id==="topic-picker")selectTopic(readRoute().profile,e.target.value);
});
function showPage(focus=true){
  const {page,profile,topic}=readRoute();
  if(dialog.open)dialog.close();
  if(profile)lastProfile=profile.id;
  const selected=profile || profiles.find(p=>p.id===lastProfile);
  if(page==="recommend")remembered.set(profile.id,topic);
  renderSteps(page,selected);
  main.dataset.page=page;
  main.innerHTML=page==="explore"?explore(selected):page==="recognize"?recognize(profile):recommend(profile,topic);
  document.title=titles[stages.indexOf(page)]+" · "+(page!=="explore"?profile.name+" · ":"")+"Cygest Patient Navigator";
  document.querySelector(".brand").href=link("explore",selected);
  if(focus){main.focus({preventScroll:true});window.scrollTo(0,0);}
}
function openDialog(title,html,wide=false){
  opener=document.activeElement;
  dialog.className=wide?"wide":"";
  dialog.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${title}</h2><button class="tool square" data-close aria-label="Tutup">${icon('close')}</button></div>${html}`;
  dialog.showModal();
  document.body.classList.add("modal-open");
  dialog.querySelector("[data-close]").focus();
}
dialog.addEventListener("close",()=>{document.body.classList.remove("modal-open");if(opener?.isConnected)opener.focus({preventScroll:true});});
dialog.addEventListener("click",e=>{
  if(e.target.closest("[data-close]"))dialog.close();
  else if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}
  else if(e.target.closest("[data-zoom]")){
    const panel=dialog.querySelector(".zoom-viewport");
    panel.classList.toggle("zoomed");
    const btn=dialog.querySelector("[data-zoom]");
    btn.textContent=panel.classList.contains("zoomed")?"Sesuaikan ukuran":"Perbesar 2×";
    btn.setAttribute("aria-pressed",String(panel.classList.contains("zoomed")));
  }
});
document.querySelector("#guide").innerHTML=icon("book")+'<span>Panduan</span>';
document.querySelector("#guide").setAttribute("aria-label","Panduan penggunaan");
document.querySelector("#guide").onclick=()=>openDialog("Panduan diskusi",`<div class="modal-body"><ol class="guide-list"><li><b>Explore</b><p>Pilih profil yang paling dekat dengan situasi pasien dalam praktik Dokter.</p></li><li><b>Recognize</b><p>Gunakan pertanyaan untuk mengenali kebutuhan dan pengalaman pasien.</p></li><li><b>Recommend</b><p>Tinjau regimen dari panduan, pilih topik bukti, lalu ketuk gambar atau referensi untuk melihat detailnya.</p></li></ol><p class="review-note">Materi diskusi tenaga kesehatan. Cocokkan regimen dan rute dengan informasi produk Cygest Indonesia terkini. Foto profil merupakan ilustrasi.</p></div>`);
document.querySelector("#medical").innerHTML=icon("shield")+'Khusus tenaga kesehatan';
const fsButton=document.querySelector("#fullscreen");
function syncFullscreen(){
  const active=Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  fsButton.hidden=!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  fsButton.setAttribute("aria-pressed",String(active));
  fsButton.setAttribute("aria-label",active?"Keluar dari layar penuh":"Layar penuh");
  fsButton.title=fsButton.getAttribute("aria-label");fsButton.innerHTML=icon("expand");
}
fsButton.onclick=async()=>{
  try{
    if(document.fullscreenElement || document.webkitFullscreenElement)await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else await (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(document.documentElement);
  }catch{openDialog("Layar penuh",'<p class="modal-body">Browser ini membatasi mode layar penuh. Gunakan kontrol tampilan pada browser untuk memperluas area presentasi.</p>');}
};
syncFullscreen();
document.addEventListener("fullscreenchange",syncFullscreen);
document.addEventListener("webkitfullscreenchange",syncFullscreen);
document.addEventListener("click",e=>{
  if(e.target.closest(".skip")){e.preventDefault();main.focus();return;}
  const {profile,topic,page}=readRoute();
  const card=e.target.closest("[data-profile]");
  if(card&&page==="explore"&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
    history.replaceState(null,"",link("explore",profiles.find(p=>p.id===card.dataset.profile)));
  }
  const tab=e.target.closest("[data-topic]");
  if(tab && !e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
    e.preventDefault();selectTopic(profile,tab.dataset.topic);return;
  }
  if(!profile||page!=="recommend")return;
  const t=topics[topic];
  if(e.target.closest("[data-refs]")){
    const list=[...new Set([...t.refs,"guide","product"])];
    openDialog("Referensi",`<div class="modal-body"><p class="modal-context">${profile.name} · ${t.title}</p><ol class="references">${list.map(key=>{const [name,desc,url]=sources[key];return '<li><b>'+name+'</b><p>'+desc+'</p>'+(url?'<a class="source-link" href="'+url+'" target="_blank" rel="noopener noreferrer">Buka sumber '+icon('upRight')+'</a>':'')+'</li>';}).join('')}</ol></div>`);
  }
  const fig=e.target.closest("[data-fig]");
  if(fig)openDialog("Gambar sumber",`<div class="viewer"><p>${fig.querySelector('img').alt}</p><div class="zoom-viewport" tabindex="0" aria-label="Area gambar yang dapat digeser"><img src="${figure(fig.dataset.fig)}" alt="${fig.querySelector('img').alt}"></div><div class="viewer-foot"><small>${t.refs.map(key=>sources[key][0]).join(' · ')}</small><button class="text-button" data-zoom aria-pressed="false">Perbesar 2×</button></div></div>`,true);
});
window.addEventListener("hashchange",()=>showPage());
showPage(false);
