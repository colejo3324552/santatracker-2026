import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const LAUNCH_UTC=Date.UTC(2026,11,24,10,0,0);
const stops=[
{name:"Kiritimati, Kiribati",detail:"The first stop • UTC+14",lat:1.8721,lng:-157.4278,gifts:120000},
{name:"Samoa",detail:"South Pacific",lat:-13.759,lng:-172.1046,gifts:180000},
{name:"Auckland, New Zealand",detail:"New Zealand",lat:-36.8509,lng:174.7645,gifts:420000},
{name:"Sydney, Australia",detail:"Australia",lat:-33.8688,lng:151.2093,gifts:950000},
{name:"Tokyo, Japan",detail:"East Asia",lat:35.6762,lng:139.6503,gifts:1600000},
{name:"Singapore",detail:"Southeast Asia",lat:1.3521,lng:103.8198,gifts:2100000},
{name:"New Delhi, India",detail:"South Asia",lat:28.6139,lng:77.209,gifts:2900000},
{name:"Dubai, UAE",detail:"Middle East",lat:25.2048,lng:55.2708,gifts:3400000},
{name:"Cairo, Egypt",detail:"North Africa",lat:30.0444,lng:31.2357,gifts:3900000},
{name:"Paris, France",detail:"Western Europe",lat:48.8566,lng:2.3522,gifts:5100000},
{name:"London, United Kingdom",detail:"United Kingdom",lat:51.5072,lng:-.1276,gifts:5700000},
{name:"Nuuk, Greenland",detail:"Greenland",lat:64.1814,lng:-51.6941,gifts:6100000},
{name:"New York, USA",detail:"North America",lat:40.7128,lng:-74.006,gifts:8500000},
{name:"Chicago, USA",detail:"Central United States",lat:41.8781,lng:-87.6298,gifts:9300000},
{name:"Los Angeles, USA",detail:"Western United States",lat:34.0522,lng:-118.2437,gifts:10100000},
{name:"Honolulu, USA",detail:"Hawaii",lat:21.3099,lng:-157.8581,gifts:10600000},
{name:"North Pole",detail:"Mission complete • Back home",lat:90,lng:0,gifts:11000000}];
const $=id=>document.getElementById(id);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x020813);
const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.z=7.1;
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;$('map').appendChild(renderer.domElement);
const world=new THREE.Group();scene.add(world);
// Start with a dark ocean sphere, then load NASA's compact 1024px Blue Marble map.
// The image is only ~434 KB and is hosted by NASA, not a paid map API.
function makeFallbackTexture(){
  const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#16486a');g.addColorStop(.5,'#0a3554');g.addColorStop(1,'#082640');x.fillStyle=g;x.fillRect(0,0,1024,512);
  x.fillStyle='#668b60';
  const shapes=[[[ -168,70],[-140,72],[-120,55],[-105,48],[-95,28],[-80,8],[-100,15],[-120,30],[-130,48]], [[-80,10],[-60,8],[-45,-10],[-50,-30],[-70,-55],[-78,-25]], [[-12,70],[35,70],[50,48],[38,25],[30,5],[15,-35],[-5,-30],[-18,5]], [[35,70],[90,72],[145,55],[155,40],[120,10],[100,5],[70,25],[45,35]], [[112,-10],[150,-15],[153,-35],[130,-45],[114,-30]]];
  for(const poly of shapes){x.beginPath();poly.forEach(([lon,lat],i)=>{const a=(lon+180)/360*1024,b=(90-lat)/180*512;i?x.lineTo(a,b):x.moveTo(a,b)});x.closePath();x.fill();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const fallbackTexture=makeFallbackTexture();
const earthMaterial=new THREE.MeshPhongMaterial({map:fallbackTexture,shininess:18});
const earth=new THREE.Mesh(new THREE.SphereGeometry(2,96,96),earthMaterial);world.add(earth);
const earthLoader=new THREE.TextureLoader();
earthLoader.load('https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a002900/a002915/bluemarble-1024.png',texture=>{texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());earthMaterial.map=texture;earthMaterial.needsUpdate=true;$('globeLoading')?.remove();},undefined,()=>{$('globeLoading').textContent='🌍 Using backup Earth texture';setTimeout(()=>$('globeLoading')?.remove(),1300);});
scene.add(new THREE.AmbientLight(0x9bbce8,1.15));const sun=new THREE.DirectionalLight(0xffffff,2.1);sun.position.set(-4,2,5);scene.add(sun);
world.add(new THREE.Mesh(new THREE.SphereGeometry(2.055,96,96),new THREE.MeshBasicMaterial({color:0x4caaff,transparent:true,opacity:.13,side:THREE.BackSide})));
const starPos=[];for(let i=0;i<1500;i++){const r=THREE.MathUtils.randFloat(9,25),t=Math.random()*Math.PI*2,p=Math.acos(THREE.MathUtils.randFloatSpread(2));starPos.push(r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t));}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(starPos,3));scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xc7ddff,size:.03,transparent:true,opacity:.8})));
function vector(lat,lng,r=2.09){const p=(90-lat)*Math.PI/180,t=(lng+180)*Math.PI/180;return new THREE.Vector3(-r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t));}
const c=document.createElement('canvas');c.width=c.height=128;const cx=c.getContext('2d');cx.shadowColor='#ffd477';cx.shadowBlur=25;cx.font='88px serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('🎅',64,66);
const santa=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:true,depthWrite:false}));santa.scale.set(.30,.30,1);world.add(santa);
function setSanta(lat,lng){santa.position.copy(vector(lat,lng,2.045));}
// Give the marker a real starting coordinate immediately. It must never sit at (0,0,0).
setSanta(stops[0].lat,stops[0].lng);
let previewTimer=null,previewIndex=0,previewProgress=0,drag=false,lastX=0,lastY=0,autoRotate=true;
const canvas=renderer.domElement;
canvas.addEventListener('pointerdown',e=>{drag=true;autoRotate=false;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drag)return;world.rotation.y+=(e.clientX-lastX)*.006;world.rotation.x=THREE.MathUtils.clamp(world.rotation.x+(e.clientY-lastY)*.006,-1.15,1.15);lastX=e.clientX;lastY=e.clientY;});
canvas.addEventListener('pointerup',()=>drag=false);
canvas.addEventListener('wheel',e=>{e.preventDefault();camera.position.z=THREE.MathUtils.clamp(camera.position.z+e.deltaY*.003,4.5,11);},{passive:false});
function resize(){const w=$('map').clientWidth,h=$('map').clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe($('map'));resize();
function addFeed(icon,title,copy){const item=document.createElement('div');item.className='feed-item';const badge=document.createElement('div');badge.className='feed-icon';badge.textContent=icon;const body=document.createElement('div'),strong=document.createElement('strong');strong.textContent=title;body.append(strong,document.createTextNode(copy));item.append(badge,body);$('activityFeed').prepend(item);while($('activityFeed').children.length>5)$('activityFeed').lastElementChild.remove();}
function updateCountdown(){const diff=LAUNCH_UTC-Date.now();if(diff<=0){['days','hours','minutes','seconds'].forEach(id=>$(id).textContent='00');if(!previewTimer)setMissionStarted();return;}const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);$('days').textContent=String(d).padStart(2,'0');$('hours').textContent=String(h).padStart(2,'0');$('minutes').textContent=String(m).padStart(2,'0');$('seconds').textContent=String(s).padStart(2,'0');}
function setMissionStarted(){$('networkState').textContent='MISSION ACTIVE';$('missionTag').textContent='IN FLIGHT';$('mainStatus').textContent='Santa is on his way!';$('statusCopy').textContent='The global journey has begun. Follow the route as Santa makes his way around the world.';$('mapStatus').innerHTML='MISSION ACTIVE<br>LIVE SIMULATION';if(!window.launchLogged){addFeed('🚀','Santa has departed!','Kiritimati, Kiribati • The journey begins.');window.launchLogged=true;}}
function showStop(i,p=0){const a=stops[i],b=stops[Math.min(i+1,stops.length-1)],lat=a.lat+(b.lat-a.lat)*p;let dl=b.lng-a.lng;if(dl>180)dl-=360;if(dl< -180)dl+=360;const lng=a.lng+dl*p;setSanta(lat,lng);$('location').textContent=a.name;$('coordinates').textContent=`${lat.toFixed(2)}°, ${lng.toFixed(2)}° • ${a.detail}`;$('countries').textContent=String(i);$('gifts').textContent=(Math.round(a.gifts/100000)/10).toFixed(1)+'M';$('distance').textContent=Math.round(i*1800+p*1800).toLocaleString()+' km';$('speed').textContent='25,000 km/h';const pct=((i+p)/(stops.length-1))*100;$('routeFill').style.width=pct+'%';$('routePercent').textContent=Math.round(pct)+'% COMPLETE';$('mapStatus').innerHTML='SANTA IN TRANSIT<br>'+a.name.toUpperCase();$('mainStatus').textContent='Delivering Christmas magic';$('missionTag').textContent='IN FLIGHT';$('networkState').textContent='MISSION ACTIVE';if(p===0)addFeed('🎁','Arrived near '+a.name,'Santa is making deliveries in the area.');}
function stopPreview(){if(previewTimer){clearInterval(previewTimer);previewTimer=null;}}
function startPreview(){stopPreview();previewIndex=0;previewProgress=0;setMissionStarted();showStop(0);previewTimer=setInterval(()=>{previewProgress+=.035;if(previewProgress>=1){previewProgress=0;previewIndex++;if(previewIndex>=stops.length-1){stopPreview();$('mainStatus').textContent='Mission complete!';$('missionTag').textContent='COMPLETE';$('networkState').textContent='MISSION COMPLETE';$('statusCopy').textContent='Santa has completed the simulated journey and returned to the North Pole.';addFeed('🏁','Mission complete','Santa has returned to the North Pole.');return;}}showStop(previewIndex,previewProgress);},180);}
function resetPreview(){stopPreview();previewIndex=0;previewProgress=0;setSanta(90,0);$('countries').textContent='0';$('gifts').textContent='0';$('distance').textContent='0 km';$('speed').textContent='—';$('location').textContent='North Pole 🎄';$('coordinates').textContent='Awaiting takeoff • Coordinates unavailable';$('routeFill').style.width='0%';$('routePercent').textContent='0% COMPLETE';$('mainStatus').textContent='Santa is preparing...';$('missionTag').textContent='STANDBY';$('networkState').textContent='SYSTEM READY';$('statusCopy').textContent='The North Pole team is getting everything ready. Tracking begins when Christmas arrives in the world’s earliest time zone.';$('mapStatus').innerHTML='AWAITING DEPARTURE<br>DEC 24 • 04:00 CST';$('activityFeed').innerHTML='<div class="feed-item"><div class="feed-icon">🛰️</div><div><strong>Tracking network initialized</strong>Waiting for the global launch window.</div></div><div class="feed-item"><div class="feed-icon">🌏</div><div><strong>First stop identified</strong>Kiritimati, Kiribati • UTC+14.</div></div>';}
$('previewBtn').addEventListener('click',startPreview);$('resetBtn').addEventListener('click',resetPreview);updateCountdown();setInterval(updateCountdown,1000);
function animate(){requestAnimationFrame(animate);if(autoRotate&&!drag)world.rotation.y+=.0007;renderer.render(scene,camera);}animate();
