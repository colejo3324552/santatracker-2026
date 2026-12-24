import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const LAUNCH_UTC = Date.UTC(2026, 11, 24, 10, 0, 0); // 04:00 CST Dec 24
const EARTH_R = 2.0;
const MIN_ZOOM = 2.35;
const MAX_ZOOM = 10.5;
const FLIGHT_MPH = 15534; // Roughly 25,000 km/h

// Massive 255-stop global route, structured compactly
const rawStops = [
  // Oceania / Pacific
  ["Kiritimati, Kiribati","Kiritimati","Line Islands",1.87,-157.42],["Apia, Samoa","Apia","Upolu Island",-13.83,-171.76],["Nuku'alofa, Tonga","Nuku'alofa","Polynesia",-21.13,-175.20],["Suva, Fiji","Suva","Viti Levu",-18.14,178.44],["Funafuti, Tuvalu","Funafuti","Atoll",-8.51,179.19],["Yaren, Nauru","Nauru","Micronesia",-0.54,166.92],["Tarawa, Kiribati","Tarawa","Gilbert Islands",1.42,173.15],["Majuro, Marshall Islands","Majuro","Pacific",7.09,171.38],["Auckland, New Zealand","Auckland","North Island",-36.85,174.76],["Wellington, New Zealand","Wellington","Capital",-41.28,174.77],["Christchurch, New Zealand","Christchurch","South Island",-43.53,172.63],["Queenstown, New Zealand","Queenstown","Otago",-45.03,168.66],["Noumea, New Caledonia","Noumea","Melanesia",-22.27,166.45],["Port Vila, Vanuatu","Port Vila","Efate",-17.73,168.32],["Honiara, Solomon Islands","Honiara","Guadalcanal",-9.42,159.95],
  // Australia / PNG
  ["Sydney, Australia","Sydney","New South Wales",-33.86,151.20],["Melbourne, Australia","Melbourne","Victoria",-37.81,144.96],["Hobart, Australia","Hobart","Tasmania",-42.88,147.32],["Canberra, Australia","Canberra","Capital Territory",-35.28,149.13],["Brisbane, Australia","Brisbane","Queensland",-27.47,153.02],["Cairns, Australia","Cairns","Tropical North",-16.92,145.77],["Darwin, Australia","Darwin","Northern Territory",-12.46,130.84],["Alice Springs, Australia","Alice Springs","Outback",-23.69,133.88],["Adelaide, Australia","Adelaide","South Australia",-34.92,138.60],["Perth, Australia","Perth","Western Australia",-31.95,115.86],["Port Moresby, PNG","Port Moresby","Papua New Guinea",-9.44,147.18],["Hagatna, Guam","Guam","Marianas",13.47,144.75],
  // East Asia
  ["Vladivostok, Russia","Vladivostok","Primorsky Krai",43.11,131.87],["Tokyo, Japan","Tokyo","Kanto",35.67,139.65],["Yokohama, Japan","Yokohama","Kanagawa",35.44,139.63],["Osaka, Japan","Osaka","Kansai",34.69,135.50],["Kyoto, Japan","Kyoto","Honshu",35.01,135.76],["Sapporo, Japan","Sapporo","Hokkaido",43.06,141.35],["Fukuoka, Japan","Fukuoka","Kyushu",33.59,130.40],["Naha, Japan","Okinawa","Ryukyu Islands",26.21,127.67],["Seoul, South Korea","Seoul","Capital Area",37.56,126.97],["Busan, South Korea","Busan","Yeongnam",35.17,129.07],["Incheon, South Korea","Incheon","Gyeonggi",37.45,126.70],["Jeju, South Korea","Jeju","Island Province",33.49,126.53],["Pyongyang, North Korea","Pyongyang","East Asia",39.03,125.75],["Beijing, China","Beijing","North China",39.90,116.40],["Tianjin, China","Tianjin","Bohai Sea",39.08,117.20],["Harbin, China","Harbin","Heilongjiang",45.80,126.53],["Shenyang, China","Shenyang","Liaoning",41.80,123.43],["Shanghai, China","Shanghai","Yangtze Delta",31.23,121.47],["Nanjing, China","Nanjing","Jiangsu",32.06,118.79],["Wuhan, China","Wuhan","Hubei",30.59,114.30],["Chengdu, China","Chengdu","Sichuan",30.65,104.06],["Chongqing, China","Chongqing","Southwest China",29.56,106.55],["Xi'an, China","Xi'an","Shaanxi",34.34,108.93],["Guangzhou, China","Guangzhou","Guangdong",23.12,113.26],["Shenzhen, China","Shenzhen","Pearl River Delta",22.54,114.05],["Hong Kong","Hong Kong","East Asia",22.31,114.16],["Macau","Macau","South Coast",22.19,113.54],["Taipei, Taiwan","Taipei","North Taiwan",25.03,121.56],["Kaohsiung, Taiwan","Kaohsiung","South Taiwan",22.62,120.31],
  // Southeast Asia
  ["Manila, Philippines","Manila","Luzon",14.59,120.98],["Cebu City, Philippines","Cebu","Visayas",10.31,123.89],["Davao City, Philippines","Davao","Mindanao",7.19,125.45],["Bandar Seri Begawan, Brunei","Brunei","Borneo",4.90,114.93],["Makassar, Indonesia","Makassar","Sulawesi",-5.14,119.43],["Bali, Indonesia","Bali","Lesser Sunda",-8.34,115.09],["Surabaya, Indonesia","Surabaya","East Java",-7.25,112.75],["Jakarta, Indonesia","Jakarta","Java",-6.20,106.84],["Bandung, Indonesia","Bandung","West Java",-6.91,107.61],["Medan, Indonesia","Medan","North Sumatra",3.59,98.67],["Kuala Lumpur, Malaysia","Kuala Lumpur","Peninsular Malaysia",3.13,101.68],["Penang, Malaysia","Penang","George Town",5.41,100.32],["Singapore","Singapore","Southeast Asia",1.35,103.81],["Ho Chi Minh City, Vietnam","HCMC","South Vietnam",10.82,106.62],["Phnom Penh, Cambodia","Phnom Penh","Mekong",11.55,104.92],["Bangkok, Thailand","Bangkok","Central Thailand",13.75,100.50],["Phuket, Thailand","Phuket","Andaman Sea",7.88,98.39],["Chiang Mai, Thailand","Chiang Mai","North Thailand",18.79,98.98],["Vientiane, Laos","Vientiane","Mekong River",17.97,102.60],["Hanoi, Vietnam","Hanoi","Red River Delta",21.02,105.83],["Yangon, Myanmar","Yangon","Lower Burma",16.84,96.19],
  // South Asia
  ["Dhaka, Bangladesh","Dhaka","Bengal",23.81,90.41],["Chittagong, Bangladesh","Chittagong","Coast",22.35,91.82],["Thimphu, Bhutan","Thimphu","Himalayas",27.47,89.63],["Kathmandu, Nepal","Kathmandu","Bagmati",27.71,85.32],["Kolkata, India","Kolkata","West Bengal",22.57,88.36],["Chennai, India","Chennai","Tamil Nadu",13.08,80.27],["Colombo, Sri Lanka","Colombo","Western Province",6.92,79.86],["Male, Maldives","Male","Indian Ocean",4.17,73.50],["Bangalore, India","Bangalore","Karnataka",12.97,77.59],["Hyderabad, India","Hyderabad","Telangana",17.38,78.48],["Pune, India","Pune","Maharashtra",18.52,73.85],["Mumbai, India","Mumbai","West Coast",19.07,72.87],["Ahmedabad, India","Ahmedabad","Gujarat",23.02,72.57],["Jaipur, India","Jaipur","Rajasthan",26.91,75.78],["New Delhi, India","New Delhi","Capital",28.61,77.20],["Lahore, Pakistan","Lahore","Punjab",31.52,74.35],["Islamabad, Pakistan","Islamabad","Capital Territory",33.68,73.04],["Karachi, Pakistan","Karachi","Sindh",24.86,67.00],["Kabul, Afghanistan","Kabul","Hindu Kush",34.55,69.20],
  // Central Asia & Russia
  ["Almaty, Kazakhstan","Almaty","Tien Shan",43.22,76.85],["Bishkek, Kyrgyzstan","Bishkek","Chuy Valley",42.87,74.59],["Dushanbe, Tajikistan","Dushanbe","Central Asia",38.55,68.77],["Tashkent, Uzbekistan","Tashkent","Uzbekistan",41.29,69.24],["Ashgabat, Turkmenistan","Ashgabat","Karakum Desert",37.95,58.32],["Krasnoyarsk, Russia","Krasnoyarsk","Siberia",56.01,92.85],["Omsk, Russia","Omsk","Irtysh River",54.98,73.36],["Yekaterinburg, Russia","Yekaterinburg","Ural Mountains",56.83,60.60],["Samara, Russia","Samara","Volga River",53.20,50.15],
  // Middle East & Caucasus
  ["Baku, Azerbaijan","Baku","Caspian Sea",40.40,49.86],["Tbilisi, Georgia","Tbilisi","Caucasus",41.71,44.82],["Yerevan, Armenia","Yerevan","Ararat Plain",40.18,44.51],["Tehran, Iran","Tehran","Alborz",35.68,51.38],["Muscat, Oman","Muscat","Gulf of Oman",23.58,58.40],["Dubai, UAE","Dubai","Emirates",25.20,55.27],["Abu Dhabi, UAE","Abu Dhabi","Capital",24.45,54.37],["Doha, Qatar","Doha","Persian Gulf",25.28,51.53],["Manama, Bahrain","Manama","Middle East",26.22,50.58],["Kuwait City, Kuwait","Kuwait","Persian Gulf",29.37,47.97],["Riyadh, Saudi Arabia","Riyadh","Najd",24.71,46.67],["Mecca, Saudi Arabia","Mecca","Hejaz",21.38,39.85],["Jeddah, Saudi Arabia","Jeddah","Red Sea Coast",21.48,39.19],["Baghdad, Iraq","Baghdad","Tigris",33.31,44.36],["Damascus, Syria","Damascus","Levant",33.51,36.29],["Amman, Jordan","Amman","Middle East",31.95,35.92],["Jerusalem","Jerusalem","Levant",31.76,35.21],["Tel Aviv, Israel","Tel Aviv","Mediterranean",32.08,34.78],["Beirut, Lebanon","Beirut","Levant Coast",33.89,35.50],
  // Africa (East & South)
  ["Victoria, Seychelles","Seychelles","Indian Ocean",-4.62,55.45],["Port Louis, Mauritius","Mauritius","Indian Ocean",-20.16,57.50],["Antananarivo, Madagascar","Antananarivo","Madagascar",-18.87,47.50],["Mogadishu, Somalia","Mogadishu","Horn of Africa",2.04,45.34],["Addis Ababa, Ethiopia","Addis Ababa","Ethiopian Highlands",9.03,38.74],["Nairobi, Kenya","Nairobi","East Africa",-1.29,36.82],["Kampala, Uganda","Kampala","Lake Victoria",0.34,32.58],["Kigali, Rwanda","Kigali","Rwanda",-1.94,30.06],["Bujumbura, Burundi","Bujumbura","Lake Tanganyika",-3.38,29.36],["Dar es Salaam, Tanzania","Dar es Salaam","Swahili Coast",-6.79,39.20],["Maputo, Mozambique","Maputo","Indian Ocean Coast",-25.96,32.57],["Lilongwe, Malawi","Lilongwe","Malawi",-13.96,33.77],["Lusaka, Zambia","Lusaka","Zambia",-15.38,28.32],["Harare, Zimbabwe","Harare","Zimbabwe",-17.82,31.05],["Gaborone, Botswana","Gaborone","Kalahari",-24.62,25.92],["Pretoria, South Africa","Pretoria","Gauteng",-25.74,28.18],["Johannesburg, South Africa","Johannesburg","South Africa",-26.20,28.04],["Cape Town, South Africa","Cape Town","Western Cape",-33.92,18.42],["Windhoek, Namibia","Windhoek","Khomas",-22.55,17.06],["Luanda, Angola","Luanda","West Coast Africa",-8.83,13.23],
  // Africa (Central, West, North)
  ["Kinshasa, DRC","Kinshasa","Congo River",-4.44,15.26],["Brazzaville, Congo","Brazzaville","Central Africa",-4.26,15.28],["Libreville, Gabon","Libreville","Equatorial Africa",0.41,9.45],["Yaounde, Cameroon","Yaounde","Central Africa",3.84,11.50],["Abuja, Nigeria","Abuja","Capital",9.07,7.39],["Lagos, Nigeria","Lagos","West Africa",6.52,3.37],["Accra, Ghana","Accra","Gulf of Guinea",5.60,-0.18],["Abidjan, Ivory Coast","Abidjan","West Africa",5.35,-4.00],["Monrovia, Liberia","Monrovia","Atlantic Coast",6.31,-10.79],["Bamako, Mali","Bamako","Niger River",12.63,-8.00],["Dakar, Senegal","Dakar","Cap-Vert",14.71,-17.46],["Praia, Cape Verde","Praia","Island Nation",14.93,-23.51],["Casablanca, Morocco","Casablanca","North Africa",33.57,-7.58],["Rabat, Morocco","Rabat","Capital",34.02,-6.83],["Algiers, Algeria","Algiers","Mediterranean",36.75,3.05],["Tunis, Tunisia","Tunis","North Africa",36.80,10.18],["Tripoli, Libya","Tripoli","Libya",32.88,13.19],["Alexandria, Egypt","Alexandria","Mediterranean Coast",31.20,29.91],["Cairo, Egypt","Cairo","Nile River",30.04,31.23],
  // Eastern & Southern Europe
  ["Ankara, Turkey","Ankara","Anatolia",39.93,32.85],["Istanbul, Turkey","Istanbul","Eurasia",41.00,28.97],["Athens, Greece","Athens","Attica",37.98,23.72],["Thessaloniki, Greece","Thessaloniki","Macedonia",40.64,22.94],["Sofia, Bulgaria","Sofia","Balkans",42.69,23.32],["Bucharest, Romania","Bucharest","Eastern Europe",44.42,26.10],["Kyiv, Ukraine","Kyiv","Ukraine",50.45,30.52],["Moscow, Russia","Moscow","Capital",55.75,37.61],["St. Petersburg, Russia","St. Petersburg","Baltic Sea",59.93,30.33],["Helsinki, Finland","Helsinki","Uusimaa",60.16,24.93],["Tallinn, Estonia","Tallinn","Baltics",59.43,24.75],["Riga, Latvia","Riga","Latvia",56.94,24.10],["Vilnius, Lithuania","Vilnius","Lithuania",54.68,25.27],["Warsaw, Poland","Warsaw","Masovia",52.22,21.01],["Belgrade, Serbia","Belgrade","Balkans",44.81,20.45],["Sarajevo, Bosnia","Sarajevo","Balkans",43.85,18.41],["Zagreb, Croatia","Zagreb","Croatia",45.81,15.98],["Budapest, Hungary","Budapest","Danube River",47.49,19.04],["Vienna, Austria","Vienna","Austria",48.20,16.37],["Prague, Czechia","Prague","Bohemia",50.07,14.43],["Rome, Italy","Rome","Lazio",41.90,12.49],["Naples, Italy","Naples","Campania",40.85,14.26],["Milan, Italy","Milan","Lombardy",45.46,9.19],
  // Central & Western Europe
  ["Zurich, Switzerland","Zurich","Switzerland",47.37,8.54],["Geneva, Switzerland","Geneva","Romandy",46.20,6.14],["Munich, Germany","Munich","Bavaria",48.13,11.58],["Frankfurt, Germany","Frankfurt","Hesse",50.11,8.68],["Berlin, Germany","Berlin","Germany",52.52,13.40],["Hamburg, Germany","Hamburg","North Germany",53.55,9.99],["Copenhagen, Denmark","Copenhagen","Zealand",55.67,12.56],["Oslo, Norway","Oslo","Scandinavia",59.91,10.75],["Stockholm, Sweden","Stockholm","Sweden",59.32,18.06],["Amsterdam, Netherlands","Amsterdam","North Holland",52.36,4.90],["Brussels, Belgium","Brussels","Belgium",50.85,4.35],["Lyon, France","Lyon","Auvergne-Rhône-Alpes",45.76,4.83],["Marseille, France","Marseille","Provence",43.29,5.36],["Paris, France","Paris","Île-de-France",48.85,2.35],["Barcelona, Spain","Barcelona","Catalonia",41.38,2.16],["Madrid, Spain","Madrid","Iberian Peninsula",40.41,-3.70],["Valencia, Spain","Valencia","Spain",39.46,-0.37],["Lisbon, Portugal","Lisbon","Portugal",38.72,-9.13],["Porto, Portugal","Porto","Norte",41.15,-8.61],
  // UK, Ireland, North Atlantic
  ["London, UK","London","England",51.50,-0.12],["Birmingham, UK","Birmingham","West Midlands",52.48,-1.89],["Manchester, UK","Manchester","North West",53.48,-2.24],["Edinburgh, UK","Edinburgh","Scotland",55.95,-3.18],["Glasgow, UK","Glasgow","Scotland",55.86,-4.25],["Belfast, UK","Belfast","Northern Ireland",54.59,-5.93],["Dublin, Ireland","Dublin","Leinster",53.34,-6.26],["Reykjavik, Iceland","Reykjavik","Iceland",64.14,-21.94],["Nuuk, Greenland","Nuuk","Sermersooq",64.18,-51.69],
  // South America
  ["Fortaleza, Brazil","Fortaleza","Ceará",-3.73,-38.52],["Salvador, Brazil","Salvador","Bahia",-12.97,-38.51],["Belo Horizonte, Brazil","Belo Horizonte","Minas Gerais",-19.92,-43.93],["Rio de Janeiro, Brazil","Rio","Southeast Brazil",-22.90,-43.17],["São Paulo, Brazil","São Paulo","Brazil",-23.55,-46.63],["Brasília, Brazil","Brasília","Federal District",-15.82,-47.92],["Manaus, Brazil","Manaus","Amazonas",-3.11,-60.02],["Montevideo, Uruguay","Montevideo","Uruguay",-34.90,-56.16],["Buenos Aires, Argentina","Buenos Aires","Argentina",-34.60,-58.38],["Cordoba, Argentina","Cordoba","Central Argentina",-31.42,-64.18],["Asunción, Paraguay","Asunción","Paraguay",-25.26,-57.63],["Santiago, Chile","Santiago","Andes",-33.44,-70.66],["La Paz, Bolivia","La Paz","Altiplano",-16.48,-68.11],["Lima, Peru","Lima","Pacific Coast",-12.04,-77.04],["Quito, Ecuador","Quito","Pichincha",-0.22,-78.52],["Guayaquil, Ecuador","Guayaquil","Guayas",-2.18,-79.88],["Bogotá, Colombia","Bogotá","Colombia",4.71,-74.07],["Medellin, Colombia","Medellin","Antioquia",6.24,-75.56],["Caracas, Venezuela","Caracas","Capital District",10.48,-66.90],
  // Caribbean & Central America
  ["Port of Spain, Trinidad","Port of Spain","Caribbean",10.66,-61.51],["San Juan, Puerto Rico","San Juan","Puerto Rico",18.46,-66.10],["Santo Domingo, DR","Santo Domingo","Hispaniola",18.48,-69.93],["Port-au-Prince, Haiti","Port-au-Prince","Haiti",18.53,-72.33],["Kingston, Jamaica","Kingston","Jamaica",17.97,-76.79],["Havana, Cuba","Havana","Cuba",23.11,-82.36],["Nassau, Bahamas","Nassau","New Providence",25.04,-77.39],["Panama City, Panama","Panama City","Panama",8.98,-79.51],["San José, Costa Rica","San José","Costa Rica",9.92,-84.09],["Managua, Nicaragua","Managua","Nicaragua",12.13,-86.25],["Tegucigalpa, Honduras","Tegucigalpa","Honduras",14.08,-87.20],["San Salvador, El Salvador","San Salvador","El Salvador",13.69,-89.19],["Guatemala City, Guatemala","Guatemala City","Guatemala",14.63,-90.52],
  // North America (East & Central)
  ["Halifax, Canada","Halifax","Nova Scotia",44.64,-63.57],["St. John's, Canada","St. John's","Newfoundland",47.56,-52.71],["Quebec City, Canada","Quebec City","Quebec",46.81,-71.20],["Montreal, Canada","Montreal","Quebec",45.50,-73.56],["Ottawa, Canada","Ottawa","Ontario",45.42,-75.69],["Toronto, Canada","Toronto","Ontario",43.65,-79.34],["Miami, USA","Miami","Florida",25.76,-80.19],["Orlando, USA","Orlando","Florida",28.53,-81.38],["Atlanta, USA","Atlanta","Georgia",33.74,-84.38],["Charlotte, USA","Charlotte","North Carolina",35.22,-80.84],["Washington DC, USA","Washington DC","Capital",38.90,-77.03],["Philadelphia, USA","Philadelphia","Pennsylvania",39.95,-75.16],["New York, USA","New York","East Coast",40.71,-74.00],["Boston, USA","Boston","Massachusetts",42.36,-71.05],["Columbus, USA","Columbus","Ohio",39.96,-82.99],["Detroit, USA","Detroit","Michigan",42.33,-83.04],["Indianapolis, USA","Indianapolis","Indiana",39.76,-86.15],["Nashville, USA","Nashville","Tennessee",36.16,-86.78],["Chicago, USA","Chicago","Illinois",41.87,-87.62],["St. Louis, USA","St. Louis","Missouri",38.62,-90.19],["Memphis, USA","Memphis","Tennessee",35.14,-90.04],["New Orleans, USA","New Orleans","Louisiana",29.95,-90.07],["Houston, USA","Houston","Texas",29.76,-95.36],["Dallas, USA","Dallas","Texas",32.77,-96.79],["Austin, USA","Austin","Texas",30.26,-97.74],["San Antonio, USA","San Antonio","Texas",29.42,-98.49],["Monterrey, Mexico","Monterrey","Nuevo León",25.68,-100.31],["Mexico City, Mexico","Mexico City","Mexico",19.43,-99.13],["Guadalajara, Mexico","Guadalajara","Jalisco",20.65,-103.34],["Chihuahua, Mexico","Chihuahua","Northern Mexico",28.63,-106.08],
  // North America (West) & North Pole
  ["Minneapolis, USA","Minneapolis","Minnesota",44.97,-93.26],["Winnipeg, Canada","Winnipeg","Manitoba",49.89,-97.13],["Kansas City, USA","Kansas City","Missouri",39.09,-94.57],["Denver, USA","Denver","Colorado",39.73,-104.99],["Salt Lake City, USA","Salt Lake","Utah",40.76,-111.89],["Phoenix, USA","Phoenix","Arizona",33.44,-112.07],["Las Vegas, USA","Las Vegas","Nevada",36.16,-115.13],["San Diego, USA","San Diego","California",32.71,-117.16],["Los Angeles, USA","Los Angeles","California",34.05,-118.24],["San Jose, USA","San Jose","California",37.33,-121.88],["San Francisco, USA","San Francisco","California",37.77,-122.41],["Sacramento, USA","Sacramento","California",38.58,-121.49],["Portland, USA","Portland","Oregon",45.52,-122.67],["Seattle, USA","Seattle","Washington",47.60,-122.33],["Vancouver, Canada","Vancouver","British Columbia",49.28,-123.12],["Victoria, Canada","Victoria","British Columbia",48.42,-123.36],["Calgary, Canada","Calgary","Alberta",51.04,-114.07],["Edmonton, Canada","Edmonton","Alberta",53.54,-113.49],["Juneau, USA","Juneau","Alaska",58.30,-134.41],["Anchorage, USA","Anchorage","Alaska",61.21,-149.90],["Fairbanks, USA","Fairbanks","Alaska",64.83,-147.71],["Hilo, USA","Hilo","Hawaii",19.72,-155.09],["Honolulu, USA","Honolulu","Hawaii",21.30,-157.85],["North Pole","North Pole","Mission complete",90.00,0.00]
];

