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

  // Card-only twinkles: fixed random positions, never attached to the cursor.
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    document.querySelectorAll("#portfolio-decks .category-card, .deck-stage .deck-card").forEach(card=>{
      card.addEventListener("pointerenter",()=>{
        if(card.dataset.glintsRunning==="1")return;
        card.dataset.glintsRunning="1";
        const symbols=["✦","✧","✧","✦"];
        for(let n=0;n<4;n++){
          const glint=document.createElement("span");
          glint.className="deck-glint-star";
          glint.setAttribute("aria-hidden","true");
          glint.textContent=symbols[n];
          glint.style.left=(14+Math.random()*72)+"%";
          glint.style.top=(14+Math.random()*72)+"%";
          glint.style.setProperty("--glint-delay",(Math.random()*.38)+"s");
          glint.style.setProperty("--glint-size",(12+Math.random()*10)+"px");
          card.appendChild(glint);
          glint.addEventListener("animationend",()=>glint.remove(),{once:true});
        }
        window.setTimeout(()=>{card.dataset.glintsRunning="0"},1100);
      });
    });
  }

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