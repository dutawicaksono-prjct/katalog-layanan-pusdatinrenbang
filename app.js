{
/* ====== util ====== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const E={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const h=s=>String(s??'').replace(/[&<>"']/g,c=>E[c]);
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').trim();
const uid=()=>'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const today=()=>new Date().toISOString().slice(0,10);
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)};

const ic=(n,c='i')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(window.ICONS||{})[n]||''}</svg>`;
const hydrate=(r=document)=>$$('i[data-i]',r).forEach(e=>e.outerHTML=ic(e.dataset.i));
const GICON={'Data & informasi':'database','Interoperabilitas':'arrow-left-right','Analitika':'chart-line','Aplikasi khusus':'app-window','Tata kelola & arsitektur':'landmark','Keamanan informasi':'shield-check','Infrastruktur data center':'server','Kecerdasan artifisial':'sparkles','Platform pendukung':'layers','Jaringan':'wifi','Perangkat TIK (BMN)':'monitor','Sertifikat & tanda tangan elektronik':'file-signature','Usulan di luar katalog':'lightbulb','Paket layanan':'package','Layanan Digital Pusdatinrenbang':'monitor','Layanan Integrasi Sistem Digital':'arrow-left-right'};
const PICON={DAT:'database',INT:'arrow-left-right',ANL:'chart-line',APL:'app-window',TKL:'landmark',KAM:'shield-check',INF:'server',AI:'sparkles',PLT:'layers',JAR:'wifi',PRK:'monitor',TTE:'file-signature',USL:'lightbulb',PKT:'package'};
// Daftar kelompok: disimpan di meta/__kelompok {daftar:[{nama,ikon}]}; kelompok yang dipakai layanan tapi belum terdaftar ikut ditampilkan
const KELID='__kelompok';
const KEL=()=>{const d=(meta[KELID]?.daftar||[]).filter(x=>x&&x.nama).map(x=>({...x}));const names=new Set(d.map(x=>x.nama));
  K.forEach(r=>{if(r.dihapus||r.aktif===false||!r.kelompok||names.has(r.kelompok))return;names.add(r.kelompok);d.push({nama:r.kelompok,ikon:GICON[r.kelompok]||PICON[String(r.kode_mnemonik).split('-')[0]]||'book-open'})});return d};
const gIconName=g=>(meta[KELID]?.daftar||[]).find(x=>x.nama===g)?.ikon||GICON[g]||'book-open';
const gicon=r=>PICON[String(r.kode_mnemonik).split('-')[0]]||(meta[KELID]?.daftar||[]).find(x=>x.nama===r.kelompok)?.ikon||GICON[r.kelompok]||'book-open';
const RC={CTO:'#2A78D6',CDO:'#0F9D8F',COO:'#C9A227'};
const roles=str=>String(str||'').split(',').map(x=>x.trim()).filter(x=>RC[x]).map(x=>`<span class="role" style="--c:${RC[x]}">${x}</span>`).join(' ');
const POICON=['server','layers','app-window','chart-line','database','sparkles','server','chart-pie','landmark','file-text'];
const empty=(icon,t,sub)=>`<div class="empty-st"><div class="ic">${ic(icon)}</div><p style="margin:0;font-weight:500">${t}</p>${sub?`<p class="small" style="margin:4px 0 0">${sub}</p>`:''}</div>`;
function parseDelim(text,d){ // RFC4180-ish, supports quoted newlines
  const rows=[];let row=[],f='',q=false;
  text=text.replace(/^﻿/,'');
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){if(c=='"'){if(text[i+1]=='"'){f+='"';i++}else q=false}else f+=c}
    else if(c=='"'&&f==='')q=true;
    else if(c==d){row.push(f);f=''}
    else if(c=='\n'||c=='\r'){if(c=='\r'&&text[i+1]=='\n')i++;row.push(f);rows.push(row);row=[];f=''}
    else f+=c}
  if(f!==''||row.length){row.push(f);rows.push(row)}
  return rows.filter(r=>r.some(x=>x.trim()!==''));
}
const csvCell=v=>/[",\n]/.test(v=String(v??''))?'"'+v.replace(/"/g,'""')+'"':v;

/* ====== kamus ====== */
const ORD={CTO:0,CDO:1,COO:2};
const POLA=['Hosting & tata kelola aplikasi','Konsolidasi data & dashboard','Pembangunan/pengembangan aplikasi','Dashboard & analisis data','Penyediaan & integrasi data','Pemanfaatan AI/LLM','Akses infrastruktur/server','Akses platform analitik','Arsitektur & pembaruan data','Koordinasi & telaah'];
const TITIK=['Perencanaan/KAK','Pengembangan','Siap hosting','Production'];// bawaan; bisa dikelola (meta/__titik)
const FITUR={pola:false,paket:false};// fitur yang sedang disembunyikan; ubah ke true untuk menampilkan lagi (data tetap tersimpan)
const TITID='__titik';
const TITIKS=()=>{const d=(meta[TITID]?.daftar||TITIK).filter(Boolean);const s=new Set(d);projects.forEach(p=>{if(p.titik&&!s.has(p.titik)){s.add(p.titik);d.push(p.titik)}});return [...s]};
const MEK=['Swakelola','Vendor','Hibah'];
const CEK=['bangun baru','pakai eksisting','integrasi'];
const PREFIX={DAT:'Data & informasi',INT:'Interoperabilitas',ANL:'Analitika',APL:'Aplikasi khusus',TKL:'Tata kelola & arsitektur',KAM:'Keamanan informasi',INF:'Infrastruktur data center',AI:'Kecerdasan artifisial',PLT:'Platform pendukung',JAR:'Jaringan',PRK:'Perangkat TIK',TTE:'Sertifikat elektronik',USL:'Di luar katalog',PKT:'Paket layanan'};
let K=[],byKode={},byAll={},PKT={};
const label=k=>{const r=byKode[k]||byAll[k];return r?`${r.nama_pendek} (${k})`:k};
const isUSL=k=>!String(k).startsWith('PKT-')&&(String(k).startsWith('USL-')||(K.length>0&&!byKode[k]));
// kode lama yang digabung/diganti sesuai Kertas Kerja Standar Pelayanan Internal (Des 2026); data lama tetap terbaca tanpa migrasi
const ALIASK={'DAT-BLOOM':'DAT-LSEG','DAT-STDSTAT':'DAT-STD','DAT-STDGEO':'DAT-STD','DAT-STAT':'DAT-PENUHI','DAT-GEO':'DAT-PENUHI','INT-STAT':'INT-BAGI','INT-GEO':'INT-BAGI',
  'KAM-PENTEST':'KAM-APL','KAM-VA':'KAM-APL','PLT-EMAILNP-BUAT':'PLT-EMAILNP','PLT-EMAILNP-NONAKTIF':'PLT-EMAILNP','PLT-EMAILNP-AKTIF':'PLT-EMAILNP','TTE-REG':'TTE-SERT','TTE-PERBARUI':'TTE-SERT'};
const kn=k=>{const t=ALIASK[k];return t&&!byKode[k]&&byKode[t]?t:k};
const pref=k=>k.split('-')[0];

const KCOLS=['id_tetap','kode_mnemonik','nama_pendek','kelompok','peran','tim_pengampu','sla','nama_resmi_katalog','sinonim_kata_kunci','catatan'];
let BASE=[],OV={};
function loadKamus(txt){
  const rows=parseDelim(txt,',');const hd=rows.shift().map(x=>x.trim());
  BASE=rows.map(r=>Object.fromEntries(hd.map((k,i)=>[k,(r[i]??'').trim()])));rebuild();
}
function rebuild(){
  const ids=new Set(BASE.map(r=>r.id_tetap));
  K=[...BASE.map(r=>OV[r.id_tetap]?{...r,...OV[r.id_tetap],asal:'kamus',diubahDb:true}:{...r,asal:'kamus'}),
     ...Object.entries(OV).filter(([id])=>!ids.has(id)).map(([id,v])=>({...Object.fromEntries(KCOLS.map(c=>[c,''])),...v,id_tetap:id,asal:'baru'}))];
  byKode={};byAll={};PKT={};
  K.forEach(r=>{KCOLS.forEach(c=>r[c]=String(r[c]??''));r.dihapus=!!r.dihapus;r.aktif=!r.dihapus&&!r.nama_pendek.startsWith('(');r.syn=r.sinonim_kata_kunci.split(',').map(norm).filter(s=>s&&s!=='—');
    if(r.aktif&&!byKode[r.kode_mnemonik])byKode[r.kode_mnemonik]=r;if(!r.dihapus&&!byAll[r.kode_mnemonik])byAll[r.kode_mnemonik]=r});
  K.filter(r=>r.kode_mnemonik.startsWith('PKT-')&&!r.dihapus).forEach(r=>{PKT[r.kode_mnemonik]=parsePkt(r.sinonim_kata_kunci);r.syn=[]});
}
function parsePkt(s){const m=s.match(/\(opsional([^)]*)\)/i);return {wajib:[...new Set(s.replace(/\(.*\)/,'').split('+').map(x=>kn(x.trim())).filter(Boolean))],opsional:m?[...new Set(m[1].split(',').map(x=>kn(x.trim())).filter(Boolean))]:[]}}
function score(r,q){
  if(!q)return 1;const k=norm(r.kode_mnemonik),n=norm(r.nama_pendek),o=norm(r.nama_resmi_katalog),g=norm(r.kelompok);
  let s=0;if(k===q)s+=120;if(r.syn.includes(q))s+=100;if(n===q)s+=100;
  if(k.includes(q))s+=50;if(n.includes(q))s+=45;if(r.syn.some(x=>x.includes(q)))s+=40;if(o.includes(q))s+=15;
  const t=q.split(/\s+/).filter(x=>x.length>1);
  if(t.length>1)t.forEach(w=>{if(n.includes(w)||r.syn.some(x=>x.includes(w))||k.includes(w))s+=12;else if(o.includes(w)||g.includes(w))s+=5});
  return s;
}
const resolve=(text,lim=8)=>{const q=norm(text);return K.filter(r=>r.aktif).map(r=>[score(r,q),r]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,lim).map(x=>x[1])};
const expand=p=>{const s=new Set((p.layanan||[]).map(kn));(p.paket||[]).forEach(k=>(PKT[k]?.wajib||[]).forEach(c=>s.add(c)));return [...s]};
const peranOf=codes=>{const s=new Set();codes.forEach(c=>(byKode[c]?.peran||'').split(',').forEach(x=>{x=x.trim();if(ORD[x]!=null)s.add(x)}));return [...s].sort((a,b)=>ORD[a]-ORD[b])};
function sugPola(c){const has=x=>c.some(k=>k===x||k.startsWith(x));
  if(has('INF-HOST'))return POLA[0];if(has('USL-KONSOL'))return POLA[1];if(has('APL-BANGUN'))return POLA[2];if(has('ANL-KOLAB'))return POLA[3];
  if(has('AI-'))return POLA[5];if(has('INF-COLO')||has('USL-DEVOPS')||has('USL-VPN'))return POLA[6];if(has('ANL-MIM')||has('DAT-LSEG')||has('DAT-CEIC'))return POLA[7];
  if(has('USL-PEMUTAKHIRAN')||has('TKL-'))return POLA[8];if(has('DAT-')||has('INT-'))return POLA[4];return POLA[9]}
const tims=c=>new Set(c.flatMap(k=>(byKode[k]?.tim_pengampu||'').split(';').map(x=>x.trim()).filter(Boolean)));
const sugKlas=c=>c.length>1||tims(c).size>1?'Keterpaduan':'Spesifik';

/* ====== storage ======
   Dua mode:
   - "supabase": bila config.js berisi SUPABASE_URL dan SUPABASE_ANON_KEY. Data bersama, perlu login.
   - "lokal"   : bila belum dikonfigurasi. Data hanya di browser ini (localStorage), cocok untuk mencoba.
   Setiap koleksi (projects, layanan, meta, bpmn) = satu tabel Supabase dengan kolom id (text) dan data (jsonb). */
const CFG=window.APP_CONFIG||{};
let sb=null,mode='lokal',projects=[],ubpmn=[],meta={};
const TABLES=['projects','layanan','meta','bpmn'];
const LS={get(k){try{return JSON.parse(localStorage.getItem('kl.'+k)||'{}')}catch{return {}}},set(k,v){try{localStorage.setItem('kl.'+k,JSON.stringify(v))}catch{}}};
const fromMap=m=>Object.entries(m).map(([id,v])=>({id,...v}));
function setTable(t,rows){
  if(t==='projects')projects=rows.map(r=>({id:r.id,...r.data}));
  if(t==='bpmn'){ubpmn=rows.map(r=>({id:r.id,...r.data}));indexUploads()}
  if(t==='meta')meta=Object.fromEntries(rows.map(r=>[r.id,r.data]));
  if(t==='layanan'){OV=Object.fromEntries(rows.map(r=>[r.id,r.data]));rebuild();indexUploads()}
}
async function loadTable(t){const {data,error}=await sb.from(t).select('id,data');if(error)throw error;setTable(t,data)}
async function save(col,id,data){
  data={...data};delete data.id;
  if(sb){const {error}=await sb.from(col).upsert({id,data,diubah:new Date().toISOString()});
    if(error){toast('Gagal menyimpan: '+error.message);throw error}await loadTable(col);renderAll()}
  else{const m=LS.get(col);m[id]=data;LS.set(col,m);pull()}
}
async function del(col,id){
  if(sb){const {error}=await sb.from(col).delete().eq('id',id);if(error){toast('Gagal menghapus: '+error.message);throw error}await loadTable(col);renderAll()}
  else{const m=LS.get(col);delete m[id];LS.set(col,m);pull()}
}
function pull(){projects=fromMap(LS.get('projects'));ubpmn=fromMap(LS.get('bpmn'));meta=LS.get('meta');OV=LS.get('layanan');rebuild();indexUploads();renderAll()}
async function initStore(){
  if(!(CFG.SUPABASE_URL&&CFG.SUPABASE_ANON_KEY&&window.supabase)){
    mode='lokal';$('#store').textContent='Mode lokal: data tersimpan di browser ini saja (Supabase belum dikonfigurasi).';pull();return}
  sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY);mode='supabase';
  const {data:{session}}=await sb.auth.getSession();
  if(!session){$('#store').textContent='Silakan masuk untuk membuka data.';openLogin();return}
  await startData(session);
}
let rt=null;
async function startData(session){
  $('#store').innerHTML='';$('#store').append('Masuk sebagai '+session.user.email+' · data tersimpan di Supabase ');
  const out=document.createElement('button');out.className='lnk';out.textContent='Keluar';out.onclick=async()=>{await sb.auth.signOut();location.reload()};$('#store').append(out);
  try{await Promise.all(TABLES.map(loadTable));renderAll()}catch(e){toast('Gagal memuat data: '+e.message)}
  // realtime: muat ulang tabel yang berubah (oleh perangkat/pengguna lain)
  const tmr={};rt=sb.channel('perubahan');
  TABLES.forEach(t=>rt.on('postgres_changes',{event:'*',schema:'public',table:t},()=>{clearTimeout(tmr[t]);tmr[t]=setTimeout(()=>loadTable(t).then(renderAll),300)}));
  rt.subscribe();
}
function openLogin(){
  $('#dlgc').innerHTML=`<div class="dhero"><span class="ti">${ic('network')}</span><div><h2 id="dlgt">Masuk ke Katalog Layanan</h2><p class="small" style="margin:6px 0 0">Gunakan akun yang dibuat di Supabase (Authentication → Users).</p></div></div>
  <form class="form" id="lgf" style="margin-top:14px"><label class="full">Email<input type="text" name="email" autocomplete="username" required></label>
  <label class="full">Kata sandi<input type="password" name="pw" autocomplete="current-password" required style="background:var(--card);border:1px solid var(--line);border-radius:10px;padding:9px 12px;font-size:16px;min-height:44px"></label>
  <p class="full small" id="lgm"></p><div class="full"><button class="btn pri" type="submit">${ic('circle-check')}Masuk</button></div></form>`;
  dlg.hidden=false;
  $('#lgf').onsubmit=async e=>{e.preventDefault();const f=e.target;$('#lgm').textContent='Memeriksa…';
    const {data,error}=await sb.auth.signInWithPassword({email:f.email.value.trim(),password:f.pw.value});
    if(error){$('#lgm').textContent='Gagal masuk: '+error.message;return}
    dlg.hidden=true;$('#dlgc').innerHTML='';startData(data.session)};
}
async function backupJSON(){const o={dibuat:new Date().toISOString(),projects:Object.fromEntries(projects.map(p=>{const {id,...d}=p;return [id,d]})),layanan:OV,meta,bpmn:Object.fromEntries(ubpmn.map(b=>{const {id,...d}=b;return [id,d]}))};
  exportText('cadangan_katalog_layanan_'+today()+'.json',JSON.stringify(o,null,1),'Cadangan')}

