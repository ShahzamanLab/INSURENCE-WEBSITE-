
document.querySelectorAll(".acc").forEach(a=>{
  const items=[...a.querySelectorAll(".it")];
  items.forEach((it,i)=>{
    it.classList.toggle("on",i===0);
    const b=it.querySelector(".box");
    b.style.maxHeight=i===0?b.scrollHeight+"px":0;
  });
});
document.querySelectorAll(".acc-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const it=btn.closest(".it");
    const acc=btn.closest(".acc");
    const o=!it.classList.contains("on");
    acc.querySelectorAll(".it").forEach(x=>{
      x.classList.remove("on");
      x.querySelector(".box").style.maxHeight=0;
    });
    if(o){
      it.classList.add("on");
      const b=it.querySelector(".box");
      b.style.maxHeight=b.scrollHeight+"px";
    }
  });
});

const mob=document.getElementById("mob");
const bg=document.getElementById("bg");
bg.addEventListener("click",()=>{
  const open=mob.classList.toggle("open");
  bg.setAttribute("aria-expanded",String(open));
});
mob.addEventListener("click",()=>{
  mob.classList.remove("open");
  bg.setAttribute("aria-expanded","false");
});

const fit=()=>document.querySelectorAll(".acc .it.on .box").forEach(b=>b.style.maxHeight=b.scrollHeight+"px");
if(document.fonts)document.fonts.ready.then(fit);
window.addEventListener("resize",fit);

(() => {
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ob=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add("in");
        ob.unobserve(e.target);
      }
    });
  },{threshold:0.08});
  document.querySelectorAll(".rv").forEach(el=>ob.observe(el));

  if(!window.matchMedia("(hover: hover)").matches) return;
  document.querySelectorAll(".tilt-zone").forEach(zone=>{
    const el=zone.classList.contains("tilt-el")?zone:zone.querySelector(".tilt-el");
    const glare=zone.querySelector(".glare");
    const max=Number(zone.dataset.tilt||12);
    const base=zone.dataset.base||"";
    zone.addEventListener("pointermove",e=>{
      const r=zone.getBoundingClientRect();
      const px=(e.clientX-r.left)/r.width;
      const py=(e.clientY-r.top)/r.height;
      const rx=(0.5-py)*max;
      const ry=(px-0.5)*max;
      el.style.transform=`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
      if(glare) glare.style.background=`radial-gradient(circle at ${px*100}% ${py*100}%, rgba(255,255,255,.28), transparent 60%)`;
    });
    zone.addEventListener("pointerleave",()=>{
      el.style.transform=base;
    });
  });
})();

const cf=document.getElementById("contactForm");
if(cf){
  cf.addEventListener("submit",e=>{
    e.preventDefault();
    const msg=document.getElementById("formMsg");
    if(msg) msg.classList.add("show");
    cf.reset();
  });
}
