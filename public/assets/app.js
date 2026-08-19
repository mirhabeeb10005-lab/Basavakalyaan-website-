
const pages = ["index.html","about.html","menu.html","contact.html"];
const current = location.pathname.split("/").pop() || "index.html";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-component]").forEach(el => renderComponent(el, el.dataset.component));
  initNav();
  initReveal();
  initLightbox();
  initBackTop();
  if (document.body.dataset.page === "menu") initMenu();
  if (document.body.dataset.page === "contact") initContact();
});

function renderComponent(el, component){
  if(component === "nav") el.outerHTML = `
    <header class="navbar"><div class="container nav-inner">
      <a class="brand" href="index.html"><span class="brand-mark">B</span><span class="brand-text">Basavakalyan Empire</span></a>
      <nav class="nav-links" aria-label="Primary navigation">
        <a href="index.html">Home</a><a href="about.html">About Us</a><a href="menu.html">Menu</a><a href="contact.html">Contact Us</a>
        <a class="btn primary" href="contact.html#reservation">Reserve a Table</a>
      </nav>
      <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">☰</button>
    </div></header>`;
  if(component === "footer") el.outerHTML = `
    <footer class="footer"><div class="container">
      <div class="footer-grid">
        <div><div class="brand"><span class="brand-mark">B</span><span class="brand-text">Basavakalyan Empire</span></div>
          <p style="margin-top:18px">A refined destination for royal Hyderabadi flavours, premium grills, kebabs and signature mutton dishes.</p>
          <a class="btn primary" href="contact.html#reservation">Reserve a Table</a>
        </div>
        <div><h3>Quick Links</h3><div class="footer-links"><a href="index.html">Home</a><a href="about.html">About Us</a><a href="menu.html">Menu</a><a href="contact.html">Contact Us</a></div></div>
        <div><h3>Visit</h3><div class="footer-links"><span>Road No. 5, Green Valley</span><span>Banjara Hills, Hyderabad</span><span>Telangana, India</span></div></div>
        <div><h3>Hours</h3><div class="footer-links"><span>Editable placeholder</span><span>Exact opening hours not provided</span><a href="contact.html">Contact for reservations</a></div></div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} Basavakalyan Empire. All rights reserved.</span><span>Luxury Hyderabadi Dining · Banjara Hills</span></div>
    </div></footer>`;
}

function initNav(){
  const nav=document.querySelector(".navbar"), toggle=document.querySelector(".menu-toggle"), links=document.querySelector(".nav-links");
  if(!nav)return;
  window.addEventListener("scroll",()=>nav.classList.toggle("scrolled",scrollY>30));
  document.querySelectorAll(".nav-links a").forEach(a=>{if(a.getAttribute("href")===current)a.classList.add("active")});
  toggle?.addEventListener("click",()=>{links.classList.toggle("open");toggle.setAttribute("aria-expanded",links.classList.contains("open"))});
}
function initReveal(){
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(x=>obs.observe(x));
}
function initLightbox(){
  const box=document.querySelector(".lightbox"); if(!box)return;
  document.querySelectorAll("[data-lightbox]").forEach(img=>img.addEventListener("click",()=>{box.querySelector("img").src=img.src;box.classList.add("open")}));
  box.addEventListener("click",e=>{if(e.target===box||e.target.matches("button"))box.classList.remove("open")});
}
function initBackTop(){
  const b=document.querySelector("#backTop"); if(!b)return;
  window.addEventListener("scroll",()=>b.style.opacity=scrollY>500?"1":"0");
  b.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
}
async function initMenu(){
  const res=await fetch("assets/menu.json"); const data=await res.json();
  const tabs=document.querySelector("#tabs"), grid=document.querySelector("#menuGrid"), search=document.querySelector("#menuSearch");
  let active=Object.keys(data)[0];
  Object.keys(data).forEach(cat=>{const b=document.createElement("button");b.className="tab";b.textContent=cat;b.dataset.cat=cat;b.onclick=()=>{active=cat;render()};tabs.appendChild(b)});
  function render(){
    [...tabs.children].forEach(b=>b.classList.toggle("active",b.dataset.cat===active));
    const q=(search.value||"").trim().toLowerCase();
    let items=data[active].filter(x=>x.toLowerCase().includes(q));
    if(q){ items=[]; Object.entries(data).forEach(([cat,arr])=>arr.filter(x=>x.toLowerCase().includes(q)).forEach(x=>items.push(`${cat}||${x}`))); }
    grid.innerHTML=items.map(item=>{
      const parts=item.split("||"), cat=parts.length===2?parts[0]:active, name=parts.length===2?parts[1]:parts[0];
      const featured=/mutton biryani|laham charsi|laham afgani|nalli|warqi kebab/i.test(name);
      return `<article class="menu-item"><div><strong>${name}</strong>${featured?'<div class="badge">Signature</div>':''}</div><small>${cat}</small></article>`;
    }).join("") || `<div class="notice" style="grid-column:1/-1">No dishes match your search.</div>`;
  }
  search.addEventListener("input",render); render();
}
function initContact(){
  const form=document.querySelector("#reservationForm"), msg=document.querySelector("#formMessage");
  form?.addEventListener("submit",e=>{e.preventDefault();msg.textContent="Thank you. Your enquiry has been captured in this demo. Connect this form to your preferred booking/email service before launch.";msg.className="notice";form.reset()});
}