/* ====== BPMN index ====== */
let B={},builtin=[];
function indexXml(nama,xml,sumber,id){
  try{const d=new DOMParser().parseFromString(xml,'application/xml');if(d.querySelector('parsererror'))throw 0;
    const lane={};$$('*',d).filter(e=>e.localName==='lane').forEach(l=>[...l.children].filter(c=>c.localName==='flowNodeRef').forEach(r=>lane[r.textContent.trim()]=l.getAttribute('name')||l.id));
    const steps=$$('*',d).filter(e=>/(task|Task|Event|Gateway|subProcess|callActivity)$/.test(e.localName)&&e.id).map(e=>{
      const doc=[...e.children].filter(c=>c.localName==='documentation').map(c=>c.textContent).join('\n');
      const m=doc.match(/Kode:\s*([^\n]+)/i);const codes=new Set(m?m[1].split(/[;,]/).map(x=>kn(x.trim())).filter(Boolean):[]);
      Object.keys(byKode).forEach(k=>{if(k.length>4&&(e.getAttribute('name')||'').includes(k))codes.add(k)});
      return {id:e.id,name:(e.getAttribute('name')||e.id).replace(/\s+/g,' '),type:e.localName,lane:lane[e.id]||'',doc,codes:[...codes],task:/task|Task|subProcess|callActivity/.test(e.localName)}});
    const pool=$$('*',d).find(e=>e.localName==='participant')?.getAttribute('name')||'';
    B[nama]={nama,xml,sumber,id,steps,pool,codes:new Set(steps.flatMap(s=>s.codes))};
  }catch{B[nama]={nama,xml,sumber,id,steps:[],pool:'(gagal dibaca)',codes:new Set(),err:1}}
}
const BUILT={};// salinan BPMN bawaan, agar kembali muncul bila unggahan pengganti dihapus
function indexUploads(){Object.keys(B).filter(k=>B[k].sumber!=='bawaan').forEach(k=>delete B[k]);
  Object.entries(BUILT).forEach(([f,x])=>{if(!B[f])indexXml(f,x,'bawaan')});
  ubpmn.forEach(u=>indexXml(u.nama,u.xml,BUILT[u.nama]?'unggahan, menggantikan bawaan':'unggahan',u.id))}
const sharedIds=()=>{const m={};Object.values(B).forEach(b=>b.steps.filter(s=>s.task).forEach(s=>(m[s.id]=m[s.id]||[]).push(b.nama)));return Object.fromEntries(Object.entries(m).filter(x=>x[1].length>1))};
const autoAll=k=>Object.values(B).filter(b=>b.codes.has(k)||[...b.codes].some(c=>PKT[k]?.wajib.includes(c)&&b.nama.includes('paket'))).map(b=>b.nama);
const metaOf=k=>{const r=byKode[k];return (r&&meta[r.id_tetap])||{}};
const ignored=k=>(metaOf(k).bpmnAbaikan||[]).filter(f=>B[f]);
// tautan otomatis yang sudah dilepas pengguna disimpan di meta.bpmnAbaikan
const autoBpmn=k=>{const ig=ignored(k);return autoAll(k).filter(f=>!ig.includes(f))};
const manualBpmn=k=>{const r=byKode[k];return ((r&&meta[r.id_tetap]?.bpmn)||[]).filter(f=>B[f])};
// BPMN terkait layanan = otomatis (dokumentasi task "Kode: ...") + tautan manual (disimpan di meta.bpmn)
const bpmnFor=k=>{const a=autoBpmn(k),m=manualBpmn(k);return [...new Set([...a,...m])].map(f=>({...B[f],otomatis:a.includes(f),manual:m.includes(f)}))};
async function setLink(k,file,on){const r=byKode[k];if(!r)return;const m=meta[r.id_tetap]||{};
  const man=new Set(m.bpmn||[]),ab=new Set(m.bpmnAbaikan||[]);
  if(on){man.add(file);ab.delete(file)}else{man.delete(file);if(autoAll(k).includes(file))ab.add(file)}
  await save('meta',r.id_tetap,{...m,bpmn:[...man],bpmnAbaikan:[...ab],diubah:today()});toast(on?`${r.nama_pendek} ditautkan ke ${file}`:'Tautan dilepas')}
async function restoreAuto(k,file){const r=byKode[k];if(!r)return;const m=meta[r.id_tetap]||{};
  await save('meta',r.id_tetap,{...m,bpmnAbaikan:(m.bpmnAbaikan||[]).filter(f=>f!==file),diubah:today()});toast('Tautan otomatis dipulihkan')}
const linkedTo=file=>K.filter(r=>r.aktif&&bpmnFor(r.kode_mnemonik).some(b=>b.nama===file)).map(r=>({r,manual:manualBpmn(r.kode_mnemonik).includes(file),otomatis:autoBpmn(r.kode_mnemonik).includes(file)}));

/* ====== viewer ====== */
const viewers={};
async function show(el,nama,marks={},click){
  const b=B[nama];if(!b){el.innerHTML='<div class="empty">Belum ada BPMN dipilih.</div>';return null}
  if(!window.BpmnJS){el.innerHTML='<div class="empty">Penampil BPMN (bpmn-js) tidak termuat. Periksa koneksi lalu muat ulang.</div>';return null}
  let v=viewers[el.id];if(!v){el.innerHTML='';v=viewers[el.id]=new BpmnJS({container:el});if(click)v.on('element.click',e=>click(e.element))}
  try{await v.importXML(b.xml)}catch(e){el.innerHTML='<div class="empty">File tidak dapat ditampilkan: '+h(e.message)+'</div>';delete viewers[el.id];return null}
  const c=v.get('canvas'),reg=v.get('elementRegistry'),ov=v.get('overlays');c.zoom('fit-viewport');
  const fe=marks.pos&&reg.get(marks.pos[0]);if(fe&&c.zoom()<.75){const W=el.clientWidth,H=el.clientHeight,z=Math.min(.85,W/420);c.viewbox({x:fe.x+fe.width/2-W/2/z,y:fe.y+fe.height/2-H/2/z,width:W/z,height:H/z})}
  for(const [cls,ids] of Object.entries(marks))if(cls!=='badge')ids.forEach(i=>reg.get(i)&&c.addMarker(i,cls));
  Object.entries(marks.badge||{}).forEach(([i,n])=>{if(reg.get(i)){const d=document.createElement('div');d.textContent=n+' project';d.style.cssText='background:#EB6834;color:#fff;font:600 11px Lexend,sans-serif;padding:2px 6px;border-radius:9px;white-space:nowrap';ov.add(i,{position:{top:-12,right:24},html:d})}});
  return v;
}

/* ====== router ====== */
const VIEWS=['katalog','bpmn','project','peta','permohonan'];
function route(){const v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'katalog';
  VIEWS.forEach(x=>{$('#v-'+x).hidden=x!==v;$(`nav a[href="#${x}"]`).toggleAttribute('aria-current',x===v);if(x===v)$(`nav a[href="#${x}"]`).setAttribute('aria-current','page')});
  if(v==='bpmn')renderBpmn(true);if(v==='peta')requestAnimationFrame(layoutNet);if(v==='project'&&cur.p)renderPDetail();if(v==='permohonan')renderJenis();const na=$(`nav a[href="#${v}"]`);na&&na.scrollIntoView({block:'nearest',inline:'nearest'});}
addEventListener('hashchange',route);
const go=v=>{if(location.hash==='#'+v)route();else location.hash=v};

/* ====== state ====== */
const cur={k:null,grp:'',bfile:'',bmark:{},p:null,showDel:false};
function renderStats(){$('#hstats').innerHTML=[[K.filter(r=>r.aktif&&!r.kode_mnemonik.startsWith('PKT-')).length,'layanan'],...(FITUR.paket?[[Object.keys(PKT).length,'paket']]:[]),[Object.keys(B).length,'BPMN'],[projects.length,'project']].map(([n,l])=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('')}
function renderAll(){renderStats();renderKatalog();if(!$('#v-bpmn').hidden)renderBpmn(false);renderProjects();renderPeta();if(!$('#v-permohonan').hidden)renderJenis()}

/* ====== (1) katalog ====== */
function renderKatalog(){
  const vis=r=>(cur.showDel?(r.dihapus||!r.aktif):r.aktif)&&(FITUR.paket||!r.kode_mnemonik.startsWith('PKT-'));const JO=[JENIS.DIG.nama,JENIS.INT.nama];
  const grps=[...new Set([...KEL().map(x=>x.nama),...K.filter(vis).map(r=>r.kelompok)])].filter(g=>g&&K.some(r=>vis(r)&&r.kelompok===g)).sort((a,b)=>(JO.indexOf(a)+1||9)-(JO.indexOf(b)+1||9));
  $('#kgroups').innerHTML=['',...grps].map(g=>`<button class="chip" data-g="${h(g)}" aria-pressed="${cur.grp===g}">${ic(g?gIconName(g):'list-checks')}${h(g||'Semua jenis')}</button>`).join('');
  const q=norm($('#kq').value),pr=$('#kperan').value;
  let rs=K.map(r=>[score(r,q),r]).filter(([s,r])=>s>0&&(FITUR.paket||!r.kode_mnemonik.startsWith('PKT-'))&&(cur.showDel?(r.dihapus||!r.aktif):r.aktif)&&(!cur.grp||r.kelompok===cur.grp)&&(!pr||r.peran.includes(pr)));
  if(q)rs.sort((a,b)=>b[0]-a[0]);else rs.sort((a,b)=>kkSort(a[1])-kkSort(b[1]));
  $('#kcount').textContent=`${rs.length} layanan`+(q?` cocok dengan "${$('#kq').value}"`:'');
  $('#klist').innerHTML=rs.map(([,r])=>{const n=projects.filter(p=>expand(p).includes(r.kode_mnemonik)||(p.paket||[]).includes(r.kode_mnemonik)).length;
    return `<button class="item${cur.k===r.id_tetap?' on':''}" data-k="${h(r.id_tetap)}"><span class="ti${isUSL(r.kode_mnemonik)?' o':r.kode_mnemonik.startsWith('PKT-')?' n':''}">${ic(gicon(r))}</span><span class="nm">${h(r.nama_pendek)}</span><span class="code${isUSL(r.kode_mnemonik)?' usl':''}">${h(r.kode_mnemonik)}</span><span class="meta">${KKERJA[r.id_tetap]?`<b>${JENIS[KKERJA[r.id_tetap][0]].bab}.${KKERJA[r.id_tetap][1]}</b> · `:''}${roles(r.peran)} · ${h(r.tim_pengampu)}${r.sla==='Ya'?' · ada SLA':''}${n?` · ${n} project`:''}${r.dihapus?' · <b>dihapus</b>':r.aktif?'':r.nama_pendek.startsWith('(digabung')?' · <b>digabung, tidak dipakai lagi</b>':r.nama_pendek.startsWith('(di luar')?' · <b>di luar standar pelayanan</b>':' · <b>duplikat, perlu konfirmasi</b>'}${r.asal==='baru'?' · <b>baru</b>':r.diubahDb?' · diubah':''}</span></button>`}).join('')||empty('search','Tidak ada yang cocok','Coba sinonim lain, misalnya "VA", "hosting", atau "telaah KAK".');
  renderKDetail();
}
function renderKDetail(){
  const r=K.find(x=>x.id_tetap===cur.k);if(!r)return;const k=r.kode_mnemonik,m=meta[r.id_tetap]||{};
  const pk=PKT[k],inP=Object.entries(PKT).filter(([,v])=>v.wajib.includes(k)||v.opsional.includes(k)).map(([p])=>p);
  const prj=projects.filter(p=>expand(p).includes(k)||(p.paket||[]).includes(k));
  const bp=bpmnFor(k);
  $('#kdetail').innerHTML=`<div class="bar" style="justify-content:space-between;margin:0"><div class="dhero"><span class="ti${isUSL(k)?' o':''}">${ic(gicon(r))}</span><div><h2>${h(r.nama_pendek)}</h2><p style="margin:6px 0 0"><span class="code${isUSL(k)?' usl':''}">${h(k)}</span> ${roles(r.peran)}</p></div></div><span class="bar" style="margin:0">${r.dihapus?'<button class="btn pri" id="krest">'+ic('rotate-ccw')+'Pulihkan</button>':'<button class="btn pri" id="kedit">'+ic('pencil')+'Ubah</button><button class="btn warn" id="kdel">'+ic('trash-2')+'Hapus</button>'}${r.asal==='kamus'&&r.diubahDb&&!r.dihapus?'<button class="btn" id="kreset">'+ic('rotate-ccw')+'Kamus awal</button>':''}</span></div><p><span class="tag${isUSL(k)?' o':''}">${h(r.kelompok)}</span> ${r.aktif?'':`<span class="val">${r.nama_pendek.startsWith('(digabung')?'digabung ke layanan lain':r.nama_pendek.startsWith('(di luar')?'di luar standar pelayanan':'duplikat di katalog'}</span>`}</p>
  <dl class="kv"><dt>Nama resmi</dt><dd>${h(r.nama_resmi_katalog)}</dd><dt>Tim pengampu</dt><dd>${h(r.tim_pengampu)}</dd>${(()=>{const x=jenisOf(r);return x.jenis?`<dt>Jenis layanan</dt><dd>${h(JENIS[x.jenis].nama)} ${jBadge(x)}</dd>`:''})()}<dt>SLA (katalog)</dt><dd>${h(r.sla)}</dd><dt>Sinonim</dt><dd>${h(r.sinonim_kata_kunci)}</dd>${r.catatan?`<dt>Catatan kamus</dt><dd>${h(r.catatan)}</dd>`:''}<dt>ID tetap</dt><dd class="small">${h(r.id_tetap)}</dd></dl>
  ${pk?`<h3 class="sub">${ic('package')}Komponen paket</h3><ul class="clean">${pk.wajib.map(c=>`<li><a href="#katalog" data-kk="${h(c)}">${h(label(c))}</a></li>`).join('')}${pk.opsional.map(c=>`<li><a href="#katalog" data-kk="${h(c)}">${h(label(c))}</a> <span class="tag">opsional</span></li>`).join('')}</ul>`:''}
  ${FITUR.paket&&inP.length?`<p class="small">Bagian dari ${inP.map(p=>`<a href="#katalog" data-kk="${h(p)}">${h(label(p))}</a>`).join(', ')}</p>`:''}
  <h3 class="sub">${ic('file-text')}SOP, SLA rinci, dan persyaratan</h3>
  <dl class="kv"><dt>SOP</dt><dd>${m.sop?(/^https:\/\//.test(m.sop)?`<a href="${h(m.sop)}">${h(m.sop)}</a>`:h(m.sop)):'-'}</dd><dt>SLA rinci</dt><dd>${h(m.sla||'-')}</dd><dt>Persyaratan</dt><dd style="white-space:pre-line">${h(m.req||'-')}</dd><dt>Status isian</dt><dd><span class="val${m.status==='sudah ditelaah'?' ok':''}">${h(m.status||'perlu divalidasi')}</span>${m.diubah?` <span class="small">diubah ${h(m.diubah)}</span>`:''}</dd></dl>
  <h3 class="sub">${ic('workflow')}BPMN</h3>${bp.length?`<ul class="clean">${bp.map(b=>`<li><a href="#bpmn" data-bf="${h(b.nama)}">${h(b.nama)}</a> ${b.otomatis?`<span class="tag" title="Terbaca dari dokumentasi task (Kode: ${h(k)})">otomatis · ${b.steps.filter(s=>s.codes.includes(k)).length} langkah</span>`:''} ${b.manual?`<span class="tag">ditautkan manual</span>`:''} ${r.dihapus?'':`<button class="lnk2" data-unlink="${h(b.nama)}">lepas</button>`}</li>`).join('')}</ul>`:'<p class="small">Belum ada BPMN terkait.</p>'}
  ${ignored(k).length?`<p class="small" style="margin:6px 0 0">Tautan otomatis yang dilepas: ${ignored(k).map(f=>`${h(f)} <button class="lnk2" data-restore="${h(f)}">pulihkan</button>`).join(', ')}</p>`:''}
  ${r.dihapus?'':(()=>{const opt=Object.keys(B).sort().filter(f=>!bp.some(b=>b.nama===f));return opt.length?`<div class="bar" style="margin-top:8px"><select id="klinkf" aria-label="Pilih BPMN untuk ditautkan" style="flex:1 1 220px;width:auto">${opt.map(f=>`<option>${h(f)}</option>`).join('')}</select><button class="btn" id="klink">${ic('link-2')}Tautkan BPMN</button></div><p class="small">Tautan otomatis juga terbentuk bila dokumentasi task di file BPMN memuat baris <code>Kode: ${h(k)}</code>.</p>`:''})()}
  <h3 class="sub">${ic('clipboard-list')}Project terkait (${prj.length})</h3>${prj.length?`<ul class="clean">${prj.map(p=>`<li><a href="#project" data-pp="${h(p.id)}">${h(p.nama)}</a> <span class="small">${h(p.unit)}</span></li>`).join('')}</ul>`:'<p class="small">Belum ada.</p>'}`;
}
$('#kq').addEventListener('input',renderKatalog);$('#kperan').addEventListener('change',renderKatalog);
$('#kgroups').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){cur.grp=b.dataset.g;renderKatalog()}});
$('#klist').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){cur.k=b.dataset.k;renderKatalog();if(innerWidth<900)$('#kdetail').scrollIntoView({behavior:'smooth'})}});
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-kk],[data-bf],[data-pp]');if(!a)return;e.preventDefault();
  if(a.dataset.kk){const r=byKode[a.dataset.kk]||K.find(x=>x.kode_mnemonik===a.dataset.kk);if(r){cur.k=r.id_tetap;$('#kq').value='';cur.grp='';renderKatalog();go('katalog')}}
  if(a.dataset.bf){cur.bfile=a.dataset.bf;cur.bmark={};go('bpmn')}
  if(a.dataset.pp){cur.p=a.dataset.pp;renderProjects();go('project')}
});
$('#kdetail').addEventListener('click',e=>{const r=K.find(x=>x.id_tetap===cur.k);if(!r)return;const id=e.target.closest('button')?.id;
  if(id==='klink')setLink(r.kode_mnemonik,$('#klinkf').value,true);
  const ul=e.target.closest('[data-unlink]');if(ul)setLink(r.kode_mnemonik,ul.dataset.unlink,false);
  const rs=e.target.closest('[data-restore]');if(rs)restoreAuto(r.kode_mnemonik,rs.dataset.restore);
  if(id==='kedit')openLayanan(r);
  if(id==='kdel'){const n=projects.filter(p=>(p.layanan||[]).map(kn).includes(r.kode_mnemonik)||(p.paket||[]).includes(r.kode_mnemonik)).length;
    confirmBox(`Hapus layanan "${r.nama_pendek} (${r.kode_mnemonik})"?`,async()=>{
      if(r.asal==='baru')await del('layanan',r.id_tetap);else await save('layanan',r.id_tetap,{...(OV[r.id_tetap]||{}),dihapus:true,diubah:today()});
      cur.k=null;renderKatalog();toast('Layanan dihapus')},n?`Layanan ini dipakai ${n} project. Project tetap menyimpan kodenya. `+(r.asal==='baru'?'Layanan baru ini dihapus permanen.':'Layanan dari kamus awal bisa dipulihkan lewat "Tampilkan yang dihapus".'):(r.asal==='baru'?'Layanan baru ini dihapus permanen.':'Bisa dipulihkan lewat "Tampilkan yang dihapus".'),'Ya, hapus')}
  if(id==='krest')save('layanan',r.id_tetap,{...(OV[r.id_tetap]||{}),dihapus:false,diubah:today()}).then(()=>{cur.showDel=false;syncDelBtn();renderKatalog();toast('Layanan dipulihkan')});
  if(id==='kreset')confirmBox(`Kembalikan "${r.kode_mnemonik}" ke isi kamus awal?`,async()=>{await del('layanan',r.id_tetap);toast('Dikembalikan ke kamus awal')},'Semua perubahan kolom kamus untuk layanan ini dibuang. SOP, SLA rinci, dan persyaratan tetap.','Ya, kembalikan')});
