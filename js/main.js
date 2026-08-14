/* NOVARA — lightweight Vanilla JS. */
document.addEventListener("DOMContentLoaded",()=>{theme();mobileNav();billing();faq();forms()});

function theme(){
 const root=document.documentElement, b=document.querySelector("#themeToggle"), saved=localStorage.getItem("novara-theme");
 if(saved==="light"||saved==="dark")root.dataset.theme=saved;
 const update=()=>{const dark=root.dataset.theme!=="light";b.textContent=dark?"☼":"☾";b.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode")};
 update(); b?.addEventListener("click",()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";localStorage.setItem("novara-theme",root.dataset.theme);update()});
}
function mobileNav(){
 const b=document.querySelector("#menuToggle"),n=document.querySelector("#mainNav");if(!b||!n)return;
 b.addEventListener("click",()=>{const open=n.classList.toggle("open");b.classList.toggle("open",open);b.setAttribute("aria-expanded",open)});
 n.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{n.classList.remove("open");b.classList.remove("open");b.setAttribute("aria-expanded","false")}));
}
function billing(){
 const buttons=[...document.querySelectorAll("[data-bill]")], prices=[...document.querySelectorAll("[data-monthly]")];if(!buttons.length)return;
 buttons.forEach(b=>b.addEventListener("click",()=>{const type=b.dataset.bill;buttons.forEach(x=>x.classList.toggle("active",x===b));prices.forEach(p=>{p.textContent=p.dataset[type];p.animate([{opacity:.3,transform:"translateY(4px)"},{opacity:1,transform:"none"}],{duration:180})})}));
}
function faq(){
 const items=[...document.querySelectorAll(".faqitem")];items.forEach(item=>item.querySelector("button")?.addEventListener("click",()=>{const open=!item.classList.contains("open");items.forEach(x=>{x.classList.remove("open");x.querySelector("button")?.setAttribute("aria-expanded","false")});if(open){item.classList.add("open");item.querySelector("button").setAttribute("aria-expanded","true")}}));
}
function forms(){
 [["heroForm","heroNote","You're on the list — welcome to Novara."],["footerForm","footerNote","Thanks! We'll keep you posted."]].forEach(([id,note,msg])=>{const f=document.querySelector("#"+id),n=document.querySelector("#"+note);if(!f||!n)return;f.addEventListener("submit",e=>{e.preventDefault();if(!f.checkValidity()){f.reportValidity();return}n.textContent=msg;n.style.color="var(--green)";f.reset()})});
}
