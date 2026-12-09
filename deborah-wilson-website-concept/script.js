const slides = [...document.querySelectorAll(".slide")];
const count = document.querySelector(".slide-count");
let current = 0;
function showSlide(index){
  current = (index + slides.length) % slides.length;
  slides.forEach((slide,i)=>slide.classList.toggle("active",i===current));
  count.innerHTML = `${String(current+1).padStart(2,"0")} <i>/</i> ${String(slides.length).padStart(2,"0")}`;
}
document.querySelector(".next").addEventListener("click",()=>showSlide(current+1));
document.querySelector(".prev").addEventListener("click",()=>showSlide(current-1));
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click",()=>{
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(open));
  toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  toggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded","false");
  toggle.textContent="☰";
}));