const syncDelBtn=()=>{$('#kshowdel').setAttribute('aria-pressed',cur.showDel);$('#kshowdel').textContent=cur.showDel?'Kembali ke layanan aktif':'Tampilkan arsip (dihapus, digabung, di luar standar)'};
$('#kshowdel').addEventListener('click',()=>{cur.showDel=!cur.showDel;syncDelBtn();renderKatalog()});
$('#knew').addEventListener('click',()=>openLayanan(null));
$('#kkel').addEventListener('click',()=>openKelompok());
const ICOPT=['database','arrow-left-right','chart-line','chart-pie','app-window','landmark','shield-check','server','sparkles','layers','wifi','monitor','file-signature','lightbulb','package','users','building-2','target','file-text','workflow','network','share-2','map-pin','clipboard-list','book-open','link-2','git-merge','eye','clock'];
// tulis ulang satu layanan (dari kamus atau baru) dengan perubahan kolom tertentu
async function writeLayanan(r,ch){const rec=Object.fromEntries(KCOLS.filter(c=>c!=='id_tetap').map(c=>[c,r[c]]));await save('layanan',r.id_tetap,{...(OV[r.id_tetap]||{}),...rec,...ch,dihapus:!!r.dihapus,diubah:today()})}
async function saveKel(list){await save('meta',KELID,{daftar:list,diubah:today()})}
function openKelompok(msg=''){
  const L=KEL(),cnt=g=>K.filter(r=>!r.dihapus&&r.kelompok===g).length,plain=()=>L.map(({nama,ikon})=>({nama,ikon}));
  const icSel=(name,v)=>`<select name="${name}" aria-label="Ikon" style="width:auto">${ICOPT.map(i=>`<option${i===v?' selected':''}>${i}</option>`).join('')}</select>`;
  $('#dlgc').innerHTML=`<div class="bar" style="justify-content:space-between"><h2 id="dlgt">Kelola kelompok</h2><button class="btn" data-close>Tutup</button></div>
  ${msg?`<div class="note b">${ic('circle-check')}<span>${h(msg)}</span></div>`:''}
  <p class="small">Ganti nama kelompok ikut mengubah semua layanannya. Kelompok yang masih berisi layanan dihapus dengan memindahkan layanannya dulu ke kelompok lain.</p>
  <div class="scroll"><table class="stack"><thead><tr><th>Nama kelompok</th><th>Ikon</th><th class="n">Layanan</th><th>Aksi</th></tr></thead><tbody>
  ${L.map((x,i)=>`<tr><td><input type="text" name="nm${i}" value="${h(x.nama)}" aria-label="Nama kelompok"></td><td><span style="display:inline-flex;gap:6px;align-items:center">${ic(x.ikon)}${icSel('ik'+i,x.ikon)}</span></td><td class="n">${cnt(x.nama)}</td>
   <td><span class="bar" style="margin:0;flex-wrap:nowrap"><button class="btn" data-up="${i}" aria-label="Naikkan urutan" title="Naikkan urutan">↑</button><button class="btn warn" data-delk="${i}">${ic('trash-2')}Hapus</button></span></td></tr>`).join('')}
  </tbody></table></div>
  <div class="bar" style="margin-top:10px"><button class="btn pri" id="ksave">${ic('circle-check')}Simpan nama, ikon &amp; urutan</button></div>
  <h3 class="sub">${ic('plus')}Tambah kelompok</h3>
  <div class="bar"><input type="text" id="knm" placeholder="Nama kelompok baru" style="flex:1 1 240px;width:auto">${icSel('kni','layers')}<button class="btn" id="kadd">${ic('plus')}Tambah</button></div>
  <h3 class="sub">${ic('arrow-left-right')}Pindahkan layanan ke kelompok lain</h3>
  <div class="bar"><label class="search" style="flex:1 1 240px">${ic('search')}<input type="search" id="kmq" placeholder="Saring layanan atau kelompok" aria-label="Saring layanan"></label>
   <select id="kmto" aria-label="Kelompok tujuan" style="width:auto">${L.map(x=>`<option>${h(x.nama)}</option>`).join('')}</select><button class="btn pri" id="kmove">${ic('arrow-left-right')}Pindahkan terpilih</button></div>
  <div class="picker" id="kmlist">${L.map(x=>`<h4>${ic(x.ikon)}${h(x.nama)}</h4>${K.filter(r=>!r.dihapus&&r.kelompok===x.nama).map(r=>`<label data-q="${h(norm(r.nama_pendek+' '+r.kode_mnemonik+' '+r.kelompok))}"><input type="checkbox" data-mv="${h(r.id_tetap)}"> ${h(r.nama_pendek)} <span class="code${isUSL(r.kode_mnemonik)?' usl':''}">${h(r.kode_mnemonik)}</span></label>`).join('')}`).join('')}</div>`;
  dlg.hidden=false;const C=$('#dlgc');
  $('#kmq').oninput=e=>{const q=norm(e.target.value);$$('#kmlist label').forEach(l=>l.hidden=!!q&&!l.dataset.q.includes(q))};
  const edited=()=>L.map((x,i)=>({nama:C.querySelector(`[name=nm${i}]`).value.trim(),ikon:C.querySelector(`[name=ik${i}]`).value,lama:x.nama}));
  C.onclick=async e=>{const t=e.target.closest('button');if(!t)return;
    if(t.dataset.up){const i=+t.dataset.up;if(i>0){const n=plain();[n[i-1],n[i]]=[n[i],n[i-1]];await saveKel(n);openKelompok('Urutan diperbarui.')}}
    if(t.id==='ksave'){const n=edited();if(n.some(x=>!x.nama))return toast('Nama kelompok tidak boleh kosong');
      if(new Set(n.map(x=>x.nama)).size<n.length)return toast('Ada nama kelompok yang sama');
      t.disabled=true;let m=0;for(const x of n.filter(x=>x.nama!==x.lama))for(const r of K.filter(r=>r.kelompok===x.lama)){await writeLayanan(r,{kelompok:x.nama});m++}
      if(cur.grp){const g=n.find(x=>x.lama===cur.grp);cur.grp=g?g.nama:''}
      await saveKel(n.map(({nama,ikon})=>({nama,ikon})));openKelompok(m?`Tersimpan. ${m} layanan ikut diperbarui.`:'Tersimpan.')}
    if(t.id==='kadd'){const nm=$('#knm').value.trim();if(!nm)return toast('Isi nama kelompok');if(L.some(x=>x.nama===nm))return toast('Kelompok sudah ada');
      await saveKel([...plain(),{nama:nm,ikon:C.querySelector('[name=kni]').value}]);openKelompok(`Kelompok "${nm}" ditambahkan.`)}
    if(t.dataset.delk){const x=L[+t.dataset.delk],n=cnt(x.nama);
      if(n){toast(`Pindahkan dulu ${n} layanan di kelompok ini ke kelompok lain`);$('#kmq').value=x.nama;$('#kmq').dispatchEvent(new Event('input'));$('#kmq').scrollIntoView({behavior:'smooth'});return}
      await saveKel(plain().filter(y=>y.nama!==x.nama));openKelompok(`Kelompok "${x.nama}" dihapus.`)}
    if(t.id==='kmove'){const to=$('#kmto').value,ids=$$('[data-mv]:checked',C).map(c=>c.dataset.mv);if(!ids.length)return toast('Centang layanan yang akan dipindahkan');
      t.disabled=true;for(const id of ids){const r=K.find(x=>x.id_tetap===id);if(r&&r.kelompok!==to)await writeLayanan(r,{kelompok:to})}
      if(!meta[KELID])await saveKel(plain());openKelompok(`${ids.length} layanan dipindahkan ke "${to}".`)}};
}

async function saveTitik(list){await save('meta',TITID,{daftar:list,diubah:today()})}
function openTitik(msg='',back=null){
  const L=TITIKS(),cnt=t=>projects.filter(p=>p.titik===t).length;
  $('#dlgc').innerHTML=`<div class="bar" style="justify-content:space-between"><h2 id="dlgt">Kelola titik masuk</h2><button class="btn" ${back?'id="tback"':'data-close'}>${back?'Kembali ke formulir':'Tutup'}</button></div>
  ${msg?`<div class="note b">${ic('circle-check')}<span>${h(msg)}</span></div>`:''}
  <p class="small">Kategori titik masuk ke Pusdatinrenbang dipakai di formulir project dan Peta Keterpaduan. Ganti nama ikut mengubah semua project yang memakainya.</p>
  <div class="scroll"><table class="stack"><thead><tr><th>Kategori</th><th class="n">Project</th><th>Aksi</th></tr></thead><tbody>
  ${L.map((x,i)=>`<tr><td data-l="Kategori"><input type="text" name="tn${i}" value="${h(x)}" aria-label="Nama kategori"></td><td class="n" data-l="Project">${cnt(x)}</td>
   <td data-l="Aksi"><span class="bar" style="margin:0;flex-wrap:nowrap"><button class="btn" data-tup="${i}" aria-label="Naikkan urutan" title="Naikkan urutan">↑</button><button class="btn warn" data-tdel="${i}">${ic('trash-2')}Hapus</button></span></td></tr>`).join('')||'<tr><td class="small">Belum ada kategori.</td></tr>'}
  </tbody></table></div>
  <div class="bar" style="margin-top:10px"><button class="btn pri" id="tsave">${ic('circle-check')}Simpan nama &amp; urutan</button></div>
  <h3 class="sub">${ic('plus')}Tambah kategori</h3>
  <div class="bar"><input type="text" id="tnm" placeholder="mis. Permintaan data, Konsultasi, Pengadaan" style="flex:1 1 240px;width:auto"><button class="btn" id="tadd">${ic('plus')}Tambah</button></div>`;
  dlg.hidden=false;const C=$('#dlgc');
  C.onclick=async e=>{const t=e.target.closest('button');if(!t)return;
    if(t.id==='tback'){back();return}
    if(t.dataset.tup){const i=+t.dataset.tup;if(i>0){const n=[...L];[n[i-1],n[i]]=[n[i],n[i-1]];await saveTitik(n);openTitik('Urutan diperbarui.',back)}}
    if(t.id==='tsave'){const n=L.map((x,i)=>({lama:x,nama:C.querySelector(`[name=tn${i}]`).value.trim()}));
      if(n.some(x=>!x.nama))return toast('Nama kategori tidak boleh kosong');if(new Set(n.map(x=>x.nama)).size<n.length)return toast('Ada nama kategori yang sama');
      t.disabled=true;let m=0;for(const x of n.filter(x=>x.nama!==x.lama))for(const p of projects.filter(p=>p.titik===x.lama)){const r={...p,titik:x.nama,diubah:today()};delete r.id;await save('projects',p.id,r);m++}
      await saveTitik(n.map(x=>x.nama));openTitik(m?`Tersimpan. ${m} project ikut diperbarui.`:'Tersimpan.',back)}
    if(t.id==='tadd'){const nm=$('#tnm').value.trim();if(!nm)return toast('Isi nama kategori');if(L.includes(nm))return toast('Kategori sudah ada');
      await saveTitik([...L,nm]);openTitik(`Kategori "${nm}" ditambahkan.`,back)}
    if(t.dataset.tdel){const x=L[+t.dataset.tdel],n=cnt(x);
      const go=async()=>{for(const p of projects.filter(p=>p.titik===x)){const r={...p,titik:'',diubah:today()};delete r.id;await save('projects',p.id,r)}await saveTitik(L.filter(y=>y!==x));openTitik(`Kategori "${x}" dihapus.`,back)};
      if(n)confirmBox(`Hapus kategori "${x}"?`,go,`${n} project yang memakai kategori ini akan menjadi "belum diisi". Sebaiknya ganti nama saja bila maksudnya sama.`);else go()}};
}
$('#kexp').addEventListener('click',()=>exportText('Kamus_Kode_Layanan_Mnemonik_'+today()+'.csv',[KCOLS,...K.filter(r=>!r.dihapus).map(r=>KCOLS.map(c=>r[c]))].map(r=>r.map(csvCell).join(',')).join('\n'),'Kamus'));
function nextId(kode){if(kode.startsWith('PKT-'))return kode;const x=kode.startsWith('USL-')?'X':'K';
  const n=Math.max(0,...K.map(r=>r.id_tetap).filter(i=>new RegExp('^'+x+'\\d+$').test(i)).map(i=>+i.slice(1)));return x+String(n+1).padStart(2,'0')}
