// Kiritimati reaches 00:00 on Dec 25, 2026 at 2026-12-24 10:00:00 UTC.
    const LAUNCH_UTC = Date.UTC(2026, 11, 24, 10, 0, 0);
    const stops = [
      { name:"Kiritimati, Kiribati", detail:"The first stop • UTC+14", lat:1.8721, lng:-157.4278, gifts:120000 },
      { name:"Samoa", detail:"South Pacific", lat:-13.7590, lng:-172.1046, gifts:180000 },
      { name:"Auckland, New Zealand", detail:"New Zealand", lat:-36.8509, lng:174.7645, gifts:420000 },
      { name:"Sydney, Australia", detail:"Australia", lat:-33.8688, lng:151.2093, gifts:950000 },
      { name:"Tokyo, Japan", detail:"East Asia", lat:35.6762, lng:139.6503, gifts:1600000 },
      { name:"Singapore", detail:"Southeast Asia", lat:1.3521, lng:103.8198, gifts:2100000 },
      { name:"New Delhi, India", detail:"South Asia", lat:28.6139, lng:77.2090, gifts:2900000 },
      { name:"Dubai, UAE", detail:"Middle East", lat:25.2048, lng:55.2708, gifts:3400000 },
      { name:"Cairo, Egypt", detail:"North Africa", lat:30.0444, lng:31.2357, gifts:3900000 },
      { name:"Paris, France", detail:"Western Europe", lat:48.8566, lng:2.3522, gifts:5100000 },
      { name:"London, United Kingdom", detail:"United Kingdom", lat:51.5072, lng:-0.1276, gifts:5700000 },
      { name:"Nuuk, Greenland", detail:"Greenland", lat:64.1814, lng:-51.6941, gifts:6100000 },
      { name:"New York, USA", detail:"North America", lat:40.7128, lng:-74.0060, gifts:8500000 },
      { name:"Chicago, USA", detail:"Central United States", lat:41.8781, lng:-87.6298, gifts:9300000 },
      { name:"Los Angeles, USA", detail:"Western United States", lat:34.0522, lng:-118.2437, gifts:10100000 },
      { name:"Honolulu, USA", detail:"Hawaii", lat:21.3099, lng:-157.8581, gifts:10600000 },
      { name:"North Pole", detail:"Mission complete • Back home", lat:90, lng:0, gifts:11000000 }
    ];

    const map = L.map('map', { zoomControl:true, worldCopyJump:true }).setView([22, 10], 2);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      subdomains:'abc', maxZoom:19
    }).addTo(map);

    const routeCoords = stops.map(s => [s.lat,s.lng]);
    L.polyline(routeCoords, {color:'#4db9ff',weight:3,opacity:.65,dashArray:'8 9'}).addTo(map);
    stops.forEach((s,i) => L.circleMarker([s.lat,s.lng], {
      radius:i===0?6:4, color:'#ffd477', weight:1, fillColor:'#ffbd59', fillOpacity:.85
    }).bindTooltip(s.name).addTo(map));

    const santaIcon = L.divIcon({ className:'', html:'<div class="santa-marker">🎅</div>', iconSize:[30,30], iconAnchor:[15,15] });
    let santaMarker = L.marker([90,0], {icon:santaIcon, zIndexOffset:1000}).addTo(map);
    let previewTimer = null, previewIndex = 0, previewProgress = 0;

    const $ = id => document.getElementById(id);
    function addFeed(icon,title,copy) {
      const item = document.createElement('div'); item.className='feed-item';
      const badge = document.createElement('div'); badge.className='feed-icon'; badge.textContent=icon;
      const body = document.createElement('div'); const strong=document.createElement('strong');
      strong.textContent=title; body.append(strong,document.createTextNode(copy)); item.append(badge,body);
      $('activityFeed').prepend(item);
      while ($('activityFeed').children.length>5) $('activityFeed').lastElementChild.remove();
    }
    function updateCountdown() {
      const diff = LAUNCH_UTC - Date.now();
      if (diff <= 0) {
        $('days').textContent='00'; $('hours').textContent='00'; $('minutes').textContent='00'; $('seconds').textContent='00';
        if (!previewTimer) setMissionStarted();
        return;
      }
      const d=Math.floor(diff/86400000), h=Math.floor(diff%86400000/3600000), m=Math.floor(diff%3600000/60000), s=Math.floor(diff%60000/1000);
      $('days').textContent=String(d).padStart(2,'0'); $('hours').textContent=String(h).padStart(2,'0');
      $('minutes').textContent=String(m).padStart(2,'0'); $('seconds').textContent=String(s).padStart(2,'0');
    }
    function setMissionStarted() {
      $('networkState').textContent='MISSION ACTIVE'; $('missionTag').textContent='IN FLIGHT';
      $('mainStatus').textContent='Santa is on his way!';
      $('statusCopy').textContent='The global journey has begun. Follow the route as Santa makes his way around the world.';
      $('mapStatus').innerHTML='MISSION ACTIVE<br>LIVE SIMULATION';
      if (!window.launchLogged) { addFeed('🚀','Santa has departed!', 'Kiritimati, Kiribati • The journey begins.'); window.launchLogged=true; }
    }
    function showStop(index, progress=0) {
      const a=stops[index], b=stops[Math.min(index+1,stops.length-1)];
      const lat=a.lat+(b.lat-a.lat)*progress;
      let delta=b.lng-a.lng; if (delta>180) delta-=360; if (delta< -180) delta+=360;
      let lng=a.lng+delta*progress;
      santaMarker.setLatLng([lat,lng]);
      $('location').textContent=a.name;
      $('coordinates').textContent=`${lat.toFixed(2)}°, ${lng.toFixed(2)}° • ${a.detail}`;
      $('countries').textContent=String(index);
      $('gifts').textContent=(Math.round(a.gifts/100000)/10).toFixed(1)+'M';
      $('distance').textContent=Math.round(index*1800+progress*1800).toLocaleString()+' km';
      $('speed').textContent='25,000 km/h';
      const pct=((index+progress)/(stops.length-1))*100;
      $('routeFill').style.width=pct+'%'; $('routePercent').textContent=Math.round(pct)+'% COMPLETE';
      $('mapStatus').innerHTML='SANTA IN TRANSIT<br>'+a.name.toUpperCase();
      $('mainStatus').textContent='Delivering Christmas magic';
      $('missionTag').textContent='IN FLIGHT'; $('networkState').textContent='MISSION ACTIVE';
      if (progress===0) addFeed('🎁','Arrived near '+a.name, 'Santa is making deliveries in the area.');
    }
    function stopPreview() { if(previewTimer){clearInterval(previewTimer);previewTimer=null;} }
    function startPreview() {
      stopPreview(); previewIndex=0; previewProgress=0; setMissionStarted(); showStop(0,0);
      map.setView([stops[0].lat,stops[0].lng],3);
      previewTimer=setInterval(()=>{
        previewProgress+=0.035;
        if(previewProgress>=1){previewProgress=0;previewIndex++; if(previewIndex>=stops.length-1){stopPreview();$('mainStatus').textContent='Mission complete!';$('missionTag').textContent='COMPLETE';$('networkState').textContent='MISSION COMPLETE';$('statusCopy').textContent='Santa has completed the simulated journey and returned to the North Pole.';addFeed('🏁','Mission complete','Santa has returned to the North Pole.');return;}}
        showStop(previewIndex,previewProgress);
      },180);
    }
    function resetPreview() {
      stopPreview(); previewIndex=0;previewProgress=0; santaMarker.setLatLng([90,0]); map.setView([22,10],2);
      $('countries').textContent='0';$('gifts').textContent='0';$('distance').textContent='0 km';$('speed').textContent='—';
      $('location').textContent='North Pole 🎄';$('coordinates').textContent='Awaiting takeoff • Coordinates unavailable';
      $('routeFill').style.width='0%';$('routePercent').textContent='0% COMPLETE';
      $('mainStatus').textContent='Santa is preparing...';$('missionTag').textContent='STANDBY';$('networkState').textContent='SYSTEM READY';
      $('statusCopy').textContent='The North Pole team is getting everything ready. Tracking begins when Christmas arrives in the world’s earliest time zone.';
      $('mapStatus').innerHTML='AWAITING DEPARTURE<br>DEC 24 • 04:00 CST';
      $('activityFeed').innerHTML='<div class="feed-item"><div class="feed-icon">🛰️</div><div><strong>Tracking network initialized</strong>Waiting for the global launch window.</div></div><div class="feed-item"><div class="feed-icon">🌏</div><div><strong>First stop identified</strong>Kiritimati, Kiribati • UTC+14.</div></div>';
    }
    $('previewBtn').addEventListener('click',startPreview);
    $('resetBtn').addEventListener('click',resetPreview);
    updateCountdown(); setInterval(updateCountdown,1000);
