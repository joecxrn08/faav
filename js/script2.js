(function(){var i=document.getElementById("intro"),c=function(){i.classList.add("fuera")};i.querySelector("button").onclick=c})();
(function(){var n=document.querySelector("header nav"),x=0,hold=false,until=0,drag=null,moved=false,quiet=matchMedia("(prefers-reduced-motion: reduce)").matches;
function wait(){until=Date.now()+2000}
n.addEventListener("pointerdown",function(e){hold=true;moved=false;if(e.pointerType==="mouse")drag={x:e.clientX,s:n.scrollLeft}});
addEventListener("pointermove",function(e){if(drag){var d=e.clientX-drag.x;if(Math.abs(d)>5)moved=true;n.scrollLeft=drag.s-d}});
["pointerup","pointercancel"].forEach(function(t){addEventListener(t,function(){if(hold)wait();hold=false;drag=null})});
n.addEventListener("touchstart",function(){hold=true},{passive:true});n.addEventListener("touchend",function(){hold=false;wait()});
n.addEventListener("wheel",wait,{passive:true});n.addEventListener("dragstart",function(e){e.preventDefault()});
n.addEventListener("click",function(e){if(moved){e.preventDefault();moved=false}},true);
var dir=1;(function step(){var max=n.scrollWidth-n.clientWidth;if(!quiet){if(hold||Date.now()<until||max<2)x=n.scrollLeft;else{x+=.4*dir;if(x>=max){x=max;dir=-1}else if(x<=0){x=0;dir=1}n.scrollLeft=x}}requestAnimationFrame(step)})()})()