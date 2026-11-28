// تنقّل بسيط بين الصفحات من القايمة الجانبية
const buttons=document.querySelectorAll(".menu button");
const views=document.querySelectorAll(".view");
function show(id){
  if(!document.getElementById(id))id="projects";
  views.forEach(v=>v.classList.toggle("on",v.id===id));
  buttons.forEach(b=>b.classList.toggle("on",b.dataset.view===id||(id==="project"&&b.dataset.view==="projects")));
  if(location.hash!=="#"+id)history.replaceState(null,"","#"+id);
  window.scrollTo({top:0});
}
buttons.forEach(b=>b.onclick=()=>show(b.dataset.view));
document.getElementById("openProject").onclick=()=>show("project");
document.getElementById("backProjects").onclick=()=>show("projects");
show(location.hash.slice(1)||"projects");