// Haversine formula to get real-world miles between coordinates
function haversineMiles(lat1, lon1, lat2, lon2) {
  const R = 3958.8;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

// Map raw array into rich objects with automatically computed Gifts & Distances
let cumulativeDistance = 0;
const stops = rawStops.map((d, i) => {
  if (i > 0) cumulativeDistance += haversineMiles(rawStops[i-1][3], rawStops[i-1][4], d[3], d[4]);
  return {
    name: d[0], short: d[1], detail: d[2], lat: d[3], lng: d[4],
    gifts: Math.floor(9000000000 * Math.pow(i / (rawStops.length - 1), 1.25)),
    dist: cumulativeDistance
  };
});

const $ = id => document.getElementById(id);
const mapEl = $('map');
const labelsLayer = $('labelsLayer');

// 1. Scene Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020813);

const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 100);
let targetZoom = 6.2;
camera.position.z = targetZoom;

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
mapEl.appendChild(renderer.domElement);

const world = new THREE.Group();
scene.add(world);

// Math helper for 3D coordinates
function latLngToVec(lat, lng, r = EARTH_R) {
  const phi = (90 - lat) * Math.PI / 180;
  const theta = (lng + 180) * Math.PI / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

// Compute accurate real-time sun position
function getRealSunDirection() {
  const now = new Date();
  const start = new Date(Date.UTC(now.getUTCFullYear(), 0, 0));
  const dayOfYear = Math.floor((now - start) / 86400000);
  const declination = -23.44 * Math.cos((2 * Math.PI / 365) * (dayOfYear + 10));
  const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
  return latLngToVec(declination, (12 - utcHours) * 15, 1).normalize();
}

// Textures & Loaders
function makeFallbackTexture(isNight = false) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d');
  x.fillStyle = isNight ? '#040914' : '#0b3557'; x.fillRect(0, 0, 1024, 512);
  x.fillStyle = isNight ? '#0e1726' : '#4d7850';
  const shapes = [[[-168,70],[-140,72],[-120,55],[-105,48],[-95,28],[-80,8],[-100,15],[-120,30],[-130,48]],[[-80,10],[-60,8],[-45,-10],[-50,-30],[-70,-55],[-78,-25]],[[-12,70],[35,70],[50,48],[38,25],[30,5],[15,-35],[-5,-30],[-18,5]],[[35,70],[90,72],[145,55],[155,40],[120,10],[100,5],[70,25],[45,35]],[[112,-10],[150,-15],[153,-35],[130,-45],[114,-30]]];
  for (const poly of shapes) {
    x.beginPath();
    poly.forEach(([lon, lat], i) => { const a = (lon + 180) / 360 * 1024, b = (90 - lat) / 180 * 512; i ? x.lineTo(a, b) : x.moveTo(a, b); });
    x.closePath(); x.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// 2. Custom Day/Night Shaders (Earth & Atmosphere)
const earthUniforms = { dayMap: { value: makeFallbackTexture(false) }, nightMap: { value: makeFallbackTexture(true) }, sunDir: { value: getRealSunDirection() }, forceDay: { value: 0.0 }, forceNight: { value: 0.0 } };
const earthMaterial = new THREE.ShaderMaterial({
  uniforms: earthUniforms,
  vertexShader: `varying vec2 vUv; varying vec3 vLocalNormal; void main() { vUv = uv; vLocalNormal = normalize(normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D dayMap; uniform sampler2D nightMap; uniform vec3 sunDir; uniform float forceDay; uniform float forceNight;
    varying vec2 vUv; varying vec3 vLocalNormal;
    void main() {
      vec3 dayColor = texture2D(dayMap, vUv).rgb; vec3 nightColor = texture2D(nightMap, vUv).rgb;
      float sunDot = dot(normalize(vLocalNormal), normalize(sunDir));
      float dayFactor = smoothstep(-0.15, 0.22, sunDot);
      dayFactor = mix(dayFactor, 1.0, forceDay); dayFactor = mix(dayFactor, 0.0, forceNight);
      vec3 boostedNight = nightColor * vec3(1.5, 1.35, 1.1) + dayColor * 0.04;
      float twilight = exp(-pow(sunDot * 5.0, 2.0)) * (1.0 - forceDay) * (1.0 - forceNight);
      vec3 twilightColor = vec3(0.8, 0.35, 0.15) * twilight * 0.18;
      gl_FragColor = vec4(mix(boostedNight, dayColor * 1.05, dayFactor) + twilightColor, 1.0);
    }
  `
});
world.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R, 128, 128), earthMaterial));

