(function(){
var box=document.getElementById("ficha"),p={},actual;
document.querySelectorAll("#pilotos table").forEach(function(t,i){Array.prototype.slice.call(t.rows,1).forEach(function(r){var c=r.cells,k=c[0].textContent;
p[k]=p[k]||{n:c[1].textContent,r:c[2].textContent,b:c[3].textContent};p[k][i?"ivao":"vat"]=c[4].textContent;
[c[0],c[1]].forEach(function(td){var b=document.createElement("button");b.type="button";b.className="cod";b.textContent=td.textContent;b.onclick=function(){ver(k)};td.textContent="";td.appendChild(b)})})});
function el(tag,txt,padre){var e=document.createElement(tag);e.textContent=txt;(padre||box).appendChild(e);return e}
function link(txt,url){var a=el("a",txt,el("p",""));a.href=url;a.target="_blank";a.rel="noopener"}
function ok(id){return /^\d+$/.test(id||"")}
function ver(k){var d=p[k];actual=k;box.textContent="";box.hidden=false;
el("h3",k+" · "+d.n);el("p",d.r+" · "+d.b);
el("h3","VATSIM");
if(ok(d.vat)){link("Ver estadísticas en VATSIM","https://stats.vatsim.net/stats/"+d.vat)}else el("p","Sin CID cargado.");
el("h3","IVAO");
if(ok(d.ivao)){link("Ver estadísticas en IVAO","https://ivao.aero/Member.aspx?ID="+d.ivao)}else el("p","Sin VID cargado.");
var x=el("button","Cerrar");x.type="button";x.className="btn";x.onclick=function(){box.hidden=true};
box.focus({preventScroll:true});box.scrollIntoView({behavior:"smooth"})}
})()