function openLayanan(r){
  const isNew=!r;r=r||{kelompok:'',peran:'',sla:'Tidak'};const m=meta[r.id_tetap]||{};const isP=k=>String(k||'').startsWith('PKT-');
  const grps=[...new Set(K.map(x=>x.kelompok).filter(Boolean))];const peran=new Set(String(r.peran).split(',').map(x=>x.trim()));
  $('#dlgc').innerHTML=`<div class="bar" style="justify-content:space-between"><h2 id="dlgt">${isNew?'Tambah layanan':'Ubah layanan'}</h2><button class="btn" data-close>Tutup</button></div>
  <form class="form" id="lform">
   <label>Kode mnemonik<input type="text" name="kode_mnemonik" required value="${h(r.kode_mnemonik)}" placeholder="mis. KAM-APL, USL-DNS, PKT-HOSTING" style="text-transform:uppercase"></label>
   <label>ID tetap<input type="text" name="id_tetap" value="${h(r.id_tetap)}" ${isNew?'placeholder="otomatis dari kode"':'readonly title="ID tetap tidak bisa diubah"'}></label>
   <label class="full">Nama pendek<input type="text" name="nama_pendek" required value="${h(r.nama_pendek)}"></label>
   <label class="full">Nama resmi di katalog<input type="text" name="nama_resmi_katalog" value="${h(r.nama_resmi_katalog)}"></label>
   <label>Kelompok<select name="kelompok">${(()=>{const L=KEL().map(x=>x.nama);if(r.kelompok&&!L.includes(r.kelompok))L.push(r.kelompok);return '<option value="">—</option>'+L.map(g=>`<option${g===r.kelompok?' selected':''}>${h(g)}</option>`).join('')})()}</select><span class="small">Belum ada? Tambah lewat <b>Kelola kelompok</b>.</span></label>
   <label>Tim pengampu<input type="text" name="tim_pengampu" value="${h(r.tim_pengampu)}" placeholder="pisahkan dengan ; bila lebih dari satu"></label>
   <fieldset class="full" style="border:0;padding:0;margin:0"><legend class="small">Peran</legend><div class="bar" style="margin:4px 0 0">${['CTO','CDO','COO'].map(x=>`<label style="flex-direction:row;align-items:center;gap:6px;color:var(--ink)"><input type="checkbox" name="peran" value="${x}"${peran.has(x)?' checked':''}> ${x}</label>`).join('')}</div></fieldset>
   <label>SLA (katalog)<select name="sla">${['Ya','Tidak','–','Gabungan'].map(x=>`<option${r.sla===x?' selected':''}>${x}</option>`).join('')}</select></label>
   <label>Status isian<select name="status">${['perlu divalidasi','sudah ditelaah'].map(x=>`<option${(m.status||'perlu divalidasi')===x?' selected':''}>${x}</option>`).join('')}</select></label>
   <label class="full"><span id="synl">${isP(r.kode_mnemonik)?'Komposisi paket (format: KODE + KODE (opsional KODE, KODE))':'Sinonim/kata kunci (pisahkan dengan koma)'}</span><input type="text" name="sinonim_kata_kunci" value="${h(r.sinonim_kata_kunci)}"></label>
   <label class="full">Catatan kamus<textarea name="catatan">${h(r.catatan)}</textarea></label>
   <label class="full">SOP (nomor/tautan)<input type="text" name="sop" value="${h(m.sop)}"></label>
   <label>SLA rinci<input type="text" name="slar" value="${h(m.sla)}" placeholder="mis. 5 hari kerja"></label>
   <label>Persyaratan<textarea name="req">${h(m.req)}</textarea></label>
   <p class="full small" id="lmsg"></p>
   <div class="full bar"><button class="btn pri" type="submit">Simpan</button><button class="btn" type="button" data-close>Batal</button></div>
  </form>`;
  dlg.hidden=false;const F=$('#lform');
  F.kode_mnemonik.oninput=()=>{const k=F.kode_mnemonik.value.toUpperCase().trim();$('#synl').textContent=isP(k)?'Komposisi paket (format: KODE + KODE (opsional KODE, KODE))':'Sinonim/kata kunci (pisahkan dengan koma)';
    if(isNew&&!F.id_tetap.dataset.t)F.id_tetap.value=k?nextId(k):''};
  F.id_tetap.oninput=()=>F.id_tetap.dataset.t=1;
  F.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(F));const kode=d.kode_mnemonik.toUpperCase().trim(),id=(d.id_tetap||'').trim()||nextId(kode);
    const msg=t=>{$('#lmsg').innerHTML='<span class="val">'+h(t)+'</span>'};
    if(!/^[A-Z]{2,4}(-[A-Z0-9]+)+$/.test(kode))return msg('Format kode: AWALAN-NAMA, huruf besar/angka, mis. KAM-VA.');
    if(!/^[A-Za-z0-9_.-]+$/.test(id))return msg('ID tetap hanya huruf, angka, titik, garis bawah, atau strip.');
    if(isNew&&K.some(x=>x.id_tetap===id))return msg('ID tetap '+id+' sudah dipakai.');
    if(K.some(x=>!x.dihapus&&x.id_tetap!==id&&x.kode_mnemonik===kode&&x.aktif))return msg('Kode '+kode+' sudah dipakai layanan lain.');
    if(isP(kode)){const bad=[...parsePkt(d.sinonim_kata_kunci).wajib,...parsePkt(d.sinonim_kata_kunci).opsional].filter(c=>!byKode[c]);if(bad.length)return msg('Kode komposisi tidak dikenal: '+bad.join(', '))}
    const rec={...Object.fromEntries(KCOLS.map(c=>[c,(d[c]??'').trim()])),id_tetap:id,kode_mnemonik:kode,peran:$$('[name=peran]:checked',F).map(x=>x.value).join(', '),dihapus:false,diubah:today()};delete rec.id_tetap;
    try{
      const base=BASE.find(x=>x.id_tetap===id);
      if(base&&KCOLS.every(c=>c==='id_tetap'||String(base[c])===String(rec[c])))await del('layanan',id);else await save('layanan',id,rec);
      await save('meta',id,{...(meta[id]||{}),sop:d.sop.trim(),sla:d.slar.trim(),req:d.req.trim(),status:d.status,diubah:today()});
      const old=r.kode_mnemonik;let n=0;
      if(!isNew&&old&&old!==kode){
        for(const p of projects.filter(p=>(p.layanan||[]).includes(old)||(p.paket||[]).includes(old))){await save('projects',p.id,{...p,layanan:(p.layanan||[]).map(c=>c===old?kode:c),paket:(p.paket||[]).map(c=>c===old?kode:c)});n++}
        for(const x of K.filter(x=>x.kode_mnemonik.startsWith('PKT-')&&new RegExp('\\b'+old+'\\b').test(x.sinonim_kata_kunci))){const nr=Object.fromEntries(KCOLS.filter(c=>c!=='id_tetap').map(c=>[c,x[c]]));nr.sinonim_kata_kunci=x.sinonim_kata_kunci.replace(new RegExp('\\b'+old+'\\b','g'),kode);await save('layanan',x.id_tetap,{...nr,diubah:today()})}}
      cur.k=id;closeDlg();renderKatalog();toast(n?`Tersimpan. Kode di ${n} project ikut diperbarui; dokumentasi BPMN perlu diperbarui manual.`:'Layanan tersimpan');
    }catch{}};
}
function exportText(fn,txt,what){
  const blob=new Blob([txt],{type:fn.endsWith('.json')?'application/json':fn.endsWith('.bpmn')?'application/xml':'text/csv;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast(what+' diunduh')}

/* ====== (2) BPMN ====== */
let bRendered='';
async function renderBpmn(force){
  const files=Object.keys(B).sort();if(!cur.bfile||!B[cur.bfile])cur.bfile=B['layanan_hosting.bpmn']?'layanan_hosting.bpmn':files[0]||'';
  $('#bfile').innerHTML=files.map(f=>`<option value="${h(f)}"${f===cur.bfile?' selected':''}>${h(f)} · ${h(B[f].sumber)}</option>`).join('');
  $('#bdel').hidden=!String(B[cur.bfile]?.sumber).startsWith('unggahan');
  const sh=sharedIds();
  $('#bshared').innerHTML=Object.keys(sh).length?`<table class="stack"><thead><tr><th>Langkah</th><th>Muncul di</th></tr></thead><tbody>${Object.entries(sh).map(([id,fs])=>{const s=B[fs[0]].steps.find(x=>x.id===id);return `<tr><td><b>${h(s.name)}</b><br><span class="small">${h(id)}</span></td><td>${fs.map(f=>`<a href="#bpmn" data-bf="${h(f)}">${h(f)}</a>`).join('<br>')}</td></tr>`}).join('')}</tbody></table>`:'<p class="small">Belum ada.</p>';
  renderBLinks();
  renderBSearch();
  const key=cur.bfile+JSON.stringify(cur.bmark)+projects.map(p=>p.bpmn+p.langkah).join();
  if(!force&&key===bRendered)return;if($('#v-bpmn').hidden)return;bRendered=key;
  const badge={};projects.filter(p=>p.bpmn===cur.bfile&&p.langkah).forEach(p=>badge[p.langkah]=(badge[p.langkah]||0)+1);
  const shared=(B[cur.bfile]?.steps||[]).filter(s=>sh[s.id]).map(s=>s.id);
  await show($('#bcanvas'),cur.bfile,{shared,...cur.bmark,badge},el=>stepInfo(cur.bfile,el.id));
}
function renderBLinks(){const f=cur.bfile;if(!B[f]){$('#blinks').innerHTML='';return}
  const L=linkedTo(f);
  $('#blinks').innerHTML=`<div class="sel">${L.length?L.map(({r,manual,otomatis})=>`<span class="chip">${ic(gicon(r))}<a href="#katalog" data-kk="${h(r.kode_mnemonik)}">${h(r.nama_pendek)}</a> <span class="code${isUSL(r.kode_mnemonik)?' usl':''}">${h(r.kode_mnemonik)}</span>${otomatis?' <span class="small">otomatis</span>':''}<button type="button" data-unl="${h(r.kode_mnemonik)}" aria-label="Lepas tautan ${h(r.kode_mnemonik)}">×</button></span>`).join(''):'<span class="small">Belum ada layanan yang tertaut ke file ini.</span>'}</div>
  ${(()=>{const ig=K.filter(r=>r.aktif&&ignored(r.kode_mnemonik).includes(f));return ig.length?`<p class="small" style="margin:8px 0 0">Tautan otomatis yang dilepas: ${ig.map(r=>`${h(label(r.kode_mnemonik))} <button class="lnk2" data-rst="${h(r.kode_mnemonik)}">pulihkan</button>`).join(', ')}</p>`:''})()}
  <label class="search" style="margin-top:10px;display:block">${ic('link-2')}<input type="search" id="blq" placeholder="Tautkan layanan: ketik nama, kode, atau sinonim" aria-label="Cari layanan untuk ditautkan"></label><div class="bar" id="blsug" style="margin-top:8px"></div>`}
function stepInfo(f,id){const s=B[f]?.steps.find(x=>x.id===id);if(!s)return;const other=Object.values(B).filter(b=>b.nama!==f&&b.steps.some(x=>x.id===id)).map(b=>b.nama);
  const prj=projects.filter(p=>p.bpmn===f&&p.langkah===id);
  $('#bstep').innerHTML=`<div class="note b"><b>${h(s.name)}</b> <span class="small">${h(s.id)} · lane: ${h(s.lane||'-')}</span>${s.doc?`<div style="white-space:pre-line;font-size:14px;margin-top:6px">${h(s.doc)}</div>`:'<div class="small">Belum ada dokumentasi (konvensi: kode, tim, SLA, dokumen masukan/keluaran).</div>'}${s.codes.length?`<div style="margin-top:6px">${s.codes.map(c=>byKode[c]?`<a href="#katalog" data-kk="${h(c)}">${h(label(c))}</a>`:h(c)).join(' · ')}</div>`:''}${other.length?`<div class="small" style="margin-top:6px">Juga ada di: ${other.map(o=>`<a href="#bpmn" data-bf="${h(o)}">${h(o)}</a>`).join(', ')}</div>`:''}${prj.length?`<div style="margin-top:6px">Project di langkah ini: ${prj.map(p=>`<a href="#project" data-pp="${h(p.id)}">${h(p.nama)}</a>`).join(', ')}</div>`:''}</div>`}
function renderBSearch(){const q=norm($('#bq').value);if(!q){$('#bres').innerHTML='Ketik untuk mencari di semua BPMN.';return}
  const hits=Object.values(B).flatMap(b=>b.steps.filter(s=>norm(s.name+' '+s.lane+' '+s.doc+' '+s.id).includes(q)).map(s=>[b.nama,s]));
  $('#bres').innerHTML=hits.length?`<ul class="clean">${hits.map(([f,s])=>`<li><a href="#bpmn" data-hit="${h(f)}|${h(s.id)}">${h(s.name)}</a><br><span class="small">${h(f)} · ${h(s.lane||'-')}</span></li>`).join('')}</ul>`:'Tidak ditemukan.'}
$('#bq').addEventListener('input',renderBSearch);
$('#blinks').addEventListener('input',e=>{if(e.target.id!=='blq')return;const q=e.target.value,L=linkedTo(cur.bfile).map(x=>x.r.kode_mnemonik);
  $('#blsug').innerHTML=q.trim()?resolve(q,6).filter(r=>!L.includes(r.kode_mnemonik)).map(r=>`<button type="button" class="chip" data-lnk="${h(r.kode_mnemonik)}">${ic('plus')}${h(label(r.kode_mnemonik))}</button>`).join('')||'<span class="small">Tidak ditemukan.</span>':''});
$('#blinks').addEventListener('click',e=>{const a=e.target.closest('[data-lnk]'),u=e.target.closest('[data-unl]'),rs=e.target.closest('[data-rst]');if(rs)restoreAuto(rs.dataset.rst,cur.bfile);
  if(a)setLink(a.dataset.lnk,cur.bfile,true);if(u)setLink(u.dataset.unl,cur.bfile,false)});
$('#bres').addEventListener('click',e=>{const a=e.target.closest('[data-hit]');if(!a)return;e.preventDefault();const [f,id]=a.dataset.hit.split('|');cur.bfile=f;
  const q=norm($('#bq').value);cur.bmark={hit:B[f].steps.filter(s=>norm(s.name+' '+s.lane+' '+s.doc+' '+s.id).includes(q)).map(s=>s.id)};renderBpmn(true);stepInfo(f,id)});
$('#bfile').addEventListener('change',e=>{cur.bfile=e.target.value;cur.bmark={};$('#bstep').innerHTML='';renderBpmn(true)});
$('#bup').addEventListener('change',async e=>{
  for(const f of e.target.files){const xml=await f.text();
    if(!/definitions/.test(xml)){toast(f.name+' bukan file BPMN');continue}
    if(xml.length>240000){toast(f.name+' terlalu besar untuk disimpan (maks ±240 KB)');continue}
    const id=f.name.replace(/[^A-Za-z0-9_.-]/g,'_').slice(0,150);
    try{await save('bpmn',id,{nama:f.name,xml,diunggah:today()});cur.bfile=f.name;
      toast(BUILT[f.name]?'Terunggah, menggantikan BPMN bawaan '+f.name+'. Hapus unggahan ini untuk kembali ke versi bawaan.':/^layanan_.+\.bpmn$/.test(f.name)?'Terunggah: '+f.name:'Terunggah. Catatan: nama belum mengikuti konvensi layanan_<nama>.bpmn')}catch{}}
  e.target.value='';setTimeout(()=>renderBpmn(true),300)});
$('#bdel').addEventListener('click',()=>{const b=B[cur.bfile];if(!b||!String(b.sumber).startsWith('unggahan'))return;
  confirmBox(`Hapus ${b.nama} dari pustaka?`,async()=>{await del('bpmn',b.id);cur.bfile='';renderBpmn(true)})});

/* ====== editor BPMN (bpmn-js Modeler, dimuat saat diperlukan) ====== */
const BLANK=n=>{const p='Process_'+Math.random().toString(36).slice(2,9);return `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" id="Defs_${p}" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="${p}" name="${h(n)}" isExecutable="false"><bpmn:startEvent id="StartEvent_1" name="Mulai"/></bpmn:process>
  <bpmndi:BPMNDiagram id="Diagram_1"><bpmndi:BPMNPlane id="Plane_1" bpmnElement="${p}"><bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1"><dc:Bounds x="180" y="160" width="36" height="36"/></bpmndi:BPMNShape></bpmndi:BPMNPlane></bpmndi:BPMNDiagram>
</bpmn:definitions>`};
const DOCTPL='Kode: \nTim: \nSLA: \nMasukan: \nKeluaran: ';
const bed={m:null,file:'',dirty:false,el:null};
let modelerP=null;
function loadModeler(){if(modelerP)return modelerP;
  modelerP=new Promise((ok,no)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='vendor/bpmn-font.css';document.head.append(l);
    const keep=window.BpmnJS,s=document.createElement('script');s.src='vendor/bpmn-modeler.production.min.js';
    s.onload=()=>{window.BpmnModeler=window.BpmnJS;window.BpmnJS=keep;ok(window.BpmnModeler)};
    s.onerror=()=>{modelerP=null;no(new Error('Editor BPMN tidak termuat'))};document.body.append(s)});
  return modelerP}
const bedState=()=>{$('#bedst').textContent=bed.dirty?'● belum disimpan':'tersimpan';$('#bedst').style.color=bed.dirty?'#EB6834':''};
async function openEditor(file,xml){
  const E=$('#bed');E.hidden=false;document.body.style.overflow='hidden';
  bed.file=file;bed.dirty=false;$('#bedname').value=file;$('#bedname').disabled=!!B[file];bedState();bedSide(null);
  let M;try{M=await loadModeler()}catch(e){$('#bedcv').innerHTML='<div class="empty">'+h(e.message)+'. Periksa koneksi lalu muat ulang.</div>';return}
  if(!bed.m){$('#bedcv').innerHTML='';bed.m=new M({container:'#bedcv'});
    bed.m.on('commandStack.changed',()=>{bed.dirty=true;bedState()});
    bed.m.on('selection.changed',e=>bedSide(e.newSelection.length===1?e.newSelection[0]:null));
    bed.m.on('element.changed',e=>{if(bed.el&&e.element===bed.el)bedSide(bed.el,true)})}
  try{await bed.m.importXML(xml);bed.m.get('canvas').zoom('fit-viewport');bed.dirty=false;bedState()}
  catch(e){toast('File tidak dapat dibuka di editor: '+e.message)}
}
function bedSide(el,soft){bed.el=el;const S=$('#bedside');
  if(!el||el.type==='label'||/Process|Collaboration/.test(el.type)){S.innerHTML=`<h3>Properti</h3><p class="small">Klik satu elemen (task, lane, gateway) untuk mengubah nama dan dokumentasinya.</p>
    <p class="small">Konvensi dokumentasi task: <b>Kode, Tim, SLA, Masukan, Keluaran</b>. Baris <code>Kode: …</code> dipakai untuk menautkan layanan secara otomatis.</p>
    <p class="small">Pintasan: Ctrl+Z batal, Ctrl+Y ulang, Delete hapus, tarik palet di kiri untuk menambah elemen.</p>`;return}
  const bo=el.businessObject,doc=(bo.documentation||[]).map(d=>d.text).join('\n');
  if(soft&&S.contains(document.activeElement))return;
  S.innerHTML=`<h3>Properti</h3><p class="small">${h(el.type.replace('bpmn:',''))} · ${h(bo.id)}</p>
    <label class="small">Nama<input id="bedn" value="${h(bo.name||'')}"></label>
    <label class="small">Dokumentasi<textarea id="bedd" rows="9">${h(doc)}</textarea></label>
    ${doc?'':'<button class="btn" id="beddt" type="button"><i data-i="file-text"></i>Isi format dokumentasi</button>'}
    <p class="small" style="margin-top:10px">Supaya langkah yang sama terbaca lintas BPMN, pakai ID dan nama yang sama (mis. T_EvalArsitektur).</p>`;hydrate(S)}
function bedApply(){const el=bed.el;if(!el||!bed.m)return;const md=bed.m.get('modeling'),bo=el.businessObject;
  const n=$('#bedn')?.value??'',d=$('#bedd')?.value??'';
  if(n!==(bo.name||''))md.updateLabel(el,n);
  const old=(bo.documentation||[]).map(x=>x.text).join('\n');
  if(d!==old)md.updateProperties(el,{documentation:d.trim()?[bed.m.get('moddle').create('bpmn:Documentation',{text:d})]:[]})}
$('#bedside').addEventListener('change',e=>{if(e.target.id==='bedn'||e.target.id==='bedd')bedApply()});
$('#bedside').addEventListener('click',e=>{if(e.target.closest('#beddt')){$('#bedd').value=DOCTPL;bedApply();$('#bedd').focus()}});
async function bedXml(){$('#bedside').contains(document.activeElement)&&bedApply();return (await bed.m.saveXML({format:true})).xml}
function closeEditor(){const done=()=>{$('#bed').hidden=true;document.body.style.overflow='';bed.dirty=false};
  if(bed.dirty)confirmBox('Tutup editor tanpa menyimpan?',async()=>done(),'Perubahan pada '+bed.file+' akan hilang.','Ya, tutup');else done()}
$('#bedx').addEventListener('click',closeEditor);
$('#beddl').addEventListener('click',async()=>{if(!bed.m)return;exportText(bed.file||'diagram.bpmn',await bedXml(),'BPMN')});
$('#bedsave').addEventListener('click',async()=>{if(!bed.m)return;
  let f=bed.file;if(!B[f]){f=$('#bedname').value.trim();if(!f.endsWith('.bpmn'))f+='.bpmn';
    if(!/^[A-Za-z0-9_.-]+\.bpmn$/.test(f)){toast('Nama file hanya huruf, angka, _ . - dan berakhiran .bpmn');return}
    if(B[f]){toast('Nama '+f+' sudah dipakai. Pilih nama lain.');return}}
  const xml=await bedXml();if(xml.length>240000){toast('Diagram terlalu besar untuk disimpan (maks ±240 KB)');return}
  const id=B[f]?.id&&String(B[f].sumber).startsWith('unggahan')?B[f].id:f.replace(/[^A-Za-z0-9_.-]/g,'_').slice(0,150);
  try{await save('bpmn',id,{nama:f,xml,diunggah:today(),diedit:'editor'});bed.file=f;$('#bedname').value=f;$('#bedname').disabled=true;bed.dirty=false;bedState();cur.bfile=f;
    toast(BUILT[f]?'Tersimpan sebagai unggahan yang menggantikan versi bawaan. Hapus unggahan untuk kembali ke bawaan.':/^layanan_.+\.bpmn$/.test(f)?'Tersimpan: '+f:'Tersimpan. Catatan: nama belum mengikuti konvensi layanan_<nama>.bpmn');
    setTimeout(()=>renderBpmn(true),300)}catch{}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#bed').hidden&&dlg.hidden&&!e.target.closest('#bedside'))closeEditor()});
addEventListener('beforeunload',e=>{if(bed.dirty){e.preventDefault();e.returnValue=''}});
$('#bedit').addEventListener('click',()=>{const b=B[cur.bfile];if(!b){toast('Pilih BPMN dulu');return}openEditor(b.nama,b.xml)});
$('#bnew').addEventListener('click',()=>openEditor('layanan_baru.bpmn',BLANK('Proses baru')));
$('#bdl').addEventListener('click',()=>{const b=B[cur.bfile];if(b)exportText(b.nama,b.xml,'BPMN')});

/* ====== (3) project ====== */
const TAHAP=[['Progress','loader-circle','b'],['Waiting For Confirmation','hourglass','o'],['Pending','circle-pause','g'],['Done','circle-check','ok'],['Cancel','circle-x','g']];
const TALIAS={'menunggu':'Waiting For Confirmation','berjalan':'Progress','belum mulai':'Pending','ditunda':'Pending','selesai':'Done','dibatalkan':'Cancel'};// nama tahap lama
const TUTUP=['Done','Cancel'];
const tNorm=v=>{const n=norm(v).trim();return TAHAP.find(x=>norm(x[0])===n)?.[0]||TALIAS[n]||''};
const tahapOf=p=>tNorm(p.tahap)||(p.menunggu?'Waiting For Confirmation':'Progress');
const tInfo=p=>TAHAP.find(t=>t[0]===tahapOf(p));
const isWait=p=>tahapOf(p)==='Waiting For Confirmation';
const tBadge=p=>{const t=tInfo(p);return `<span class="tahap ${t[2]}">${ic(t[1])}${h(t[0])}</span>`};
const tTile=(p,cls='ti')=>{const t=tInfo(p);return `<span class="${cls} t-${t[2]}" title="Tahap: ${h(t[0])}">${ic(t[1])}</span>`};
const tLog=(p,t)=>[p.kronologi,`${today()} – Tahap diubah: ${tahapOf(p)} → ${t}`].filter(x=>x&&x.trim()).join('\n');
const stBadge=p=>`<span class="val${p.status==='sudah ditelaah'?' ok':''}">${h(p.status||'perlu divalidasi')}</span>`;
function renderProjects(){
  const q=norm($('#pq').value),f=$('#pf').value,ft=$('#pt').value,fl=$('#pl').value;
  const ps=projects.filter(p=>(!f||p.klasifikasi===f)&&(!fl||expand(p).includes(fl))&&(!ft||(ft==='_aktif'?!TUTUP.includes(tahapOf(p)):tahapOf(p)===ft))&&(!q||norm([p.nama,p.unit,p.pola,...expand(p).map(label),...(p.paket||[])].join(' ')).includes(q))).sort((a,b)=>String(b.diubah||'').localeCompare(a.diubah||''));
  const nc=projects.filter(p=>p.contoh).length;
  const cnt={};projects.forEach(p=>cnt[tahapOf(p)]=(cnt[tahapOf(p)]||0)+1);
  const lc={};projects.forEach(p=>new Set(expand(p)).forEach(k=>lc[k]=(lc[k]||0)+1));
  const lr=Object.entries(lc).sort((a,b)=>b[1]-a[1]||String(byKode[a[0]]?.nama_pendek||a[0]).localeCompare(byKode[b[0]]?.nama_pendek||b[0]));
  $('#pl').innerHTML=`<option value="">Semua layanan (${lr.length} dipakai)</option>`+lr.map(([k,n])=>`<option value="${h(k)}"${fl===k?' selected':''}>${h(byKode[k]?.nama_pendek||k)} · ${h(k)} (${n})</option>`).join('');
  if(fl&&!lc[fl])$('#pl').insertAdjacentHTML('beforeend',`<option value="${h(fl)}" selected>${h(label(fl))} (0)</option>`);
  $('#pt').innerHTML=`<option value="">Semua tahap (${projects.length})</option><option value="_aktif"${ft==='_aktif'?' selected':''}>Masih aktif (${projects.filter(p=>!TUTUP.includes(tahapOf(p))).length})</option>`+TAHAP.map(([t])=>`<option value="${h(t)}"${ft===t?' selected':''}>${h(t)} (${cnt[t]||0})</option>`).join('');
  const npv=ps.filter(p=>p.status!=='sudah ditelaah').length;$('#pcount').innerHTML=`${ps.length} dari ${projects.length} project`+(npv?` · <span class="pvkey"></span>${npv} perlu divalidasi`:'')+(nc?` · ${nc} data contoh <button class="btn warn" id="pdelc" style="min-height:32px;padding:4px 10px;margin-left:6px">${ic('trash-2')}Hapus semua contoh</button>`:'');
  $('#plist').innerHTML=ps.map(p=>{const c=expand(p);return `<button class="item${cur.p===p.id?' on':''}${p.status==='sudah ditelaah'?'':' pv'}" data-p="${h(p.id)}">${tTile(p)}<span class="nm">${h(p.nama)}${p.status==='sudah ditelaah'?'':' <span class="val">perlu divalidasi</span>'}${p.contoh?' <span class="tag o">contoh</span>':''}</span><span class="small">${h(p.klasifikasi||'-')}</span><span class="meta">${tBadge(p)} ${roles(peranOf(c).join(','))} · ${h(p.unit||'-')} · ${c.length} layanan${isWait(p)&&p.menunggu?' · menunggu '+h(p.menunggu):''}</span></button>`}).join('')||`<div class="card">${empty('clipboard-list','Belum ada project','Tambah satu per satu, atau impor dari Google Sheets: salin tabel pemetaan project (dengan baris judul) lalu tempel di Impor.')}</div>`;
  if(cur.p&&!projects.find(p=>p.id===cur.p)){cur.p=null;$('#pdetail').innerHTML='<p class="small">Pilih project untuk melihat keterangan dan posisinya di BPMN.</p>'}
  if(cur.p&&!$('#v-project').hidden)renderPDetail();
}
let pdKey='';
function renderPDetail(){
  const p=projects.find(x=>x.id===cur.p);if(!p)return;const c=expand(p),kat=c.filter(k=>!isUSL(k)),usl=c.filter(isUSL);
  const key=JSON.stringify(p);if(key===pdKey&&$('#pdetail').dataset.id===p.id)return;pdKey=key;$('#pdetail').dataset.id=p.id;
  const krono=(p.kronologi||'').split('\n').filter(x=>x.trim()).map(l=>l.split(/\s+[–|-]\s+|\s*\|\s*/));
  const keb=(p.kebutuhan||'').split('\n').map(x=>x.replace(/^\s*\d+[.)]\s*/,'').trim()).filter(Boolean);
  const step=B[p.bpmn]?.steps.find(s=>s.id===p.langkah);
  $('#pdetail').innerHTML=`<div class="bar" style="justify-content:space-between;align-items:flex-start"><div class="dhero">${tTile(p)}<div><h2>${h(p.nama)}</h2><p style="margin:6px 0 0">${roles(peranOf(c).join(','))}</p></div></div><span>${stBadge(p)}</span></div>
  <p class="small">${h(p.unit||'Unit belum diisi')} · ${h(p.klasifikasi||'-')}${FITUR.pola?' · '+h(p.pola||'-'):''}${p.contoh?' · <b>data contoh</b>':''}</p>
  <div class="bar tahapbar"><label class="small" for="ptahap">Tahap</label><select id="ptahap" style="width:auto">${TAHAP.map(([t])=>`<option${t===tahapOf(p)?' selected':''}>${h(t)}</option>`).join('')}</select>${p.tahap_sejak?`<span class="small">sejak ${h(p.tahap_sejak)}</span>`:''}</div>
  <div class="bar"><button class="btn pri" id="pedit">${ic('pencil')}Ubah</button><button class="btn warn" id="pdel">${ic('trash-2')}Hapus</button></div>
  <dl class="kv">
  ${FITUR.paket&&(p.paket||[]).length?`<dt>Paket</dt><dd>${p.paket.map(k=>`<a href="#katalog" data-kk="${h(k)}">${h(label(k))}</a>`).join('<br>')}</dd>`:''}
  <dt>Layanan katalog</dt><dd>${kat.map(k=>`<a href="#katalog" data-kk="${h(k)}">${h(label(k))}</a>`).join('<br>')||'-'}</dd>
  <dt>Di luar standar pelayanan</dt><dd>${usl.map(k=>`<a href="#katalog" data-kk="${h(k)}" style="color:var(--orange)">${h(label(k))}</a>`).join('<br>')||'-'}</dd></dl>
  <h3 class="sub">${ic('map-pin')}Posisi sekarang</h3>
  <p>${h(p.posisi||'Belum diisi')}${isWait(p)&&p.menunggu?` <span class="tag o">menunggu ${h(p.menunggu)}${p.sejak?' sejak '+h(p.sejak):''}</span>`:''}</p>
  ${step?`<p class="small">Langkah BPMN: <b>${h(step.name)}</b> (${h(step.lane||'-')}) di ${h(p.bpmn)}</p><div class="canvas" id="pcanvas" style="height:300px"></div>`:'<p class="small">Belum dipetakan ke langkah BPMN.</p>'}
  <h3 class="sub">${ic('file-text')}Keterangan project</h3>
  <dl class="kv"><dt>1. Kebutuhan awal</dt><dd>${keb.length?`<ol>${keb.map(x=>`<li>${h(x)}</li>`).join('')}</ol>`:'-'}</dd>
  <dt>2. Titik masuk</dt><dd>${h([p.titik,p.mekanisme].filter(Boolean).join(' · ')||'-')}</dd>
  <dt>3. Fungsi, pengguna, data</dt><dd>${h(p.fungsi||'-')}<br><span class="small">Pengguna: ${h(p.pengguna||'-')} · Data utama: ${h(p.data_utama||'-')}</span></dd>
  <dt>4. Cek eksisting</dt><dd>${h(p.cek||'-')}${p.cek_ket?'<br><span class="small">'+h(p.cek_ket)+'</span>':''}</dd>
  <dt>5. Kronologi</dt><dd>${krono.length?`<table class="stack"><thead><tr><th>Tanggal</th><th>Peristiwa</th><th>Tim</th></tr></thead><tbody>${krono.map(r=>`<tr><td style="white-space:nowrap">${h(r[0])}</td><td>${h(r[1]||'')}</td><td>${h(r.slice(2).join(' – '))}</td></tr>`).join('')}</tbody></table>`:'-'}</dd>
  <dt>6. Menunggu</dt><dd>${h(p.menunggu||'-')}${p.sejak?` sejak ${h(p.sejak)}`:''}</dd>
  <dt>7. Keputusan/pelajaran</dt><dd style="white-space:pre-line">${h(p.keputusan||'-')}</dd>
  <dt>8. Dokumen</dt><dd style="white-space:pre-line">${h(p.dokumen||'-')}</dd>
  <dt>Catatan/usulan</dt><dd style="white-space:pre-line">${h(p.catatan||'-')}</dd></dl>`;
  if(step){delete viewers.pcanvas;show($('#pcanvas'),p.bpmn,{pos:[p.langkah]})}
}
$('#plist').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){cur.p=b.dataset.p;pdKey='';renderProjects();renderPDetail();if(innerWidth<900)$('#pdetail').scrollIntoView({behavior:'smooth'})}});
$('#pq').addEventListener('input',renderProjects);$('#pf').addEventListener('change',renderProjects);$('#pt').addEventListener('change',renderProjects);$('#pl').addEventListener('change',renderProjects);
$('#pcount').addEventListener('click',e=>{if(e.target.id==='pdelc')confirmBox('Hapus semua project contoh?',async()=>{for(const p of projects.filter(x=>x.contoh))await del('projects',p.id);toast('Data contoh dihapus')})});
$('#pdetail').addEventListener('click',e=>{const p=projects.find(x=>x.id===cur.p);if(!p)return;
  if(e.target.id==='pedit')openForm(p);});