// Atmosphere Shader
const atmosMat = new THREE.ShaderMaterial({
  uniforms: earthUniforms,
  vertexShader: `varying vec3 vNormal; varying vec3 vLocalNormal; varying vec3 vViewPosition; void main() { vLocalNormal = normalize(normal); vNormal = normalize(normalMatrix * normal); vec4 mvPos = modelViewMatrix * vec4(position, 1.0); vViewPosition = -mvPos.xyz; gl_Position = projectionMatrix * mvPos; }`,
  fragmentShader: `
    uniform vec3 sunDir; uniform float forceDay; uniform float forceNight;
    varying vec3 vNormal; varying vec3 vLocalNormal; varying vec3 vViewPosition;
    void main() {
      float intensity = pow(0.68 - dot(vNormal, normalize(vViewPosition)), 3.2);
      float dayFactor = smoothstep(-0.25, 0.15, dot(vLocalNormal, normalize(sunDir)));
      dayFactor = mix(dayFactor, 1.0, forceDay); dayFactor = mix(dayFactor, 0.0, forceNight);
      gl_FragColor = vec4(vec3(0.28, 0.65, 1.0) * mix(0.08, 1.0, dayFactor), 1.0) * clamp(intensity, 0.0, 1.0);
    }
  `,
  blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true, depthWrite: false
});
world.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R + 0.15, 96, 96), atmosMat));

