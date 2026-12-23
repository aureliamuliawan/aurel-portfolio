(function(){
  if(!window.matchMedia("(hover:hover) and (pointer:fine)").matches)return;
  if(document.getElementById("cursor-aura"))return;
  const aura=document.createElement("div");
  aura.id="cursor-aura";
  aura.setAttribute("aria-hidden","true");
  document.body.appendChild(aura);
  let tx=-500,ty=-500,x=tx,y=ty,raf=0;
  const colors=["rgba(211,190,239,.24)","rgba(185,215,239,.22)","rgba(246,211,194,.24)","rgba(232,195,211,.22)"];
  const trails=[];
  function move(e){
    tx=e.clientX;ty=e.clientY;
    if(Math.random()>.48)return;
    const dot=document.createElement("i");
    dot.className="cursor-color-dot";
    dot.style.left=tx+"px";dot.style.top=ty+"px";
    dot.style.setProperty("--dot-color",colors[Math.floor(Math.random()*colors.length)]);
    dot.style.setProperty("--dot-size",(18+Math.random()*30)+"px");
    document.body.appendChild(dot);
    trails.push(dot);
    if(trails.length>15){trails.shift().remove()}
    dot.addEventListener("animationend",()=>{dot.remove();const i=trails.indexOf(dot);if(i>=0)trails.splice(i,1)},{once:true});
  }
  function frame(){
    x+=(tx-x)*.16;y+=(ty-y)*.16;
    aura.style.transform="translate3d("+(x-190)+"px,"+(y-190)+"px,0)";
    raf=requestAnimationFrame(frame);
  }
  window.addEventListener("pointermove",move,{passive:true});
  window.addEventListener("blur",()=>{tx=-500;ty=-500},{passive:true});
  frame();

  let lastDeckSparkle=0;
  window.addEventListener("pointermove",e=>{
    const card=e.target.closest&&e.target.closest(".deck-card");
    if(!card)return;
    const now=performance.now();
    if(now-lastDeckSparkle<115)return;
    lastDeckSparkle=now;
    const rect=card.getBoundingClientRect();
    const sparkle=document.createElement("span");
    sparkle.className="deck-hover-sparkle";
    sparkle.setAttribute("aria-hidden","true");
    sparkle.style.left=(e.clientX-rect.left)+"px";
    sparkle.style.top=(e.clientY-rect.top)+"px";
    sparkle.style.setProperty("--sparkle-size",(10+Math.random()*13)+"px");
    sparkle.style.setProperty("--sparkle-rotate",(Math.random()*45-22)+"deg");
    card.appendChild(sparkle);
    sparkle.addEventListener("animationend",()=>sparkle.remove(),{once:true});
  },{passive:true});

  // Smooth section reveals and page entrance motion.
  document.documentElement.classList.add("motion-page-ready");
  const revealTargets=document.querySelectorAll(
    "main > section, main > article, .about-panel, .feed-card, .pp-card, .category-card, .contact-panel, .focus-item, .gallery-section, .project"
  );
  if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const revealObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
    revealTargets.forEach((el,index)=>{
      el.classList.add("motion-reveal");
      el.style.setProperty("--reveal-delay",(index%4)*75+"ms");
      revealObserver.observe(el);
    });
  }

})();