$('#pdetail').addEventListener('change',async e=>{const p=projects.find(x=>x.id===cur.p);if(!p||e.target.id!=='ptahap')return;const t=e.target.value;if(t===tahapOf(p))return;
  const rec={...p,tahap:t,tahap_sejak:today(),kronologi:tLog(p,t),diubah:today()};delete rec.id;
  try{await save('projects',p.id,rec);pdKey='';toast('Tahap diubah ke '+t+(t==='Waiting For Confirmation'&&!p.menunggu?'. Isi "Menunggu siapa" lewat Ubah.':''))}catch{}});
$('#pdetail').addEventListener('click',e=>{const p=projects.find(x=>x.id===cur.p);if(!p)return;
  if(e.target.id==='pdel')confirmBox(`Hapus project "${p.nama}"?`,async()=>{await del('projects',p.id);cur.p=null;toast('Dihapus')})});
$('#pnew').addEventListener('click',()=>openForm(null));
$('#ptkel').addEventListener('click',()=>openTitik());$('#mtkel').addEventListener('click',()=>openTitik());

/* dialog helpers */
const dlg=$('#dlg');
const closeDlg=()=>{dlg.hidden=true;$('#dlgc').innerHTML=''};
dlg.addEventListener('click',e=>{if($('#lgf'))return;if(e.target===dlg||e.target.dataset.close!=null)closeDlg()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!dlg.hidden&&!$('#lgf'))closeDlg()});
function confirmBox(msg,fn,note='Tindakan ini tidak bisa dibatalkan.',yes='Ya, hapus'){$('#dlgc').innerHTML=`<h2 id="dlgt">${h(msg)}</h2><p class="small">${h(note)}</p><div class="bar"><button class="btn warn" id="cyes">${h(yes)}</button><button class="btn" data-close>Batal</button></div>`;dlg.hidden=false;$('#cyes').onclick=async()=>{closeDlg();await fn()}}