// Load High-Res Textures
const loader = new THREE.TextureLoader();
const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
let loadedCount = 0;
const checkLoaded = () => { if (++loadedCount >= 2) $('globeLoading').style.opacity = '0'; };
loader.load('https://cdn.jsdelivr.net/npm/three-globe@2.31.1/example/img/earth-blue-marble.jpg', tex => { tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso; earthUniforms.dayMap.value = tex; checkLoaded(); }, undefined, checkLoaded);
loader.load('https://cdn.jsdelivr.net/npm/three-globe@2.31.1/example/img/earth-night.jpg', tex => { tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso; earthUniforms.nightMap.value = tex; checkLoaded(); }, undefined, checkLoaded);

// HTML labels
const cityLabels = stops.map((stop, idx) => {
  const pos = latLngToVec(stop.lat, stop.lng, EARTH_R + 0.025);
  const el = document.createElement('div'); el.className = 'city-label'; el.textContent = stop.short; labelsLayer.appendChild(el);
  return { stop, idx, localPos: pos, el, active: false };
});

// Santa Sprite
const sc = document.createElement('canvas'); sc.width = sc.height = 128;
const cx = sc.getContext('2d');
cx.shadowColor = '#ffd477'; cx.shadowBlur = 24; cx.font = '86px serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('🎅', 64, 66);
const santa = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthTest: true, depthWrite: false }));
santa.scale.set(0.28, 0.28, 1);
world.add(santa);

