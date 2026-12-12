const views = ["dashboard","practice","mock","progress"];
const labels = {dashboard:"Dashboard",practice:"Practice",mock:"Mock tests",progress:"My progress"};
const sidebar = document.getElementById("sidebar");
const crumb = document.getElementById("crumb");
function showView(id, updateHash = true){
  if(!views.includes(id)) return;
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===id));
  crumb.textContent=labels[id];
  if(updateHash && location.hash !== "#"+id) location.hash=id;
  sidebar.classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
document.querySelectorAll(".skill-row").forEach(b=>b.addEventListener("click",()=>{
  showView("practice"); setFilter(b.dataset.skill);
}));
const filters=document.querySelectorAll(".filter");
function setFilter(category){
  filters.forEach(f=>f.classList.toggle("active",f.dataset.filter===category));
  document.querySelectorAll(".practice-card").forEach(card=>{
    card.style.display=(category==="All"||card.dataset.category===category)?"flex":"none";
  });
}
filters.forEach(f=>f.addEventListener("click",()=>setFilter(f.dataset.filter)));
const modal=document.getElementById("modal");
const modalTitle=document.getElementById("modalTitle");
const modalText=document.getElementById("modalText");
function openModal(title,description){
  modalTitle.textContent=title;
  modalText.textContent=description;
  modal.classList.add("show");modal.setAttribute("aria-hidden","false");
}
function closeModal(){modal.classList.remove("show");modal.setAttribute("aria-hidden","true")}
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("modalOkay").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.querySelectorAll(".start-task").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.task,"This practice activity is ready for its questions, answer input and feedback to be added. Your selection is saved only for this preview.")));
document.querySelectorAll(".mock-start").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.mock,"Test setup is the next step. The frontend is ready to connect to timed questions, navigation and a results screen.")));
document.getElementById("planBtn").addEventListener("click",()=>openModal("A simple study plan","Try setting a small daily goal: spend 15 minutes on one skill, review what you found difficult, and return tomorrow. Personal study plans can be added later."));
document.getElementById("menuBtn").addEventListener("click",()=>sidebar.classList.toggle("open"));
const today=document.getElementById("today");
today.textContent=new Intl.DateTimeFormat(undefined,{weekday:"short",month:"short",day:"numeric"}).format(new Date());
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

function syncView(){
  const id=location.hash.slice(1);
  showView(views.includes(id)?id:"dashboard",false);
}
window.addEventListener("hashchange",syncView);
syncView();
document.querySelector(".profile-mini").addEventListener("click",()=>openModal("Guest profile","You are browsing as a guest. Google sign-in and personal profiles will be added in the next version."));
document.querySelector(".icon-button").addEventListener("click",()=>openModal("Notifications","No notifications in this preview."));
document.querySelector(".more-btn").addEventListener("click",()=>{showView("practice");setFilter("All");});
const palettes = {lavender:['Lavender Dream','#7959d5','#b9a6f0'],ocean:['Ocean Mist','#287bc4','#8acde9'],matcha:['Matcha Garden','#527b49','#b6c99a'],peach:['Peach Blossom','#c66c57','#f3b5a0']};
function readPref(key,fallback){try{return localStorage.getItem('fluent-'+key)||fallback}catch{return fallback}}
function savePref(key,value){try{localStorage.setItem('fluent-'+key,value)}catch{}}
let palette=readPref('palette','lavender'), mode=readPref('mode','light');
if(!Object.hasOwn(palettes,palette))palette='lavender';if(!['light','dark'].includes(mode))mode='light';
const themes=document.getElementById('themes');
for(const [key,[name,a,b]] of Object.entries(palettes)){const button=document.createElement('button');button.type='button';button.className='theme-choice';button.dataset.palette=key;button.innerHTML=`<span class="swatches"><i style="background:${a}"></i><i style="background:${b}"></i></span><strong>${name}</strong>`;button.onclick=()=>{palette=key;applyTheme()};themes.append(button)}
function applyTheme(){document.documentElement.dataset.palette=palette;document.documentElement.dataset.mode=mode;savePref('palette',palette);savePref('mode',mode);document.querySelectorAll('[data-palette],button[data-mode]').forEach(b=>{if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',String(b.dataset.palette===palette||b.dataset.mode===mode))})}
document.querySelectorAll('button[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;applyTheme()});applyTheme();
const target=document.getElementById('target'),exam=document.getElementById('exam');target.value=readPref('target','79');exam.value=readPref('exam','');
function renderGoals(){const score=Number(target.value);document.getElementById('targetDisplay').textContent=score;const pct=Math.round(score/90*100);document.getElementById('targetPercent').textContent=pct+'%';document.querySelector('.score-ring').style.background=`conic-gradient(var(--accent) ${pct}%,var(--soft) 0)`;const now=new Date();const days=exam.value?Math.round((Date.parse(exam.value)-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/86400000):null;document.getElementById('countdown').textContent=days===null?'Set your exam date':days<0?'Your exam date has passed':days===0?'Exam day is here!':`${days} days until your exam`}
document.getElementById('goals').onsubmit=e=>{e.preventDefault();savePref('target',target.value);savePref('exam',exam.value);renderGoals();document.getElementById("goalStatus").textContent="Goals saved ✓"};renderGoals();

 document.querySelector(".top-avatar").onclick=()=>document.querySelector(".profile-mini").click();
 document.getElementById("editGoals").onclick=()=>{sidebar.classList.add("open");target.focus();target.scrollIntoView({block:"nearest"});};
