(function(){
  if(document.getElementById("snow-canvas"))return;
  const c=document.createElement("canvas");c.id="snow-canvas";c.setAttribute("aria-hidden","true");document.body.appendChild(c);
  const x=c.getContext("2d");let w=0,h=0,d=1,fs=[];const p={x:-9999,y:-9999,on:false};
  function flake(init){return{x:Math.random()*w,y:init?Math.random()*h:-8,r:1+Math.random()*2.7,v:.45+Math.random()*1.15,dr:(Math.random()-.5)*.55,a:.5+Math.random()*.45,s:Math.random()*6.28}}
  function size(){d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;c.style.width=w+"px";c.style.height=h+"px";x.setTransform(d,0,0,d,0,0);fs=Array.from({length:Math.min(125,Math.floor(w/9))},()=>flake(true))}
  addEventListener("resize",size,{passive:true});addEventListener("pointermove",e=>{p.x=e.clientX;p.y=e.clientY;p.on=true},{passive:true});addEventListener("pointerleave",()=>p.on=false);
  function bank(){x.beginPath();x.moveTo(0,h);for(let a=0;a<=w+8;a+=8){const edge=Math.min(a,w-a),ht=Math.min(28,Math.max(3,edge*.16))+Math.sin(a*.018)*3+Math.sin(a*.047)*1.8;x.lineTo(a,h-ht)}x.lineTo(w,h);x.closePath();x.fillStyle="rgba(255,255,255,.88)";x.fill();x.fillStyle="rgba(255,255,255,.35)";x.fillRect(0,h-2,w,2)}
  function draw(){x.clearRect(0,0,w,h);for(const f of fs){f.s+=.012;f.x+=f.dr+Math.sin(f.s)*.28;f.y+=f.v;if(p.on){const dx=f.x-p.x,dy=f.y-p.y,dist=Math.hypot(dx,dy);if(dist<95&&dist>0){const k=(95-dist)/95;f.x+=dx/dist*k*4.2;f.y+=dy/dist*k*2.8}}if(f.y>h-8){f.y=-6;f.x=Math.random()*w}if(f.x<-8)f.x=w+8;if(f.x>w+8)f.x=-8;x.beginPath();x.arc(f.x,f.y,f.r,0,Math.PI*2);x.fillStyle="rgba(255,255,255,"+f.a+")";x.shadowColor="white";x.shadowBlur=5;x.fill()}x.shadowBlur=0;bank();requestAnimationFrame(draw)}
  size();draw();
})();