function setSanta(lat, lng) { santa.position.copy(latLngToVec(lat, lng, EARTH_R + 0.055)); }
setSanta(90, 0);

// 3. Controls & Interaction
let targetRotX = 0.35, targetRotY = -1.2;
world.rotation.set(targetRotX, targetRotY, 0);
let isDragging = false, lastX = 0, lastY = 0, autoRotate = true, followSanta = true;
let activePinchDist = null;
const canvas = renderer.domElement;

canvas.addEventListener('pointerdown', e => { isDragging = true; autoRotate = false; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => {
  if (!isDragging) return;
  const zoomFactor = THREE.MathUtils.clamp((camera.position.z - EARTH_R) / 4.2, 0.14, 1.0);
  targetRotY += (e.clientX - lastX) * 0.007 * zoomFactor; targetRotX = THREE.MathUtils.clamp(targetRotX + (e.clientY - lastY) * 0.007 * zoomFactor, -1.45, 1.45);
  lastX = e.clientX; lastY = e.clientY;
});
canvas.addEventListener('pointerup', () => isDragging = false); canvas.addEventListener('pointercancel', () => isDragging = false);
canvas.addEventListener('wheel', e => { e.preventDefault(); targetZoom = THREE.MathUtils.clamp(targetZoom + e.deltaY * 0.0028, MIN_ZOOM, MAX_ZOOM); }, { passive: false });
canvas.addEventListener('touchstart', e => { if (e.touches.length === 2) { isDragging = false; activePinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); } }, { passive: true });
canvas.addEventListener('touchmove', e => { if (e.touches.length === 2 && activePinchDist !== null) { e.preventDefault(); const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); targetZoom = THREE.MathUtils.clamp(targetZoom + (activePinchDist - dist) * 0.012, MIN_ZOOM, MAX_ZOOM); activePinchDist = dist; } }, { passive: false });
canvas.addEventListener('touchend', () => activePinchDist = null);

