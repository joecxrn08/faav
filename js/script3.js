var SIL=(function(){
function half(p){var r=p.map(function(q){return(50+q[0])+","+q[1]}),l=p.slice().reverse().map(function(q){return(50-q[0])+","+q[1]});return'<polygon points="'+r.concat(l).join(" ")+'"/>'}
function rect(x,y,w,h){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(w,h)/2+'"/>'}
function par(dx,y,w,h){return rect(50-dx-w/2,y,w,h)+rect(50+dx-w/2,y,w,h)}
function helices(dx,y,l){return par(dx,y,l,2.5)}
function heli(b,n,tandem){var s=rect(50-b,22,2*b,38)+rect(47.5,55,5,36)+rect(39,85,22,4);for(var i=0;i<n;i++)s+='<rect x="8" y="38" width="84" height="3.5" transform="rotate('+(30+i*180/n)+' 50 40)"/>';return s}
var F={
jet:half([[0,6],[5,16],[5,40],[44,62],[44,68],[5,60],[4,80],[18,90],[18,94],[0,90]]),
b737:half([[0,3],[5,9],[6,38],[47,62],[47,67],[20,59],[6,58],[5,80],[20,91],[20,96],[0,91]])+par(17,38,8,17),
b707:half([[0,2],[4,8],[5,36],[47,70],[46,74],[5,56],[4,80],[19,92],[18,96],[0,91]])+par(15,40,6,13)+par(30,52,6,13),
c130:half([[0,8],[6,13],[8,24],[8,38],[48,41],[48,49],[8,52],[6,76],[23,83],[23,90],[3,89],[0,94]])+par(16,29,6,14)+par(30,31,6,14)+helices(16,28,13)+helices(30,30,13),
dhc6:half([[0,12],[5,18],[5,35],[48,36],[48,48],[5,48],[3,78],[20,80],[20,89],[0,90]])+par(17,27,7,16)+helices(17,25,18),
bimotor:half([[0,7],[5,17],[5,40],[46,45],[46,52],[5,54],[3,78],[19,85],[19,91],[0,90]])+par(17,32,7,22)+helices(17,31,18),
tex2:half([[0,9],[5,18],[6,38],[45,48],[45,57],[6,57],[3,77],[20,82],[20,89],[0,91]])+rect(35,9,30,3),
t34:half([[0,14],[5,21],[6,38],[44,44],[44,54],[6,57],[3,76],[18,80],[18,87],[0,88]])+rect(37,14,26,3),
pampa:half([[0,4],[3,14],[5,26],[9,30],[9,42],[46,52],[46,59],[8,56],[6,78],[21,86],[21,92],[4,89],[0,94]]),
pucara:half([[0,5],[4,14],[4,40],[47,45],[47,54],[4,55],[3,78],[20,82],[20,89],[0,90]])+par(15,28,8,32)+helices(15,27,20),
a4:half([[0,3],[4,14],[8,30],[8,38],[36,70],[33,73],[7,68],[5,81],[17,89],[16,93],[0,91]]),
mirage:half([[0,2],[2,18],[6,34],[7,44],[40,80],[40,85],[6,84],[5,93],[0,95]]),
f16:half([[0,3],[3,14],[4,28],[11,42],[36,59],[36,48],[39,48],[39,70],[10,69],[9,76],[22,86],[22,91],[5,89],[4,95],[0,95]]),
lear:half([[0,4],[4,14],[4,44],[40,56],[40,62],[4,58],[3,82],[18,90],[18,94],[0,91]])+par(9,59,6,18)+par(41,50,5,17),
f28:half([[0,4],[5,12],[5,42],[44,61],[44,66],[5,61],[5,85],[22,94],[22,97],[0,94]])+par(10,64,8,18),
ligero:half([[0,16],[5,22],[5,32],[47,33],[47,45],[5,46],[2,78],[18,79],[18,87],[0,88]])+rect(38,15,24,3),
helo:heli(8,2),
ch47:rect(41,15,18,70)+[25,75].map(function(y){return[20,80,140].map(function(a){return'<rect x="24" y="'+(y-1.5)+'" width="52" height="3" transform="rotate('+a+' 50 '+y+')"/>'}).join("")}).join("")};
var T=[["c130",/^(C130|C30J|L100|KC13)/],["b737",/^(B73|B38M|B39M|A31|A32|A20N)/],["b707",/^(B70|K35|KC135|C135|E3)/],["dhc6",/^DHC6/],["tex2",/^(TEX2|T6|AT6|PC9|PC21|TUCA|EMB3|E314)/],["t34",/^(T34|B45|G115|G120|G12T|BE36)/],["pampa",/^(IA63|IA-63|PAMP|M346|L39|AJET)/],["pucara",/^(IA58|IA-58|PUCA)/],["a4",/^(A4|A4AR)$/],["mirage",/^(MIR|M5|MRF|KFIR|DAGR)/],["f16",/^F16/],["lear",/^(LJ|C25|C5|C6|GLF|FA[0-9]|E55P|H25)/],["f28",/^(F28|F70|F100)/],["bimotor",/^(F27|F50|SF34|SB20|E120|BE[0-9]|B350|DH8|AT4|AT7|SW|PA31|PA34|C212|CN35|C295|DC3)/],["ligero",/^(C1[5-9]|C20|C21|PA1|PA2|PA3|PA4|P28|SR2|DA4)/],["ch47",/^(H47|CH47)/],["helo",/^(H[0-9]|UH|B06|B0[0-9]|B21|B41|B42|S61|S70|S76|MI[0-9]|GAZL|LAMA|ALO|AS[0-9]|EC[0-9]|A109|A139|BK17|R22|R44|R66)/]];
function tipo(c){c=(c||"").toUpperCase().split("/")[0].trim();for(var i=0;i<T.length;i++)if(T[i][1].test(c))return T[i][0];return"jet"}
function icono(c,hdg){return'<svg viewBox="0 0 100 100" width="36" height="36" style="display:block;overflow:visible;transform:rotate('+Number(hdg||0)+'deg);filter:drop-shadow(0 0 2px #000)" fill="#8fd0ff">'+F[tipo(c)]+'</svg>'}
return{icono:icono,tipo:tipo,formas:F}})();
(function(){var box=document.getElementById("mapa"),est=document.getElementById("estado"),ul=document.getElementById("lista");
if(!window.L){est.textContent="No se pudo cargar el mapa. Revisá la conexión.";return}
var map=L.map(box).setView([-38,-63],4),capa=L.layerGroup().addTo(map);
L.tileLayer("https://wms.ign.gob.ar/geoserver/gwc/service/tms/1.0.0/argenmap_oscuro@EPSG%3A3857@png/{z}/{x}/{-y}.png",{attribution:"Argenmap © Instituto Geográfico Nacional",minZoom:3,maxZoom:18}).addTo(map);
new ResizeObserver(function(){map.invalidateSize()}).observe(box);
function es(r){return (r||"").replace(/\s/g,"").toUpperCase().indexOf("FAAV.COM.AR")>-1}
function get(u){return fetch(u,{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function vat(){return get("https://data.vatsim.net/v3/vatsim-data.json").then(function(d){return d.pilots.filter(function(x){return x.flight_plan&&es(x.flight_plan.remarks)}).map(function(x){var f=x.flight_plan;return{red:"VATSIM",cs:x.callsign,lat:x.latitude,lon:x.longitude,alt:x.altitude,gs:x.groundspeed,hdg:x.heading,ruta:(f.departure||"?")+" → "+(f.arrival||"?"),av:f.aircraft_short||""}})})}
function ivao(){return get("https://api.ivao.aero/v2/tracker/whazzup").then(function(d){return d.clients.pilots.filter(function(x){return x.flightPlan&&x.lastTrack&&es(x.flightPlan.remarks)}).map(function(x){var f=x.flightPlan,t=x.lastTrack;return{red:"IVAO",cs:x.callsign,lat:t.latitude,lon:t.longitude,alt:t.altitude,gs:t.groundSpeed,hdg:t.heading,ruta:(f.departureId||"?")+" → "+(f.arrivalId||"?"),av:f.aircraftId||""}})})}
var aviones=[];
function mover(){aviones.forEach(function(a){var seg=Math.min((Date.now()-a.t)/1000,30),d=a.v.gs*0.514444*seg,h=a.v.hdg*Math.PI/180;
a.m.setLatLng([a.v.lat+d*Math.cos(h)/111320,a.v.lon+d*Math.sin(h)/(111320*Math.cos(a.v.lat*Math.PI/180))])})}
function upd(){Promise.allSettled([vat(),ivao()]).then(function(r){var all=[],mal=[];r.forEach(function(x,k){if(x.status==="fulfilled")all=all.concat(x.value);else mal.push(["VATSIM","IVAO"][k])});
capa.clearLayers();aviones=[];ul.textContent="";all.forEach(function(v){var txt=v.cs+" · "+v.red+" · "+v.ruta+" "+v.av+" · "+v.alt+" ft · "+v.gs+" kt";
var el=document.createElement("div");[["cs",v.cs+" · "+v.red],["rt",v.ruta+(v.av?" · "+v.av:"")],["dt",v.alt+" ft · "+v.gs+" kt"]].forEach(function(q){var d=document.createElement("div");d.className=q[0];d.textContent=q[1];el.appendChild(d)});
var m=L.marker([v.lat,v.lon],{icon:L.divIcon({className:"",iconSize:[36,36],html:SIL.icono(v.av,v.hdg)})}).bindPopup(el).addTo(capa);m.getPopup().options.className="tag";m.getPopup().options.minWidth=20;aviones.push({m:m,v:v,t:Date.now()});
var li=document.createElement("li");li.textContent=txt;ul.appendChild(li)});
est.textContent=mal.length===2?"No se pudo consultar VATSIM ni IVAO.":(all.length?all.length+" en vuelo":"No hay pilotos FAAV en vuelo ahora")+(mal.length?" · sin datos de "+mal[0]:"")+" · "+new Date().toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})})}
upd();setInterval(upd,15000);setInterval(mover,1000)})()