/* project form */
function openForm(p){
  const isNew=!p;p=p?structuredClone(p):{id:uid(),layanan:[],paket:[],status:'perlu divalidasi'};
  let sel=new Set((p.layanan||[]).map(kn)),pk=new Set(p.paket||[]);let touched=!isNew;
  const opt=(arr,v)=>`<option value="">—</option>`+arr.map(x=>`<option${x===v?' selected':''}>${h(x)}</option>`).join('');
  const groups=KEL().map(x=>x.nama).filter(g=>K.some(r=>r.aktif&&!r.kode_mnemonik.startsWith('PKT-')&&r.kelompok===g)).sort((a,b)=>([JENIS.DIG.nama,JENIS.INT.nama].indexOf(a)+1||9)-([JENIS.DIG.nama,JENIS.INT.nama].indexOf(b)+1||9));
  $('#dlgc').innerHTML=`<div class="bar" style="justify-content:space-between"><h2 id="dlgt">${isNew?'Tambah':'Ubah'} project</h2><button class="btn" data-close>Tutup</button></div>
  <form class="form" id="pform">
   <label class="full">Nama project<input type="text" name="nama" required value="${h(p.nama)}"></label>
   <label>Unit kerja pengusul<input type="text" name="unit" value="${h(p.unit)}"></label>
   <label>Status isian<select name="status">${['perlu divalidasi','sudah ditelaah'].map(s=>`<option${p.status===s?' selected':''}>${s}</option>`).join('')}</select></label>
   <div class="full"><b>Layanan</b> <span class="small">${FITUR.paket?'pilih paket atau layanan':'pilih layanan'}; tidak perlu mengetik kode</span>
    <div class="bar" style="margin:8px 0"${FITUR.paket?'':' hidden'}>${Object.keys(PKT).map(k=>`<button type="button" class="chip" data-pk="${k}" aria-pressed="${pk.has(k)}">${h(label(k))}</button>`).join('')}</div>
    <div id="pkopt" class="small"${FITUR.paket?'':' hidden'}></div>
    <input type="search" id="fq" placeholder="Cari dengan nama bebas atau sinonim: VA, hosting, telaah KAK, dashboard…" aria-label="Cari layanan untuk ditambahkan" style="margin:6px 0">
    <div id="fsug" class="bar"></div>
    <details><summary class="small" style="cursor:pointer;padding:6px 0">Telusuri semua layanan per jenis</summary><div class="picker">${groups.map(g=>`<h4>${ic(gIconName(g))}${h(g)}</h4>${K.filter(r=>r.aktif&&r.kelompok===g).sort((a,b)=>kkSort(a)-kkSort(b)).map(r=>`<label><input type="checkbox" data-c="${h(r.kode_mnemonik)}"> ${h(r.nama_pendek)} <span class="code${isUSL(r.kode_mnemonik)?' usl':''}">${h(r.kode_mnemonik)}</span></label>`).join('')}`).join('')}</div></details>
    <p class="small" style="margin:8px 0 4px">Terpilih (standar pelayanan):</p><div class="sel" id="selk"></div>
    <p class="small" style="margin:8px 0 4px">Terpilih (di luar standar pelayanan):</p><div class="sel" id="selu"></div>
    <p class="small" id="derived" style="margin-top:8px"></p></div>
   <label>Klasifikasi<select name="klasifikasi">${opt(['Keterpaduan','Spesifik'],p.klasifikasi)}</select></label>
   <label${FITUR.pola?'':' hidden'}>Pola layanan<select name="pola">${opt(POLA,p.pola)}</select></label>
   <label class="full">1. Kebutuhan awal (satu per baris)<textarea name="kebutuhan">${h(p.kebutuhan)}</textarea></label>
   <label>2. Titik masuk<select name="titik">${opt(TITIKS(),p.titik)}</select></label>
   <label>Mekanisme<select name="mekanisme">${opt(MEK,p.mekanisme)}</select></label>
   <label class="full">3. Fungsi/proses bisnis<textarea name="fungsi">${h(p.fungsi)}</textarea></label>
   <label>Pengguna<input type="text" name="pengguna" value="${h(p.pengguna)}"></label>
   <label>Data utama<input type="text" name="data_utama" value="${h(p.data_utama)}"></label>
   <label>4. Cek kesamaan dengan aplikasi eksisting<select name="cek">${opt(CEK,p.cek)}</select></label>
   <label>Aplikasi eksisting yang mirip<input type="text" name="cek_ket" value="${h(p.cek_ket)}"></label>
   <label class="full">5. Kronologi (satu per baris: tanggal – peristiwa – tim)<textarea name="kronologi">${h(p.kronologi)}</textarea></label>
   <label>Tahap project <span class="small">(Progress: berproses di internal UKE · Waiting For Confirmation: berproses di pemohon layanan · Pending: tertunda)</span><select name="tahap">${TAHAP.map(([t])=>`<option${t===tahapOf(p)?' selected':''}>${h(t)}</option>`).join('')}</select></label>
   <label>6. Posisi sekarang<input type="text" name="posisi" value="${h(p.posisi)}"></label>
   <label>Menunggu siapa<input type="text" name="menunggu" value="${h(p.menunggu)}" placeholder="diisi bila tahap Waiting For Confirmation"></label>
   <label>Sejak<input type="date" name="sejak" value="${h(p.sejak)}"></label>
   <label>Posisi di BPMN: file<select name="bpmn" id="fbf">${opt(Object.keys(B).sort(),p.bpmn)}</select></label>
   <label>Langkah<select name="langkah" id="fls"></select></label>
   <label class="full">7. Keputusan/pelajaran<textarea name="keputusan">${h(p.keputusan)}</textarea></label>
   <label class="full">8. Dokumen<textarea name="dokumen">${h(p.dokumen)}</textarea></label>
   <label class="full">Catatan/usulan perubahan<textarea name="catatan">${h(p.catatan)}</textarea></label>
   <div class="full bar"><button class="btn pri" type="submit">Simpan</button><button class="btn" type="button" data-close>Batal</button></div>
  </form>`;
  dlg.hidden=false;const F=$('#pform');
  const steps=()=>{const b=B[$('#fbf').value];$('#fls').innerHTML='<option value="">—</option>'+(b?b.steps.filter(s=>s.task).map(s=>`<option value="${h(s.id)}"${s.id===p.langkah?' selected':''}>${h(s.name)} · ${h(s.lane)}</option>`).join(''):'')};
  $('#fbf').onchange=steps;steps();
  const all=()=>[...new Set([...sel,...[...pk].flatMap(k=>PKT[k].wajib)])];
  const upd=()=>{const a=all();
    const chip=k=>`<span class="chip">${h(label(k))}${sel.has(k)?`<button type="button" data-rm="${h(k)}" aria-label="Hapus ${h(k)}">×</button>`:' <span class="small">paket</span>'}</span>`;
    $('#selk').innerHTML=a.filter(k=>!isUSL(k)).map(chip).join('')||'<span class="small">—</span>';
    $('#selu').innerHTML=a.filter(isUSL).map(chip).join('')||'<span class="small">—</span>';
    $$('[data-c]',F).forEach(c=>c.checked=a.includes(c.dataset.c));
    $$('[data-pk]',F).forEach(b=>b.setAttribute('aria-pressed',pk.has(b.dataset.pk)));
    const op=[...pk].flatMap(k=>PKT[k].opsional);
    $('#pkopt').innerHTML=op.length?'Opsional paket: '+op.map(k=>`<button type="button" class="chip" data-op="${h(k)}" aria-pressed="${sel.has(k)}">${h(label(k))}</button>`).join(' '):'';
    const sk=sugKlas(a),sp=sugPola(a);
    $('#derived').innerHTML=a.length?`Peran otomatis: <b>${h(peranOf(a).join(', ')||'-')}</b> · Usulan klasifikasi: ${h(sk)}${FITUR.pola?' · Usulan pola: '+h(sp):''} <span class="val">usulan, perlu divalidasi</span>`:'';
    if(!touched&&a.length){F.klasifikasi.value=sk;if(FITUR.pola)F.pola.value=sp}};
  F.klasifikasi.onchange=F.pola.onchange=()=>touched=true;
  F.menunggu.oninput=()=>{if(F.menunggu.value.trim()&&F.tahap.value==='Progress')F.tahap.value='Waiting For Confirmation'};
  const sug=()=>{const q=$('#fq').value;$('#fsug').innerHTML=q.trim()?resolve(q,8).filter(r=>FITUR.paket||!r.kode_mnemonik.startsWith('PKT-')).slice(0,6).map(r=>`<button type="button" class="chip" data-add="${h(r.kode_mnemonik)}">+ ${h(label(r.kode_mnemonik))}</button>`).join('')||'<span class="small">Tidak dikenali di kamus. Coba sinonim lain.</span>':''};
  $('#fq').oninput=sug;
  F.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
    if(t.dataset.pk){pk.has(t.dataset.pk)?pk.delete(t.dataset.pk):pk.add(t.dataset.pk);upd()}
    if(t.dataset.op){sel.has(t.dataset.op)?sel.delete(t.dataset.op):sel.add(t.dataset.op);upd()}
    if(t.dataset.add){const k=t.dataset.add;PKT[k]?pk.add(k):sel.add(k);$('#fq').value='';sug();upd();$('#fq').focus()}
    if(t.dataset.rm){sel.delete(t.dataset.rm);upd()}});
  F.addEventListener('change',e=>{const c=e.target.dataset.c;if(c){e.target.checked?sel.add(c):sel.delete(c);upd()}});
  upd();
  F.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(F));
    const rec={...p,...d,nama:d.nama.trim(),layanan:[...sel],paket:[...pk],diubah:today()};delete rec.id;
    if(p.id&&projects.some(x=>x.id===p.id)&&d.tahap!==tahapOf(p)&&d.kronologi===(p.kronologi||'')){rec.kronologi=tLog(p,d.tahap);rec.tahap_sejak=today()}
    else if(d.tahap!==tahapOf(p))rec.tahap_sejak=today();
    try{await save('projects',p.id,rec);cur.p=p.id;pdKey='';closeDlg();toast('Project tersimpan')}catch{}};
}

/* import & export */
const HMAP=[['nama',/nama|project|judul/],['unit',/unit|pengusul|instansi/],['klasifikasi',/klasifikasi|jenis/],['pola',/pola/],['_usl',/luar|usl/],['_kat',/layanan|katalog/],['paket',/paket/],['kebutuhan',/kebutuhan/],['titik',/titik/],['tahap',/^tahap|progres/],['posisi',/posisi|status project/],['menunggu',/menunggu/],['catatan',/catatan|keterangan/]];
function mapCell(txt){const codes=[],un=[];
  txt.split(/\n|;/).map(x=>x.trim()).filter(Boolean).forEach(item=>{
    const m=[...item.matchAll(/\(([A-Z]{2,4}-[A-Z0-9-]+)\)/g)].map(x=>x[1]).filter(k=>byKode[k]);
    if(m.length)codes.push(...m);else if(byKode[item.toUpperCase()])codes.push(item.toUpperCase());
    else{const q=norm(item.replace(/^\d+[.)]\s*/,''));const best=K.filter(r=>r.aktif).map(r=>[score(r,q),r]).sort((a,b)=>b[0]-a[0])[0];
      if(best&&best[0]>=90)codes.push(best[1].kode_mnemonik);else un.push(item)}});
  return {codes,un}}
function openImport(){
  $('#dlgc').innerHTML=`<div class="bar" style="justify-content:space-between"><h2 id="dlgt">Impor project dari spreadsheet</h2><button class="btn" data-close>Tutup</button></div>
  <p class="small">Salin rentang tabel di Google Sheets termasuk baris judul, lalu tempel di sini (CSV juga bisa). Kolom dikenali dari judulnya: nama/project, unit, klasifikasi, pola, layanan katalog, layanan di luar katalog, paket, kebutuhan, titik masuk, tahap (Progress, Waiting For Confirmation, Pending, Done, Cancel), posisi, menunggu, catatan. Sel layanan boleh berisi "Nama pendek (KODE)" atau nama bebas/sinonim; satu layanan per baris.</p>
  <textarea id="itx" style="min-height:160px" aria-label="Tempel data"></textarea>
  <div class="bar" style="margin-top:8px"><button class="btn" id="iprev">Pratinjau</button><button class="btn pri" id="igo" disabled>Simpan semua</button></div><div id="iout"></div>`;
  dlg.hidden=false;let parsed=[];
  $('#iprev').onclick=()=>{const t=$('#itx').value;const rows=parseDelim(t,t.split('\n')[0].includes('\t')?'\t':',');if(rows.length<2){$('#iout').innerHTML='<p class="small">Perlu baris judul dan minimal satu baris data.</p>';return}
    const hd=rows.shift().map(norm);const col={};HMAP.forEach(([f,re])=>{const i=hd.findIndex((x,j)=>re.test(x)&&!Object.values(col).includes(j));if(i>=0)col[f]=i});
    parsed=rows.map(r=>{const g=f=>col[f]!=null?(r[col[f]]||'').trim():'';const a=mapCell(g('_kat')),b=mapCell(g('_usl')),c=mapCell(g('paket'));
      const all=[...a.codes,...b.codes,...c.codes];const kl=norm(g('klasifikasi'));
      return {nama:g('nama'),unit:g('unit'),klasifikasi:kl.startsWith('k')?'Keterpaduan':kl.startsWith('s')?'Spesifik':'',pola:POLA.find(x=>norm(x)===norm(g('pola')))||g('pola'),
        paket:all.filter(k=>k.startsWith('PKT-')),layanan:[...new Set(all.filter(k=>!k.startsWith('PKT-')))],kebutuhan:g('kebutuhan'),titik:TITIKS().find(x=>norm(g('titik')).includes(norm(x).split('/')[0]))||'',
        tahap:tNorm(g('tahap')),posisi:g('posisi'),menunggu:g('menunggu'),catatan:[g('catatan'),[...a.un,...b.un,...c.un].length?'Layanan belum terpetakan: '+[...a.un,...b.un,...c.un].join('; '):''].filter(Boolean).join('\n'),
        status:'perlu divalidasi',_un:[...a.un,...b.un,...c.un]}}).filter(x=>x.nama);
    const un=parsed.flatMap(x=>x._un);
    $('#iout').innerHTML=`<p>Kolom dikenali: ${Object.keys(col).map(h).join(', ')||'tidak ada'}. ${parsed.length} project siap.${un.length?` <span class="val">${un.length} isian layanan belum terpetakan; dicatat di kolom catatan untuk dikonfirmasi</span>`:''}</p>
    <div class="scroll"><table class="stack"><thead><tr><th>Project</th><th>Unit</th><th>Layanan terpetakan</th><th>Belum terpetakan</th></tr></thead><tbody>${parsed.slice(0,50).map(x=>`<tr><td>${h(x.nama)}</td><td>${h(x.unit)}</td><td>${[...x.paket,...x.layanan].map(k=>h(label(k))).join('<br>')}</td><td style="color:var(--orange)">${x._un.map(h).join('<br>')}</td></tr>`).join('')}</tbody></table></div>`;
    $('#igo').disabled=!parsed.length};
  $('#igo').onclick=async()=>{$('#igo').disabled=true;let n=0;for(const x of parsed){delete x._un;try{await save('projects',uid(),{...x,diubah:today()});n++}catch{break}}closeDlg();toast(n+' project diimpor')};
}
$('#pimp').addEventListener('click',openImport);
$('#pbak').addEventListener('click',()=>backupJSON());
$('#prst').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  let o;try{o=JSON.parse(await f.text())}catch{toast('File cadangan tidak valid');return}
  const n=TABLES.reduce((s,t)=>s+Object.keys(o[t]||{}).length,0);
  confirmBox(`Pulihkan ${n} entri dari ${f.name}?`,async()=>{for(const t of TABLES)for(const [id,d] of Object.entries(o[t]||{}))await save(t,id,d);toast('Cadangan dipulihkan')},'Entri dengan ID yang sama akan ditimpa. Entri lain tidak berubah.','Ya, pulihkan')});
