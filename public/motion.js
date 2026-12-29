const get=s=>document.querySelector(s),samples=document.querySelectorAll('i'),pad=get('button'),drag=get('input');
let frame=0,held=false;
function trace(d){
 let x=1,v=0,out=[1];
 for(let i=1;i<=960;i++){v+=(-100*x-d*v)/480;x+=v/480;if(i%4===0)out.push(x)}
 return out
}
function draw(i,x){samples[i].style.transform='scale('+(1+.19*x)+','+(1-.58*x)+')'}
function press(){if(held)return;cancelAnimationFrame(frame);held=true;pad.textContent='Release';for(let i of [0,1])draw(i,1)}
function release(){
 if(!held)return;held=false;pad.textContent='Hold to press';const runs=[trace(38),trace(+drag.value)],start=performance.now();
 function render(now){
  const n=Math.min(240,Math.max(0,Math.round(.12*(now-start))));
  runs.forEach((run,i)=>{draw(i,run[n]);get(i?'#b':'#a').setAttribute('points',run.slice(0,n+1).map((x,j)=>(5+640*j/240)+','+(55+63*x)).join(' '))});
  if(n<240)frame=requestAnimationFrame(render);
  else{draw(0,0);draw(1,0);get('#note').textContent=+drag.value<20?'The spring overshoots. Try adding drag.':+drag.value===20?'Critical damping. The fastest return without overshoot in this model.':'No overshoot. Try reducing the drag one step at a time.'}
 }
 render(matchMedia('(prefers-reduced-motion: reduce)').matches?start+2001:start)
}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);press()};pad.onpointerup=pad.onpointercancel=pad.onblur=release;
pad.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();press()}};
pad.onkeyup=e=>{if([' ','Enter'].includes(e.key))release()};
pad.onclick=e=>{if(e.detail===0&&!held){press();release()}};
drag.oninput=()=>{get('output').value=drag.value;press();release()};drag.oninput();