$('zoomInBtn').addEventListener('click', () => targetZoom = THREE.MathUtils.clamp(targetZoom - 0.85, MIN_ZOOM, MAX_ZOOM));
$('zoomOutBtn').addEventListener('click', () => targetZoom = THREE.MathUtils.clamp(targetZoom + 0.85, MIN_ZOOM, MAX_ZOOM));
$('followBtn').addEventListener('click', () => { followSanta = !followSanta; $('followBtn').classList.toggle('active', followSanta); });

let currentMode = 0, targetForceDay = 0, targetForceNight = 0;
const sunModes = [{ icon: '◐', title: 'Live Day/Night (UTC)', td: 0, tn: 0 }, { icon: '☀', title: 'Always Day', td: 1, tn: 0 }, { icon: '☾', title: 'Always Night (City Lights)', td: 0, tn: 1 }];
$('sunModeBtn').addEventListener('click', () => {
  currentMode = (currentMode + 1) % sunModes.length; const m = sunModes[currentMode];
  targetForceDay = m.td; targetForceNight = m.tn;
  $('sunModeBtn').textContent = m.icon; $('sunModeBtn').title = m.title; $('sunModeBtn').classList.toggle('active', currentMode !== 0);
});

function resize() { const w = mapEl.clientWidth, h = mapEl.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
new ResizeObserver(resize).observe(mapEl); resize();

// 4. Mission Logic & UI Updates
let previewTimer = null, previewIndex = 0, previewProgress = 0, launchLogged = false;

function addFeed(icon, title, copy) {
  const item = document.createElement('div'); item.className = 'feed-item';
  item.innerHTML = `<div class="feed-icon">${icon}</div><div><strong>${title}</strong>${copy}</div>`;
  $('activityFeed').prepend(item);
  while ($('activityFeed').children.length > 5) $('activityFeed').lastElementChild.remove();
}

function updateCountdown() {
  const diff = LAUNCH_UTC - Date.now();
  if (diff <= 0) {
    ['days', 'hours', 'minutes', 'seconds'].forEach(id => $(id).textContent = '00');
    if (!previewTimer && !launchLogged) setMissionStarted(); return;
  }
  const d = Math.floor(diff / 86400000), h = Math.floor((diff % 86400000) / 3600000), m = Math.floor((diff % 3600000) / 60000), s = Math.floor((diff % 60000) / 1000);
  $('days').textContent = String(d).padStart(2, '0'); $('hours').textContent = String(h).padStart(2, '0');
  $('minutes').textContent = String(m).padStart(2, '0'); $('seconds').textContent = String(s).padStart(2, '0');
}

function setMissionStarted() {
  $('networkState').textContent = 'MISSION ACTIVE'; $('missionTag').textContent = 'IN FLIGHT'; $('mainStatus').textContent = 'Santa is on his way!';
  $('statusCopy').textContent = 'The global journey has begun. Follow the route as Santa makes his way around the world.';
  $('mapStatus').innerHTML = 'MISSION ACTIVE<br>LIVE SIMULATION';
  if (!launchLogged) { addFeed('🚀', 'Santa has departed!', 'Kiritimati, Kiribati • The journey begins.'); launchLogged = true; }
}

function showStop(i, p = 0) {
  const a = stops[i], b = stops[Math.min(i + 1, stops.length - 1)];
  const lat = a.lat + (b.lat - a.lat) * p;
  let dl = b.lng - a.lng; if (dl > 180) dl -= 360; else if (dl < -180) dl += 360;
  const lng = a.lng + dl * p;

  setSanta(lat, lng);
  if (followSanta && !isDragging) {
    targetRotX = THREE.MathUtils.clamp(THREE.MathUtils.degToRad(lat) * 0.85, -1.25, 1.25);
    targetRotY = THREE.MathUtils.degToRad(-lng - 90);
  }

  cityLabels.forEach((lbl, idx) => { lbl.active = (idx === i); lbl.el.classList.toggle('active', lbl.active); });

  $('location').textContent = a.name;
  $('coordinates').textContent = `${lat.toFixed(2)}°, ${lng.toFixed(2)}° • ${a.detail}`;
  $('countries').textContent = String(i + 1);
  $('gifts').textContent = (Math.round(a.gifts / 100000) / 10).toFixed(1) + 'M';
  
  const currentTotalMiles = a.dist + (haversineMiles(a.lat, a.lng, b.lat, b.lng) * p);
  $('distance').textContent = Math.round(currentTotalMiles).toLocaleString() + ' mi';
  $('speed').textContent = FLIGHT_MPH.toLocaleString() + ' mph';
  
  const pct = Math.min(100, ((i + p) / (stops.length - 1)) * 100);
  $('routeFill').style.width = pct + '%'; $('routePercent').textContent = Math.round(pct) + '% COMPLETE';
  $('mapStatus').innerHTML = 'SANTA IN TRANSIT<br>' + a.name.toUpperCase();
  $('mainStatus').textContent = 'Delivering Christmas magic';
  $('missionTag').textContent = 'IN FLIGHT'; $('networkState').textContent = 'MISSION ACTIVE';

  // Update HUD
  if (i < stops.length - 1 && previewTimer) {
    $('nextStopHud').classList.add('active');
    $('hudDestination').textContent = b.name;
    const milesLeft = haversineMiles(lat, lng, b.lat, b.lng);
    $('hudMiles').textContent = Math.round(milesLeft).toLocaleString() + ' mi';
    
    let secLeft = Math.max(1, Math.round((milesLeft / FLIGHT_MPH) * 3600));
    const hm = Math.floor(secLeft / 60); const hs = secLeft % 60;
    $('hudTime').textContent = hm > 0 ? `${hm}m ${hs}s` : `${hs}s`;
  } else {
    $('nextStopHud').classList.remove('active');
  }

  if (p === 0 && i !== 0) addFeed('🎁', 'Arrived near ' + a.name, 'Santa is making deliveries in the area.');
}

function startPreview() {
  if (previewTimer) clearInterval(previewTimer);
  autoRotate = false; previewIndex = 0; previewProgress = 0; launchLogged = false;
  setMissionStarted(); showStop(0, 0);
  
  // 45ms interval for a smooth ~4.5 minute journey across 255 stops
  previewTimer = setInterval(() => {
    previewProgress += 0.038; 
    if (previewProgress >= 1) {
      previewProgress = 0; previewIndex++;
      if (previewIndex >= stops.length - 1) {
        clearInterval(previewTimer); previewTimer = null; showStop(stops.length - 1, 0);
        $('mainStatus').textContent = 'Mission complete!'; $('missionTag').textContent = 'COMPLETE'; $('networkState').textContent = 'MISSION COMPLETE';
        $('statusCopy').textContent = 'Santa has completed the simulated journey and returned to the North Pole.';
        addFeed('🏁', 'Mission complete', 'Santa has returned to the North Pole.');
        return;
      }
    }
    showStop(previewIndex, previewProgress);
  }, 45);
}

function resetPreview() {
  if (previewTimer) clearInterval(previewTimer);
  previewTimer = null; previewIndex = 0; previewProgress = 0; launchLogged = false; autoRotate = true;
  setSanta(90, 0);
  cityLabels.forEach((lbl, idx) => { lbl.active = (idx === stops.length - 1); lbl.el.classList.toggle('active', lbl.active); });
  $('countries').textContent = '0'; $('gifts').textContent = '0'; $('distance').textContent = '0 mi'; $('speed').textContent = '—';
  $('location').textContent = 'North Pole 🎄'; $('coordinates').textContent = 'Awaiting takeoff • 90.00°, 0.00°';
  $('routeFill').style.width = '0%'; $('routePercent').textContent = '0% COMPLETE';
  $('mainStatus').textContent = 'Santa is preparing...'; $('missionTag').textContent = 'STANDBY'; $('networkState').textContent = 'SYSTEM READY';
  $('statusCopy').textContent = 'The North Pole team is getting everything ready. Tracking begins when Christmas arrives in the world’s earliest time zone.';
  $('mapStatus').innerHTML = 'AWAITING DEPARTURE<br>DEC 24 • 04:00 CST';
  $('nextStopHud').classList.remove('active');
  $('activityFeed').innerHTML = '<div class="feed-item"><div class="feed-icon">🛰️</div><div><strong>Tracking network initialized</strong>Waiting for the global launch window.</div></div><div class="feed-item"><div class="feed-icon">🌏</div><div><strong>First stop identified</strong>Kiritimati, Kiribati • UTC+14.</div></div>';
}

$('previewBtn').addEventListener('click', startPreview); $('resetBtn').addEventListener('click', resetPreview);
updateCountdown(); setInterval(updateCountdown, 1000);
setInterval(() => earthUniforms.sunDir.value.copy(getRealSunDirection()), 60000);
cityLabels[stops.length - 1].active = true; cityLabels[stops.length - 1].el.classList.add('active');

// 5. Main Render Loop
const tmpWorld = new THREE.Vector3(), tmpProj = new THREE.Vector3(), camDir = new THREE.Vector3();
function animate() {
  requestAnimationFrame(animate);
  if (autoRotate && !isDragging) targetRotY += 0.0011;
  world.rotation.x += (targetRotX - world.rotation.x) * 0.09; world.rotation.y += (targetRotY - world.rotation.y) * 0.09;
  camera.position.z += (targetZoom - camera.position.z) * 0.1;
  earthUniforms.forceDay.value += (targetForceDay - earthUniforms.forceDay.value) * 0.1;
  earthUniforms.forceNight.value += (targetForceNight - earthUniforms.forceNight.value) * 0.1;

  const spriteScale = THREE.MathUtils.clamp((camera.position.z - 1.5) * 0.06, 0.12, 0.34);
  santa.scale.set(spriteScale, spriteScale, 1);
  renderer.render(scene, camera);

  const w = mapEl.clientWidth, h = mapEl.clientHeight, zoomRatio = THREE.MathUtils.clamp((5.8 - camera.position.z) / 2.2, 0, 1);
  for (const item of cityLabels) {
    tmpWorld.copy(item.localPos).applyMatrix4(world.matrixWorld); camDir.copy(camera.position).sub(tmpWorld).normalize();
    const facing = tmpWorld.clone().normalize().dot(camDir);
    if (facing < 0.08) { item.el.style.opacity = '0'; continue; }
    const opacity = item.active ? THREE.MathUtils.clamp((facing - 0.08) * 3, 0, 1) : zoomRatio * THREE.MathUtils.clamp((facing - 0.12) * 2.5, 0, 1);
    if (opacity < 0.05) { item.el.style.opacity = '0'; continue; }
    tmpProj.copy(tmpWorld).project(camera);
    item.el.style.opacity = opacity.toFixed(2); item.el.style.transform = `translate(${(tmpProj.x * 0.5 + 0.5) * w}px, ${(-tmpProj.y * 0.5 + 0.5) * h}px) translate(-50%, -50%)`;
  }
}
animate();