function toCSV(){const H=['Nama project','Unit','Klasifikasi','Pola','Peran','Paket','Layanan katalog','Layanan di luar standar pelayanan','Kebutuhan','Titik masuk','Mekanisme','Fungsi/proses bisnis','Pengguna','Data utama','Cek eksisting','Kronologi','Tahap','Sejak tahap','Posisi','Menunggu','Sejak','BPMN','Langkah BPMN','Keputusan/pelajaran','Dokumen','Status','Catatan'];
  const rows=projects.map(p=>{const c=expand(p);const keb=(p.kebutuhan||'').split('\n').map(x=>x.replace(/^\s*\d+[.)]\s*/,'').trim()).filter(Boolean).map((x,i)=>`${i+1}. ${x}`).join('\n');
    return [p.nama,p.unit,p.klasifikasi,p.pola,peranOf(c).join(', '),(p.paket||[]).map(label).join('\n'),c.filter(k=>!isUSL(k)).map(label).join('\n'),c.filter(isUSL).map(label).join('\n'),keb,p.titik,p.mekanisme,p.fungsi,p.pengguna,p.data_utama,p.cek,p.kronologi,tahapOf(p),p.tahap_sejak,p.posisi,p.menunggu,p.sejak,p.bpmn,B[p.bpmn]?.steps.find(s=>s.id===p.langkah)?.name||p.langkah,p.keputusan,p.dokumen,p.status,p.catatan]});
  return [H,...rows].map(r=>r.map(csvCell).join(',')).join('\n')}
$('#pexp').addEventListener('click',()=>exportText('pemetaan_project_'+today()+'.csv',toCSV(),'CSV project'));

/* ====== (4) peta ====== */
const LC=['INF-HOST','INF-COLO','KAM-APL','APL-STD','INF-BACKUP'];
const bars=(rows,max,cls='')=>rows.map(([l,n,c])=>`<div class="brow"><span>${l}</span><span class="tr"><span class="fl ${c||cls}" style="width:${max?Math.max(2,n/max*100):0}%"></span></span><span>${n}</span></div>`).join('')||'<p class="small">Belum ada data.</p>';
const STOP=new Set('yang dan untuk dari dengan pada dalam data aplikasi sistem layanan oleh atau akan serta sebagai berbasis kegiatan unit'.split(' '));
const toks=s=>new Set(norm(s).split(/[^a-z0-9]+/).filter(w=>w.length>3&&!STOP.has(w)));
const tip=$('#tip');
const showTip=(e,html)=>{tip.innerHTML=html;tip.classList.add('on');const x=Math.min(e.clientX+14,innerWidth-270),y=e.clientY+14;tip.style.left=x+'px';tip.style.top=y+'px'};
const hideTip=()=>tip.classList.remove('on');
let netData=null;
function drawNet(P,ex){
  const f={},pr={};ex.forEach(c=>{const s=[...new Set(c)];s.forEach(k=>f[k]=(f[k]||0)+1);for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++){const k=[s[i],s[j]].sort().join('|');pr[k]=(pr[k]||0)+1}});
  const nodes=Object.entries(f).sort((a,b)=>b[1]-a[1]).slice(0,22).map(([k,n],i)=>({k,n,i}));const idx=Object.fromEntries(nodes.map((d,i)=>[d.k,i]));
  const edges=Object.entries(pr).map(([k,n])=>{const [a,b]=k.split('|');return {a:idx[a],b:idx[b],n}}).filter(e=>e.a!=null&&e.b!=null);
  netData={nodes,edges};
  $('#netleg').innerHTML=Object.entries(RC).map(([k,c])=>`<span><i style="background:${c};border-radius:50%;width:10px"></i>${k}</span>`).join('')+'<span><i style="background:#EB6834;border-radius:50%;width:10px"></i>Di luar standar pelayanan</span>';
  layoutNet();
}
function layoutNet(){
  const el=$('#mnet');if(!netData||!el)return;const {nodes,edges}=netData;
  const W=el.clientWidth,H=el.clientHeight;if(!W)return;
  if(!nodes.length){el.innerHTML=empty('network','Belum ada jaringan','Jaringan muncul setelah ada project dengan lebih dari satu layanan.');return}
  const mx=Math.max(...nodes.map(d=>d.n)),R=d=>7+Math.sqrt(d.n/mx)*16;
  const cx=W/2,cy=H/2,rad=Math.min(W,H)/2-60;
  const p=nodes.map((d,i)=>({x:cx+rad*Math.cos(i/nodes.length*2*Math.PI),y:cy+rad*Math.sin(i/nodes.length*2*Math.PI)}));
  const k=Math.sqrt((W-80)*(H-70)/nodes.length)*.9;let T=Math.min(W,H)/6;
  for(let it=0;it<500;it++){const dp=p.map(()=>({x:0,y:0}));
    for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){const dx=p[i].x-p[j].x,dy=p[i].y-p[j].y,d=Math.max(1,Math.hypot(dx,dy)),f=k*k/d;dp[i].x+=dx/d*f;dp[i].y+=dy/d*f;dp[j].x-=dx/d*f;dp[j].y-=dy/d*f}
    edges.forEach(e=>{const dx=p[e.a].x-p[e.b].x,dy=p[e.a].y-p[e.b].y,d=Math.max(1,Math.hypot(dx,dy)),f=d*d/k*(.6+.4*Math.min(3,e.n)/3);dp[e.a].x-=dx/d*f;dp[e.a].y-=dy/d*f;dp[e.b].x+=dx/d*f;dp[e.b].y+=dy/d*f});
    p.forEach((q,i)=>{dp[i].x+=(cx-q.x)*.05;dp[i].y+=(cy-q.y)*.05;const d=Math.max(1,Math.hypot(dp[i].x,dp[i].y)),m=Math.min(d,T);q.x=Math.max(46,Math.min(W-46,q.x+dp[i].x/d*m));q.y=Math.max(30,Math.min(H-40,q.y+dp[i].y/d*m))});
    T*=.985}
  const me=Math.max(1,...edges.map(e=>e.n));
  const col=k=>isUSL(k)?'#EB6834':k.startsWith('PKT-')?'#1F3864':RC[(byKode[k]?.peran||'').split(',')[0].trim()]||'#2A78D6';
  el.innerHTML=`<svg role="img" aria-label="Jaringan keterpaduan layanan"><defs><filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#1F3864" flood-opacity=".25"/></filter></defs>
  <g>${edges.map((e,i)=>`<line data-e="${i}" x1="${p[e.a].x}" y1="${p[e.a].y}" x2="${p[e.b].x}" y2="${p[e.b].y}" stroke="#2A78D6" stroke-opacity="${.18+.45*e.n/me}" stroke-width="${1.5+4*e.n/me}" stroke-linecap="round"/>`).join('')}</g>
  <g>${nodes.map((d,i)=>`<g data-n="${i}" style="cursor:pointer"><circle cx="${p[i].x}" cy="${p[i].y}" r="${R(d)+6}" fill="transparent"/><circle cx="${p[i].x}" cy="${p[i].y}" r="${R(d)}" fill="${col(d.k)}" stroke="#fff" stroke-width="2.5" filter="url(#gl)"/><text x="${p[i].x}" y="${p[i].y+R(d)+14}" text-anchor="middle" font-size="${W<520?10:11.5}" font-weight="600" fill="currentColor" style="paint-order:stroke;stroke:var(--card);stroke-width:4px">${h(d.k)}</text></g>`).join('')}</g></svg>`;
  const svg=el.firstChild;
  svg.onmousemove=e=>{const n=e.target.closest('[data-n]'),l=e.target.closest('[data-e]');
    if(n){const d=nodes[+n.dataset.n];const nb=edges.filter(x=>x.a===d.i||x.b===d.i).length;showTip(e,`<b>${h(byKode[d.k]?.nama_pendek||d.k)}</b> (${h(d.k)})<br>${d.n} project · terhubung dengan ${nb} layanan`);
      $$('line',svg).forEach(x=>{const ed=edges[+x.dataset.e];x.style.opacity=ed.a===d.i||ed.b===d.i?1:.15})}
    else if(l){const ed=edges[+l.dataset.e];showTip(e,`${h(label(nodes[ed.a].k))}<br>+ ${h(label(nodes[ed.b].k))}<br><b>${ed.n} project</b> bersama`)}
    else{hideTip();$$('line',svg).forEach(x=>x.style.opacity='')}};
  svg.onmouseleave=()=>{hideTip();$$('line',svg).forEach(x=>x.style.opacity='')};
  svg.onclick=e=>{const n=e.target.closest('[data-n]');if(n){hideTip();const r=byKode[nodes[+n.dataset.n].k];if(r){cur.k=r.id_tetap;$('#kq').value='';cur.grp='';renderKatalog();go('katalog')}}};
}
const netRO=new ResizeObserver(()=>layoutNet());netRO.observe($('#mnet'));
function drawDonut(P,ex){
  const cnt=Object.keys(RC).map(k=>[k,ex.filter(c=>peranOf(c).includes(k)).length]);const tot=cnt.reduce((a,b)=>a+b[1],0);
  const el=$('#mdonut');
  if(!tot){el.innerHTML=empty('chart-pie','Belum ada data');$('#mperan').innerHTML='';return}
  const R=90,r=60,cx=110,cy=105;let a0=-Math.PI/2;const gap=tot>cnt.filter(x=>x[1]).length?.025:0;
  const arcs=cnt.filter(x=>x[1]).map(([k,n])=>{const a1=a0+n/tot*2*Math.PI;const s=a0+gap,e=a1-gap;a0=a1;const L=e-s>Math.PI?1:0;
    const P=(rr,a)=>`${cx+rr*Math.cos(a)},${cy+rr*Math.sin(a)}`;
    return `<path data-k="${k}" d="M${P(R,s)} A${R},${R} 0 ${L} 1 ${P(R,e)} L${P(r,e)} A${r},${r} 0 ${L} 0 ${P(r,s)} Z" fill="${RC[k]}"/>`}).join('');
  el.innerHTML=`<svg viewBox="0 0 220 210" role="img" aria-label="Sebaran peran">${arcs}<text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="30" font-weight="600" fill="currentColor">${P.length}</text><text x="${cx}" y="${cy+18}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".65">project</text></svg>`;
  const sv=el.firstChild;sv.onmousemove=e=>{const t=e.target.closest('[data-k]');if(t){const n=cnt.find(x=>x[0]===t.dataset.k)[1];showTip(e,`<b>${t.dataset.k}</b>: ${n} project (${Math.round(n/P.length*100)}%)`)}else hideTip()};sv.onmouseleave=hideTip;
  const mx=Math.max(...cnt.map(x=>x[1]));
  $('#mperan').innerHTML=cnt.map(([k,n])=>`<div class="brow" style="grid-template-columns:4em minmax(0,1fr) 2.5em"><span><span class="role" style="--c:${RC[k]}">${k}</span></span><span class="tr"><span class="fl" style="width:${mx?Math.max(2,n/mx*100):0}%;background:${RC[k]}"></span></span><span>${n}</span></div>`).join('');
}
function renderPeta(){
  const P=projects,N=P.length,nc=P.filter(p=>p.contoh).length;
  const ex=P.map(expand);const lc=ex.filter(c=>c.some(k=>LC.includes(k)||k.startsWith('APL-'))).length;
  const pkc={};P.forEach(p=>(p.paket||[]).forEach(k=>pkc[k]=(pkc[k]||0)+1));const topPk=FITUR.paket&&Object.entries(pkc).sort((a,b)=>b[1]-a[1])[0];
  const pct=n=>N?Math.round(n/N*100)+'%':'–';
  $('#mkpi').innerHTML=[[N,'project tercatat','clipboard-list'],[pct(P.filter(p=>p.klasifikasi==='Keterpaduan').length),'klasifikasi keterpaduan','git-merge'],[pct(lc),'menyentuh siklus hidup aplikasi','app-window'],...(TITIKS()[0]?[[pct(P.filter(p=>p.titik===TITIKS()[0]).length),'titik masuk: '+h(TITIKS()[0]),'target']]:[]),[P.filter(p=>tahapOf(p)==='Progress').length,'progress (internal UKE)','loader-circle'],[P.filter(isWait).length,'waiting for confirmation (di pemohon)','hourglass',1],[P.filter(p=>tahapOf(p)==='Done').length,'done','circle-check']].map(([v,l,i,o])=>`<div class="kpi"><span class="ki${o?' o':''}">${ic(i)}</span><span class="small">${l}</span><b>${h(v)}</b></div>`).join('')+(topPk?`<div class="kpi"><span class="ki">${ic('package')}</span><span class="small">paket terbanyak (${topPk[1]} project)</span><b class="sm">${h(byKode[topPk[0]]?.nama_pendek||topPk[0])}</b></div>`:'');
  drawNet(P,ex);drawDonut(P,ex);
  {const jn=c=>new Set(c.map(k=>byKode[k]&&jenisOf(byKode[k]).jenis).filter(Boolean));const J=ex.map(jn);
   const rows=[[`${ic(JENIS.DIG.ikon)} ${h(JENIS.DIG.nama)}`,J.filter(s=>s.has('DIG')).length,''],[`${ic(JENIS.INT.ikon)} ${h(JENIS.INT.nama)}`,J.filter(s=>s.has('INT')).length,'n'],['Memakai keduanya',J.filter(s=>s.size>1).length,'ok'],['Memakai layanan di luar standar',ex.filter(c=>c.some(isUSL)).length,'o']];
   $('#mjenis').innerHTML=bars(rows,Math.max(0,...rows.map(x=>x[1])))+`<p class="small" style="margin-top:8px">Jumlah project yang memakai minimal satu layanan dari jenis tersebut.</p>`}
  const uk={};P.forEach(p=>{const u=(p.unit||'').trim().replace(/\s+/g,' ')||'(belum diisi)';const o=uk[u]=uk[u]||{n:0,a:0};o.n++;if(!TUTUP.includes(tahapOf(p)))o.a++});
  const ur=Object.entries(uk).sort((a,b)=>(a[0]==='(belum diisi)')-(b[0]==='(belum diisi)')||b[1].n-a[1].n||a[0].localeCompare(b[0]));const um=Math.max(0,...ur.map(x=>x[1].n));
  $('#muke').innerHTML=ur.length?ur.map(([u,o])=>`<div class="brow"><span>${h(u)}</span><span class="tr"><span class="fl n" style="width:${Math.max(2,o.n/um*100)}%;display:flex;justify-content:flex-end"><span style="display:block;height:100%;width:${o.a/o.n*100}%;background:var(--orange);border-radius:4px"></span></span></span><span title="${o.a} masih aktif">${o.n}</span></div>`).join(''):'<p class="small">Belum ada data.</p>';
  const tsc={};P.forEach(p=>tsc[tahapOf(p)]=(tsc[tahapOf(p)]||0)+1);const FL={b:'',o:'o',g:'g',ok:'ok',n:'n'};
  $('#mtahap').innerHTML=bars(TAHAP.map(([t,i,c])=>[`<span class="tahap ${c}">${ic(i)}${h(t)}</span>`,tsc[t]||0,FL[c]||'b']),Math.max(0,...Object.values(tsc)));
  $('#mpola').closest('.card').hidden=!FITUR.pola;
  if(FITUR.pola){const pc={};P.forEach(p=>{const k=p.pola||'(belum diisi)';pc[k]=(pc[k]||0)+1});const pr=Object.entries(pc).sort((a,b)=>b[1]-a[1]);
  $('#mpola').innerHTML=bars(pr.map(([k,n])=>[h(k),n]),pr[0]?.[1],'n')}
  const tc=[...TITIKS(),''].map(t=>[t,P.filter(p=>(p.titik||'')===t).length]).filter(([t,n])=>t||n);
  $('#mtitik').innerHTML=bars(tc.map(([t,n])=>[h(t||'(belum diisi)'),n,t?'':'g']),Math.max(0,...tc.map(x=>x[1])));
  const lf={};ex.forEach(c=>c.forEach(k=>lf[k]=(lf[k]||0)+1));const lr=Object.entries(lf).sort((a,b)=>b[1]-a[1]).slice(0,15);
  $('#mlay').innerHTML=bars(lr.map(([k,n])=>[`<a href="#katalog" data-kk="${h(k)}">${h(byKode[k]?.nama_pendek||k)}</a> <span class="code${isUSL(k)?' usl':''}">${h(k)}</span>`,n,isUSL(k)?'o':'']),lr[0]?.[1]);
  const pair={};ex.forEach(c=>{const s=[...new Set(c)].sort();for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++){const k=s[i]+'|'+s[j];pair[k]=(pair[k]||0)+1}});
  const prs=Object.entries(pair).sort((a,b)=>b[1]-a[1]).slice(0,12);
  $('#mpair').innerHTML=prs.length?`<thead><tr><th>Layanan A</th><th>Layanan B</th><th class="n">Project</th>${FITUR.paket?'<th>Dalam paket</th>':''}</tr></thead><tbody>${prs.map(([k,n])=>{const [a,b]=k.split('|');const inp=Object.entries(PKT).filter(([,v])=>{const s=[...v.wajib,...v.opsional];return s.includes(a)&&s.includes(b)}).map(x=>x[0]);
    return `<tr><td>${h(label(a))}</td><td>${h(label(b))}</td><td class="n">${n}</td>${FITUR.paket?`<td>${inp.length?inp.map(h).join(', '):'<span class="tag o">kandidat paket baru</span>'}</td>`:''}</tr>`}).join('')}</tbody>`:'<tbody><tr><td class="small">Belum ada pasangan.</td></tr></tbody>';
  const W=P.filter(p=>isWait(p)&&p.menunggu);const day=s=>s?Math.max(0,Math.round((Date.now()-new Date(s))/864e5)):null;
  const bw={};W.forEach(p=>{(bw[p.menunggu]=bw[p.menunggu]||[]).push(p)});
  const st={};P.filter(p=>p.bpmn&&p.langkah).forEach(p=>{const k=p.bpmn+'|'+p.langkah;(st[k]=st[k]||[]).push(p)});
  const BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  const tgl=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(v||'');return m?`${+m[3]} ${BLN[+m[2]-1]} ${m[1]}`:'-'};
  const bySejak=(a,b)=>String(a.sejak||'9').localeCompare(String(b.sejak||'9'));
  const PG=P.filter(p=>tahapOf(p)==='Progress').sort(bySejak);
  const pgHtml=`<h3 style="margin-top:14px">Progress di Pusdatinrenbang (${PG.length})</h3>`+(PG.length?`<table class="stack"><thead><tr><th>Project</th><th>Posisi sekarang</th><th>Sejak</th></tr></thead><tbody>${PG.map(p=>`<tr><td data-l="Project"><a href="#project" data-pp="${h(p.id)}">${h(p.nama)}</a><br><span class="small">${h(p.unit||'-')}</span></td><td data-l="Posisi">${h(p.posisi||'-')}</td><td data-l="Sejak" style="white-space:nowrap">${h(tgl(p.sejak))}</td></tr>`).join('')}</tbody></table>`:'<p class="small">Tidak ada project berstatus Progress.</p>');
  const WS=[...W].sort((a,b)=>String(a.menunggu).localeCompare(String(b.menunggu))||bySejak(a,b));
  $('#mhamb').innerHTML=`<h3 style="margin-top:4px">Waiting For Confirmation di pemohon (${W.length})</h3>`+(W.length?`<table class="stack"><thead><tr><th>Menunggu konfirmasi</th><th>Project</th><th>Sejak</th></tr></thead><tbody>${WS.map(p=>`<tr><td data-l="Menunggu">${h(p.menunggu)}</td><td data-l="Project"><a href="#project" data-pp="${h(p.id)}">${h(p.nama)}</a><br><span class="small">${h(p.unit||'-')}</span></td><td data-l="Sejak" style="white-space:nowrap">${h(tgl(p.sejak))}</td></tr>`).join('')}</tbody></table>`:'<p class="small">Tidak ada project yang berstatus Waiting For Confirmation.</p>')+pgHtml+
    (Object.keys(st).length?`<h3 style="margin-top:14px">Posisi di langkah BPMN</h3><ul class="clean">${Object.entries(st).sort((a,b)=>b[1].length-a[1].length).map(([k,ps])=>{const [f,id]=k.split('|');return `<li><a href="#bpmn" data-bf="${h(f)}">${h(B[f]?.steps.find(s=>s.id===id)?.name||id)}</a> <span class="small">${h(f)}</span> · ${ps.length} project</li>`}).join('')}</ul>`:'');
  const T=P.map(p=>toks(p.fungsi||''));const dup=[];const isi=P.filter(p=>(p.fungsi||'').trim()).length;
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){if(P[i].unit&&P[i].unit===P[j].unit)continue;const a=T[i],b=T[j];if(a.size<2||b.size<2)continue;const it=[...a].filter(x=>b.has(x));const s=it.length/(a.size+b.size-it.length);if(s>=.2)dup.push([s,i,j,it])}
  dup.sort((a,b)=>b[0]-a[0]);
  $('#mdup').innerHTML=`<p class="small">${isi} dari ${N} project sudah berisi proses bisnis.</p>`+(dup.length?`<ul class="clean">${dup.slice(0,10).map(([s,i,j,it])=>`<li><a href="#project" data-pp="${h(P[i].id)}">${h(P[i].nama)}</a> <span class="small">(${h(P[i].unit||'-')})</span> ↔ <a href="#project" data-pp="${h(P[j].id)}">${h(P[j].nama)}</a> <span class="small">(${h(P[j].unit||'-')})</span><br><span class="small">Proses bisnis mirip ${Math.round(s*100)}% · kata bersama: ${it.slice(0,8).map(h).join(', ')}</span>${[P[i],P[j]].some(p=>p.cek==='bangun baru')?' <span class="tag o">salah satunya "bangun baru"</span>':''}</li>`).join('')}</ul>`:'<p class="small">Belum ada pasangan project dengan proses bisnis yang mirip.</p>');
}


