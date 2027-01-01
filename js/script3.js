(function(){var box=document.getElementById("mapa"),est=document.getElementById("estado"),ul=document.getElementById("lista");
if(!window.L){est.textContent="No se pudo cargar el mapa. Revisá la conexión.";return}
var map=L.map(box).setView([-38,-63],4),capa=L.layerGroup().addTo(map);
// Capas del mapa. Pegá tu clave de Google Maps entre las comillas:
var CLAVE_GOOGLE="";
function esri(n){return L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/"+n+"/MapServer/tile/{z}/{y}/{x}",{attribution:"Tiles © Esri",maxZoom:19})}
var oscuro=L.tileLayer("https://wms.ign.gob.ar/geoserver/gwc/service/tms/1.0.0/argenmap_oscuro@EPSG%3A3857@png/{z}/{x}/{-y}.png",{attribution:"Argenmap © Instituto Geográfico Nacional",minZoom:3,maxZoom:18});
var base={"Satélite":esri("World_Imagery"),"Calles":esri("World_Street_Map"),"Relieve":esri("World_Topo_Map"),"Oscuro":oscuro};
base["Satélite"].addTo(map);var control=L.control.layers(base).addTo(map),actuales=base;
function usar(capas){Object.keys(actuales).forEach(function(k){map.removeLayer(actuales[k])});control.remove();actuales=capas;capas["Satélite"].addTo(map);control=L.control.layers(capas).addTo(map)}
function cargar(src,ok){var t=document.createElement("script");t.src=src;t.onload=ok;document.head.appendChild(t)}
if(CLAVE_GOOGLE){window.gm_authFailure=function(){usar(base)};
cargar("https://maps.googleapis.com/maps/api/js?key="+CLAVE_GOOGLE,function(){cargar("https://cdn.jsdelivr.net/npm/leaflet.gridlayer.googlemutant@0.14.1/dist/Leaflet.GoogleMutant.js",function(){
function g(t){return L.gridLayer.googleMutant({type:t,maxZoom:20})}
usar({"Satélite":g("satellite"),"Híbrido":g("hybrid"),"Mapa":g("roadmap"),"Relieve":g("terrain"),"Oscuro":oscuro})})})}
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
var m=L.marker([v.lat,v.lon],{icon:L.divIcon({className:"",iconSize:[28,28],html:'<div style="font-size:26px;line-height:28px;color:#8fd0ff;text-shadow:0 0 4px #000;transform:rotate('+(Number(v.hdg||0)-90)+'deg)">✈\uFE0E</div>'})}).bindPopup(el).addTo(capa);m.getPopup().options.className="tag";m.getPopup().options.minWidth=20;aviones.push({m:m,v:v,t:Date.now()});
var li=document.createElement("li");li.textContent=txt;ul.appendChild(li)});
est.textContent=mal.length===2?"No se pudo consultar VATSIM ni IVAO.":(all.length?all.length+" en vuelo":"No hay pilotos FAAV en vuelo ahora")+(mal.length?" · sin datos de "+mal[0]:"")+" · "+new Date().toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})})}
upd();setInterval(upd,15000);setInterval(mover,1000)})()