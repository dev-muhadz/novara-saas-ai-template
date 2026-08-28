/* NOVARA — lightweight Vanilla JS. */
document.addEventListener("DOMContentLoaded",()=>{theme();mobileNav();billing();faq();forms();accessibilityPolish();seoPolish();motionPreferences();anchorOffsets()});

function theme(){
 const root=document.documentElement,b=document.querySelector("#themeToggle"),saved=localStorage.getItem("novara-theme");
 if(!b)return;
 if(saved==="light"||saved==="dark")root.dataset.theme=saved;
 const update=()=>{const dark=root.dataset.theme!=="light";b.textContent=dark?"☼":"☾";b.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");b.setAttribute("aria-pressed",String(!dark));b.title=dark?"Switch to light mode":"Switch to dark mode"};
 update();
 b.addEventListener("click",()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";localStorage.setItem("novara-theme",root.dataset.theme);update()});
}

function mobileNav(){
 const b=document.querySelector("#menuToggle"),n=document.querySelector("#mainNav");if(!b||!n)return;
 let lastFocused=null;
 const links=[...n.querySelectorAll("a")];
 const close=()=>{n.classList.remove("open");b.classList.remove("open");b.setAttribute("aria-expanded","false");b.setAttribute("aria-label","Open navigation");if(lastFocused?.isConnected)lastFocused.focus()};
 const open=()=>{lastFocused=document.activeElement;n.classList.add("open");b.classList.add("open");b.setAttribute("aria-expanded","true");b.setAttribute("aria-label","Close navigation");links[0]?.focus()};
 b.addEventListener("click",()=>n.classList.contains("open")?close():open());
 links.forEach(a=>a.addEventListener("click",close));
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&n.classList.contains("open")){e.preventDefault();close()}});
 n.addEventListener("keydown",e=>{if(e.key!=="Tab"||!n.classList.contains("open")||!links.length)return;const first=links[0],last=links[links.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
}

function billing(){
 const buttons=[...document.querySelectorAll("[data-bill]")],prices=[...document.querySelectorAll("[data-monthly]")];if(!buttons.length)return;
 buttons.forEach(b=>{b.setAttribute("aria-pressed",String(b.classList.contains("active")));b.addEventListener("click",()=>{const type=b.dataset.bill;buttons.forEach(x=>{const active=x===b;x.classList.toggle("active",active);x.setAttribute("aria-pressed",String(active))});prices.forEach(p=>{p.textContent=p.dataset[type];if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)p.animate([{opacity:.3,transform:"translateY(4px)"},{opacity:1,transform:"none"}],{duration:180})})})});
}

function faq(){
 const items=[...document.querySelectorAll(".faqitem")];
 items.forEach((item,index)=>{const button=item.querySelector("button"),panel=item.querySelector(":scope > div");if(!button||!panel)return;const panelId=panel.id||`faq-answer-${index+1}`;panel.id=panelId;button.setAttribute("aria-controls",panelId);const sync=()=>{const expanded=item.classList.contains("open");button.setAttribute("aria-expanded",String(expanded));panel.setAttribute("aria-hidden",String(!expanded))};sync();button.addEventListener("click",()=>{const open=!item.classList.contains("open");items.forEach(x=>{x.classList.remove("open");const q=x.querySelector("button"),p=x.querySelector(":scope > div");if(q&&p){q.setAttribute("aria-expanded","false");p.setAttribute("aria-hidden","true")}});if(open){item.classList.add("open");sync()}})});
}

function forms(){
 [["heroForm","heroNote","You're on the list — welcome to Novara."],["footerForm","footerNote","Thanks! We'll keep you posted."]].forEach(([id,note,msg])=>{const f=document.querySelector("#"+id),n=document.querySelector("#"+note);if(!f||!n)return;n.setAttribute("role","status");n.setAttribute("aria-live","polite");f.addEventListener("submit",e=>{e.preventDefault();if(!f.checkValidity()){f.reportValidity();return}n.textContent=msg;n.style.color="var(--green)";f.reset()})});
}

function accessibilityPolish(){
 const b=document.querySelector("#themeToggle");if(b){b.setAttribute("type","button");b.setAttribute("aria-pressed",String(document.documentElement.dataset.theme!=="light"))}
 document.querySelectorAll(".faqitem > button").forEach(button=>{button.setAttribute("type","button")});
}

function seoPolish(){
 const head=document.head,canonical=head.querySelector('link[rel="canonical"]')||document.createElement("link");canonical.rel="canonical";canonical.href=location.href.split("#")[0];if(!canonical.parentNode)head.appendChild(canonical);
 const description=head.querySelector('meta[name="description"]')?.content||"Novara — dark-mode-first SaaS and AI startup landing page template.";
 const setMeta=(property,content)=>{let el=head.querySelector(`meta[property="${property}"]`);if(!el){el=document.createElement("meta");el.setAttribute("property",property);head.appendChild(el)}el.content=content};
 const setNameMeta=(name,content)=>{let el=head.querySelector(`meta[name="${name}"]`);if(!el){el=document.createElement("meta");el.name=name;head.appendChild(el)}el.content=content};
 setMeta("og:type","website");setMeta("og:title",document.title);setMeta("og:description",description);setMeta("og:url",canonical.href);setNameMeta("twitter:card","summary");setNameMeta("twitter:title",document.title);setNameMeta("twitter:description",description);
}

function motionPreferences(){
 const style=document.createElement("style");style.textContent='@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto!important}*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}';document.head.appendChild(style);
}

function anchorOffsets(){
 const header=document.querySelector(".site-header");if(!header)return;
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",()=>{const id=a.getAttribute("href").slice(1),target=id&&document.getElementById(id);if(target)target.style.scrollMarginTop=`${header.offsetHeight+16}px`}));
}
