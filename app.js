const KEY="upSetuDemoReportsV1";
let coords=null;
const $=id=>document.getElementById(id);
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return []}};
const save=data=>localStorage.setItem(KEY,JSON.stringify(data));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const id=()=> "DEMO-"+Date.now().toString().slice(-8);
function switchView(view){$("citizenView").classList.toggle("hidden",view!=="citizen");$("adminView").classList.toggle("hidden",view!=="admin");document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.view===view));render()}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.view)));
$("locationBtn").addEventListener("click",()=>{
  const status=$("locationStatus");
  if(!navigator.geolocation){status.textContent="इस ब्राउज़र में लोकेशन उपलब्ध नहीं";return}
  status.textContent="लोकेशन प्राप्त की जा रही है…";
  navigator.geolocation.getCurrentPosition(p=>{coords={lat:p.coords.latitude,lng:p.coords.longitude};status.textContent="लोकेशन जुड़ गई (सटीक निर्देशांक निजी रखे जाएंगे)";},()=>status.textContent="लोकेशन नहीं मिली। आप बिना लोकेशन भी डेमो सेव कर सकते हैं।",{enableHighAccuracy:false,timeout:10000});
});
$("reportForm").addEventListener("submit",e=>{
  e.preventDefault();
  const file=$("photo").files[0];
  if(file && file.size>3*1024*1024){$("formMessage").textContent="डेमो में 3 MB से छोटी फोटो चुनें।";return}
  const item={id:id(),category:$("category").value,description:$("description").value.trim(),district:$("district").value.trim(),area:$("area").value.trim(),contact:$("contact").value.trim(),coords,photoName:file?file.name:"",status:"प्राप्त",created:new Date().toISOString()};
  const data=load();data.unshift(item);save(data);
  $("formMessage").textContent="डेमो शिकायत सेव हो गई। संदर्भ: "+item.id+" — यह सरकारी शिकायत संख्या नहीं है।";
  e.target.reset();$("district").value="लखीमपुर खीरी";$("area").value="गोला गोकर्णनाथ";coords=null;$("locationStatus").textContent="लोकेशन अभी नहीं जोड़ी गई";render();
});
function card(r,admin=false){
  const div=document.createElement("article");div.className="report";
  div.innerHTML=`<div class="report-top"><div><h3>${esc(r.category)}</h3><div class="meta">${esc(r.id)} · ${new Date(r.created).toLocaleString("hi-IN")}</div></div><span class="status">${esc(r.status)}</span></div><p>${esc(r.description)}</p><div class="meta">${esc(r.district)} · ${esc(r.area)}${r.photoName?" · फोटो चुनी: "+esc(r.photoName):""}${r.coords?" · लोकेशन जुड़ी":""}</div>${admin?`<div class="report-actions"><select aria-label="स्थिति बदलें" data-id="${esc(r.id)}"><option ${r.status==="प्राप्त"?"selected":""}>प्राप्त</option><option ${r.status==="जांच में"?"selected":""}>जांच में</option><option ${r.status==="कार्रवाई में"?"selected":""}>कार्रवाई में</option><option ${r.status==="समाधान सत्यापित"?"selected":""}>समाधान सत्यापित</option></select><span class="meta">स्थिति अपडेट केवल डेमो रिकॉर्ड में होगा।</span></div>`:""}`;
  return div;
}
function render(){
  const data=load();$("citizenReports").innerHTML="";$("adminReports").innerHTML="";
  if(!data.length){$("citizenReports").innerHTML='<div class="empty">अभी कोई डेमो शिकायत नहीं है। पहली रिपोर्ट दर्ज करें।</div>';$("adminReports").innerHTML='<div class="empty">अभी कोई रिकॉर्ड नहीं है।</div>'}
  data.slice(0,8).forEach(r=>$("citizenReports").append(card(r)));
  const filter=$("statusFilter").value;
  const filtered=data.filter(r=>filter==="all"||r.status===filter);
  filtered.forEach(r=>$("adminReports").append(card(r,true)));
  $("totalCount").textContent=data.length;
  $("pendingCount").textContent=data.filter(r=>r.status!=="समाधान सत्यापित").length;
  $("resolvedCount").textContent=data.filter(r=>r.status==="समाधान सत्यापित").length;
  $("adminReports").querySelectorAll("select[data-id]").forEach(sel=>sel.addEventListener("change",()=>{const rows=load();const x=rows.find(z=>z.id===sel.dataset.id);if(x){x.status=sel.value;save(rows);render()}}));
}
$("statusFilter").addEventListener("change",render);$("refreshBtn").addEventListener("click",render);
$("clearDemoBtn").addEventListener("click",()=>{if(confirm("क्या सभी स्थानीय डेमो रिकॉर्ड हटाने हैं?")){localStorage.removeItem(KEY);render()}});
$("exportBtn").addEventListener("click",()=>{
 const rows=load();const head=["ID","Category","Description","District","Area","Status","Created"];
 const csv=[head,...rows.map(r=>[r.id,r.category,r.description,r.district,r.area,r.status,r.created])].map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\n");
 const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="up-setu-demo-reports.csv";a.click();URL.revokeObjectURL(a.href);
});
let deferredPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").classList.remove("hidden")});
$("installBtn").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installBtn").classList.add("hidden")});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
render();