/* ====== (5) permohonan layanan: klasifikasi jenis layanan ====== */
const JENIS={DIG:{nama:'Layanan Digital Pusdatinrenbang',pendek:'Layanan digital',bab:'I',ikon:'monitor',ket:'Layanan yang sifatnya menuju ke pengguna akhir (end user).'},
  INT:{nama:'Layanan Integrasi Sistem Digital',pendek:'Integrasi sistem',bab:'II',ikon:'arrow-left-right',ket:'Layanan untuk keterpaduan sistem atau sistem ke sistem.'}};
// Kertas Kerja Pengisian Jenis Standar Pelayanan Internal Bappenas (Des 2026): id_tetap -> [jenis, nomor produk]
const KKERJA={K07:['DIG',1],K08:['DIG',2],K19:['DIG',3],K20:['DIG',4],K21:['DIG',5],K22:['DIG',6],K23:['DIG',7],K24:['DIG',8],K25:['DIG',9],K26:['DIG',10],
  K28:['DIG',11],K31:['DIG',12],K32:['DIG',13],K33:['DIG',14],K34:['DIG',15],K35:['DIG',16],K36:['DIG',17],K39:['DIG',18],
  K01:['INT',1],K02:['INT',2],K04:['INT',3],K06:['INT',4],K09:['INT',5],K10:['INT',6],K11:['INT',7],K12:['INT',8],K13:['INT',9],K14:['INT',10],K15:['INT',11],
  K17:['INT',12],K27:['INT',13],K29:['INT',14],K40:['INT',15],K41:['INT',16],K42:['INT',17],K43:['INT',18],K44:['INT',19],K47:['INT',20],K46:['INT',21]};
// usulan Claude untuk layanan di luar kertas kerja, perlu divalidasi. Format: kode: [jenis, alasan, ambigu?]
const JUSUL={
  'PLT-WA':['INT','Mesin WhatsApp yang dihubungkan ke sistem Halo Bappenas.',1],
  'USL-GIT':['INT','Repositori kode untuk pengembangan sistem.'],
  'USL-DNS':['INT','Alamat (subdomain/DNS) agar sistem dapat diakses dan dihubungkan.'],
  'USL-VPN':['INT','Akses jaringan pengembang/vendor ke sistem.'],
  'USL-DEVOPS':['INT','Server development dan pipeline CI/CD sistem.'],
  'USL-WEB':['DIG','Konten website untuk pembaca.'],
  'USL-KAK':['DIG','Telaah dokumen KAK untuk unit kerja.',1],
  'USL-KONSOL':['DIG','Dashboard konsolidasi data untuk pimpinan.',1],
  'USL-KEBIJAKAN':['DIG','Koordinasi kebijakan dengan unit kerja.',1],
  'USL-PEMUTAKHIRAN':['DIG','Pembaruan data atas permintaan pengguna.']};
const JENID='__jenis';
const kkOf=r=>KKERJA[r.id_tetap];
const kkSort=r=>{const x=KKERJA[r.id_tetap];return x?(x[0]==='DIG'?0:100)+x[1]:200};
const jenisOf=r=>{const kk=kkOf(r);if(kk)return {jenis:kk[0],alasan:'',status:'kertas kerja',no:kk[1],ambigu:false,sumber:'kertas kerja'};
  const m=meta[JENID]?.map?.[r.id_tetap];const u=JUSUL[r.kode_mnemonik];
  if(m&&JENIS[m.jenis])return {jenis:m.jenis,alasan:m.catatan||u?.[1]||'',status:m.status||'perlu divalidasi',ambigu:!!u?.[2]&&m.status!=='sudah ditelaah',sumber:'tersimpan'};
  if(u)return {jenis:u[0],alasan:u[1],status:'perlu divalidasi',ambigu:!!u[2],sumber:'usulan'};
  return {jenis:'',alasan:'',status:'perlu divalidasi',ambigu:false,sumber:'kosong'}};
const JL=()=>K.filter(r=>!r.dihapus&&r.aktif&&!r.kode_mnemonik.startsWith('PKT-'));
async function saveJenis(ch){const cur0=meta[JENID]?.map||{};await save('meta',JENID,{map:{...cur0,...ch},diubah:today()})}
const kkLbl=x=>`Kertas kerja ${JENIS[x.jenis].bab}.${x.no}`;
const jBadge=x=>x.sumber==='kertas kerja'?`<span class="val ok">${h(kkLbl(x))}</span>`:`<span class="val${x.status==='sudah ditelaah'?' ok':''}">${h(x.status)}</span>`;
function renderJenis(){
  const q=norm($('#jq').value),hit=r=>!q||norm(r.nama_pendek+' '+r.nama_resmi_katalog+' '+r.kode_mnemonik+' '+r.kelompok+' '+r.sinonim_kata_kunci).includes(q);
  const all=JL().map(r=>[r,jenisOf(r)]);const kk=j=>all.filter(([,x])=>x.sumber==='kertas kerja'&&x.jenis===j),luar=all.filter(([,x])=>x.sumber!=='kertas kerja');
  const pv=luar.filter(([,x])=>x.status!=='sudah ditelaah').length;
  $('#jkpi').innerHTML=[[kk('DIG').length,JENIS.DIG.pendek,JENIS.DIG.ikon],[kk('INT').length,JENIS.INT.pendek,JENIS.INT.ikon],...(luar.length?[[luar.length,'di luar kertas kerja','circle-dashed',1],[pv,'perlu divalidasi','triangle-alert',1]]:[])].map(([v,l,i,o])=>`<div class="kpi"><span class="ki${o?' o':''}">${ic(i)}</span><span class="small">${h(l)}</span><b>${h(v)}</b></div>`).join('');
  const kkRow=([r,x])=>`<div class="jrow kk"><span class="jno">${h(x.no)}</span><div><span class="nm">${h(r.nama_resmi_katalog||r.nama_pendek)}</span><br><span class="small">${h(r.nama_pendek)} <span class="code">${h(r.kode_mnemonik)}</span> · ${h(r.kelompok)}</span></div></div>`;
  const luarRow=([r,x])=>{const ok=x.status==='sudah ditelaah';
    return `<div class="jrow${ok?'':' pv'}"><div><span class="nm">${h(r.nama_pendek)}</span> <span class="code${isUSL(r.kode_mnemonik)?' usl':''}">${h(r.kode_mnemonik)}</span>${x.ambigu?' <span class="tag o" title="Bisa masuk ke dua jenis; mohon diputuskan">perlu keputusan</span>':''}<br><span class="small">${h(r.kelompok)}${x.alasan?' · '+h(x.alasan):''}</span></div>
      <div class="jact"><select data-jset="${h(r.id_tetap)}" aria-label="Jenis layanan ${h(r.nama_pendek)}">${['DIG','INT'].map(j=>`<option value="${j}"${x.jenis===j?' selected':''}>${JENIS[j].pendek}</option>`).join('')}${x.jenis?'':'<option value="" selected>—</option>'}</select>${ok?`<span class="val ok">sudah ditelaah</span>`:`<button class="btn" data-jok="${h(r.id_tetap)}">${ic('circle-check')}Setujui</button>`}</div></div>`};
  const cards=['DIG','INT'].map(j=>{const rs=kk(j).filter(([r])=>hit(r)).sort((a,b)=>a[1].no-b[1].no);
    return `<div class="card"><h2>${ic(JENIS[j].ikon)}${h(JENIS[j].nama)} <span class="small">(Bab ${JENIS[j].bab} · ${kk(j).length} produk)</span></h2><p class="small">${h(JENIS[j].ket)}</p><div class="jlist">${rs.map(kkRow).join('')||'<p class="small">Tidak ada yang cocok.</p>'}</div></div>`});
  const lr=luar.filter(([r])=>hit(r)),sisa=luar.filter(([,x])=>x.jenis&&x.status!=='sudah ditelaah').length;
  if(luar.length)cards.push(`<div class="card jluar"><div class="bar" style="justify-content:space-between;margin:0"><h2>${ic('circle-dashed')}Di luar kertas kerja <span class="small">(${luar.length})</span></h2>${sisa?`<button class="btn" data-jall="1">${ic('list-checks')}Setujui ${sisa} yang tersisa</button>`:''}</div>
    <p class="small">Layanan di katalog ini yang tidak tercantum di kertas kerja. Jenisnya usulan Claude (perlu divalidasi); pilih jenisnya, atau hapus dari Katalog bila memang tidak dipakai.</p><div class="jlist">${lr.map(luarRow).join('')||'<p class="small">Tidak ada yang cocok.</p>'}</div></div>`);
  $('#jcols').innerHTML=cards.join('');
}
$('#jq').addEventListener('input',renderJenis);
$('#jcols').addEventListener('change',async e=>{const s=e.target.closest('[data-jset]');if(!s||!s.value)return;const r=K.find(x=>x.id_tetap===s.dataset.jset);
  await saveJenis({[r.id_tetap]:{jenis:s.value,status:'sudah ditelaah',catatan:jenisOf(r).alasan,diubah:today()}});toast(`${r.nama_pendek} → ${JENIS[s.value].pendek}`)});
$('#jcols').addEventListener('click',async e=>{const a=e.target.closest('[data-jok]'),b=e.target.closest('[data-jall]');
  if(a){const r=K.find(x=>x.id_tetap===a.dataset.jok),x=jenisOf(r);await saveJenis({[r.id_tetap]:{jenis:x.jenis,status:'sudah ditelaah',catatan:x.alasan,diubah:today()}});toast(r.nama_pendek+' disetujui')}
  if(b){const rs=JL().filter(r=>{const x=jenisOf(r);return x.sumber!=='kertas kerja'&&x.jenis&&x.status!=='sudah ditelaah'});
    confirmBox(`Setujui ${rs.length} usulan jenis layanan di luar kertas kerja?`,async()=>{const ch={};rs.forEach(r=>{const x=jenisOf(r);ch[r.id_tetap]={jenis:x.jenis,status:'sudah ditelaah',catatan:x.alasan,diubah:today()}});await saveJenis(ch);toast(rs.length+' layanan disetujui')},'Termasuk layanan bertanda "perlu keputusan". Anda tetap bisa mengubahnya nanti.','Ya, setujui')}});
$('#jexp').addEventListener('click',()=>exportText('klasifikasi_jenis_layanan_'+today()+'.csv',[['id_tetap','kode_mnemonik','nama_pendek','nama_resmi','kelompok','jenis_layanan','no_kertas_kerja','alasan','status'],...JL().map(r=>[r,jenisOf(r)]).sort((a,b)=>(a[1].sumber==='kertas kerja'?0:1)-(b[1].sumber==='kertas kerja'?0:1)||a[1].jenis.localeCompare(b[1].jenis)||(a[1].no||0)-(b[1].no||0)).map(([r,x])=>[r.id_tetap,r.kode_mnemonik,r.nama_pendek,r.nama_resmi_katalog,r.kelompok,x.jenis?JENIS[x.jenis].nama:'',x.no?JENIS[x.jenis].bab+'.'+x.no:'',x.alasan,x.status])].map(r=>r.map(csvCell).join(',')).join('\n'),'Klasifikasi'));

/* ====== boot ====== */
(async()=>{
  hydrate();
  try{loadKamus(await (await fetch('kamus.csv')).text())}catch{$('#klist').innerHTML='<p>Kamus layanan gagal dimuat.</p>'}
  try{builtin=await (await fetch('bpmn/index.json')).json();await Promise.all(builtin.map(async f=>(BUILT[f]=await (await fetch('bpmn/'+f)).text(),indexXml(f,BUILT[f],'bawaan'))))}catch{}
  cur.k=byKode['INF-HOST']?.id_tetap||null;
  renderAll();route();initStore();
})();
}
