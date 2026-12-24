import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const LAUNCH_UTC = Date.UTC(2026, 11, 24, 10, 0, 0); // 04:00 CST Dec 24
const EARTH_R = 2.0;
const MIN_ZOOM = 2.35;
const MAX_ZOOM = 10.5;
const FLIGHT_MPH = 15534;

const rawStops = [
  // Oceania / Pacific
  ["Kiritimati, Kiribati","Kiritimati","Line Islands",1.87,-157.42],["Apia, Samoa","Apia","Upolu",-13.83,-171.76],["Pago Pago, American Samoa","Pago Pago","Tutuila",-14.27,-170.70],["Nuku'alofa, Tonga","Nuku'alofa","Polynesia",-21.13,-175.20],["Suva, Fiji","Suva","Viti Levu",-18.14,178.44],["Nadi, Fiji","Nadi","Viti Levu",-17.80,177.41],["Funafuti, Tuvalu","Funafuti","Atoll",-8.51,179.19],["Tarawa, Kiribati","Tarawa","Gilbert Islands",1.42,173.15],["Majuro, Marshall Islands","Majuro","Micronesia",7.09,171.38],["Yaren, Nauru","Nauru","Micronesia",-0.54,166.92],["Auckland, New Zealand","Auckland","North Island",-36.85,174.76],["Hamilton, New Zealand","Hamilton","Waikato",-37.78,175.27],["Wellington, New Zealand","Wellington","Capital",-41.28,174.77],["Nelson, New Zealand","Nelson","South Island",-41.27,173.28],["Christchurch, New Zealand","Christchurch","Canterbury",-43.53,172.63],["Queenstown, New Zealand","Queenstown","Otago",-45.03,168.66],["Invercargill, New Zealand","Invercargill","Southland",-46.41,168.34],["Noumea, New Caledonia","Noumea","Melanesia",-22.27,166.45],["Port Vila, Vanuatu","Port Vila","Efate",-17.73,168.32],["Honiara, Solomon Islands","Honiara","Guadalcanal",-9.42,159.95],
  // Australia / PNG / East Asia
  ["Sydney, Australia","Sydney","NSW",-33.86,151.20],["Newcastle, Australia","Newcastle","NSW",-32.92,151.78],["Canberra, Australia","Canberra","ACT",-35.28,149.13],["Melbourne, Australia","Melbourne","Victoria",-37.81,144.96],["Hobart, Australia","Hobart","Tasmania",-42.88,147.32],["Adelaide, Australia","Adelaide","South Australia",-34.92,138.60],["Brisbane, Australia","Brisbane","Queensland",-27.47,153.02],["Gold Coast, Australia","Gold Coast","Queensland",-28.01,153.40],["Townsville, Australia","Townsville","Queensland",-19.25,146.81],["Cairns, Australia","Cairns","Tropical North",-16.92,145.77],["Darwin, Australia","Darwin","Northern Territory",-12.46,130.84],["Alice Springs, Australia","Alice Springs","Outback",-23.69,133.88],["Perth, Australia","Perth","Western Australia",-31.95,115.86],["Port Moresby, PNG","Port Moresby","Papua New Guinea",-9.44,147.18],["Lae, PNG","Lae","Morobe",-6.73,147.00],["Hagatna, Guam","Guam","Marianas",13.47,144.75],["Saipan, Northern Mariana Islands","Saipan","Micronesia",15.19,145.74],["Koror, Palau","Koror","Micronesia",7.34,134.47],
  ["Petropavlovsk, Russia","Petropavlovsk","Kamchatka",53.02,158.64],["Yuzhno-Sakhalinsk, Russia","Sakhalin","Sakhalin",46.95,142.73],["Vladivostok, Russia","Vladivostok","Primorsky",43.11,131.87],["Sapporo, Japan","Sapporo","Hokkaido",43.06,141.35],["Aomori, Japan","Aomori","Tohoku",40.82,140.74],["Sendai, Japan","Sendai","Miyagi",38.26,140.87],["Tokyo, Japan","Tokyo","Kanto",35.67,139.65],["Yokohama, Japan","Yokohama","Kanagawa",35.44,139.63],["Nagoya, Japan","Nagoya","Aichi",35.18,136.90],["Kyoto, Japan","Kyoto","Kansai",35.01,135.76],["Osaka, Japan","Osaka","Kansai",34.69,135.50],["Kobe, Japan","Kobe","Hyogo",34.69,135.18],["Hiroshima, Japan","Hiroshima","Chugoku",34.38,132.45],["Fukuoka, Japan","Fukuoka","Kyushu",33.59,130.40],["Nagasaki, Japan","Nagasaki","Kyushu",32.75,129.87],["Naha, Japan","Okinawa","Ryukyu",26.21,127.67],["Seoul, South Korea","Seoul","Capital Area",37.56,126.97],["Incheon, South Korea","Incheon","Gyeonggi",37.45,126.70],["Daejeon, South Korea","Daejeon","Chungcheong",36.35,127.38],["Daegu, South Korea","Daegu","Yeongnam",35.87,128.60],["Busan, South Korea","Busan","Yeongnam",35.17,129.07],["Jeju, South Korea","Jeju","Island Province",33.49,126.53],["Pyongyang, North Korea","Pyongyang","East Asia",39.03,125.75],
  // China / Taiwan / Philippines
  ["Harbin, China","Harbin","Heilongjiang",45.80,126.53],["Changchun, China","Changchun","Jilin",43.81,125.32],["Shenyang, China","Shenyang","Liaoning",41.80,123.43],["Beijing, China","Beijing","Capital",39.90,116.40],["Tianjin, China","Tianjin","Bohai",39.08,117.20],["Qingdao, China","Qingdao","Shandong",36.06,120.38],["Nanjing, China","Nanjing","Jiangsu",32.06,118.79],["Shanghai, China","Shanghai","Yangtze Delta",31.23,121.47],["Hangzhou, China","Hangzhou","Zhejiang",30.27,120.15],["Fuzhou, China","Fuzhou","Fujian",26.07,119.29],["Xiamen, China","Xiamen","Fujian",24.47,118.08],["Wuhan, China","Wuhan","Hubei",30.59,114.30],["Changsha, China","Changsha","Hunan",28.22,112.93],["Guangzhou, China","Guangzhou","Guangdong",23.12,113.26],["Shenzhen, China","Shenzhen","Pearl River Delta",22.54,114.05],["Hong Kong","Hong Kong","East Asia",22.31,114.16],["Macau","Macau","South Coast",22.19,113.54],["Haikou, China","Haikou","Hainan",20.03,110.32],["Kunming, China","Kunming","Yunnan",25.04,102.71],["Chongqing, China","Chongqing","Southwest",29.56,106.55],["Chengdu, China","Chengdu","Sichuan",30.65,104.06],["Xi'an, China","Xi'an","Shaanxi",34.34,108.93],["Urumqi, China","Urumqi","Xinjiang",43.82,87.61],
  ["Taipei, Taiwan","Taipei","North Taiwan",25.03,121.56],["Taichung, Taiwan","Taichung","Central Taiwan",24.14,120.67],["Tainan, Taiwan","Tainan","South Taiwan",22.99,120.21],["Kaohsiung, Taiwan","Kaohsiung","South Taiwan",22.62,120.31],
  ["Manila, Philippines","Manila","Luzon",14.59,120.98],["Quezon City, Philippines","Quezon City","Metro Manila",14.67,121.04],["Baguio, Philippines","Baguio","Cordillera",16.40,120.59],["Cebu City, Philippines","Cebu","Visayas",10.31,123.89],["Iloilo, Philippines","Iloilo","Panay",10.72,122.56],["Davao City, Philippines","Davao","Mindanao",7.19,125.45],["Zamboanga, Philippines","Zamboanga","Mindanao",6.92,122.07],
  // SE Asia / Indonesia
  ["Bandar Seri Begawan, Brunei","Brunei","Borneo",4.90,114.93],["Jayapura, Indonesia","Jayapura","Papua",-2.53,140.71],["Ambon, Indonesia","Ambon","Maluku",-3.69,128.18],["Manado, Indonesia","Manado","Sulawesi",1.48,124.84],["Makassar, Indonesia","Makassar","Sulawesi",-5.14,119.43],["Denpasar, Indonesia","Bali","Lesser Sunda",-8.65,115.21],["Kupang, Indonesia","Kupang","Timor",-10.17,123.58],["Surabaya, Indonesia","Surabaya","East Java",-7.25,112.75],["Yogyakarta, Indonesia","Yogyakarta","Java",-7.79,110.36],["Bandung, Indonesia","Bandung","West Java",-6.91,107.61],["Jakarta, Indonesia","Jakarta","Java",-6.20,106.84],["Palembang, Indonesia","Palembang","Sumatra",-2.99,104.75],["Padang, Indonesia","Padang","Sumatra",-0.94,100.36],["Medan, Indonesia","Medan","North Sumatra",3.59,98.67],["Banda Aceh, Indonesia","Banda Aceh","Sumatra",5.54,95.32],["Dili, Timor-Leste","Dili","Timor",-8.55,125.57],
  ["Kuching, Malaysia","Kuching","Sarawak",1.55,110.35],["Kota Kinabalu, Malaysia","Kota Kinabalu","Sabah",5.98,116.07],["Johor Bahru, Malaysia","Johor Bahru","Peninsular",1.49,103.74],["Kuala Lumpur, Malaysia","Kuala Lumpur","Malaysia",3.13,101.68],["George Town, Malaysia","Penang","Penang",5.41,100.32],["Singapore","Singapore","Southeast Asia",1.35,103.81],
  ["Ho Chi Minh City, Vietnam","HCMC","South Vietnam",10.82,106.62],["Da Nang, Vietnam","Da Nang","Central Vietnam",16.05,108.20],["Hanoi, Vietnam","Hanoi","Red River Delta",21.02,105.83],["Phnom Penh, Cambodia","Phnom Penh","Mekong",11.55,104.92],["Siem Reap, Cambodia","Siem Reap","Angkor",13.36,103.86],["Vientiane, Laos","Vientiane","Mekong River",17.97,102.60],["Luang Prabang, Laos","Luang Prabang","North Laos",19.88,102.13],["Bangkok, Thailand","Bangkok","Central Thailand",13.75,100.50],["Pattaya, Thailand","Pattaya","Gulf of Thailand",12.92,100.87],["Phuket, Thailand","Phuket","Andaman Sea",7.88,98.39],["Chiang Mai, Thailand","Chiang Mai","North Thailand",18.79,98.98],["Yangon, Myanmar","Yangon","Lower Burma",16.84,96.19],["Mandalay, Myanmar","Mandalay","Upper Burma",21.95,96.08],["Naypyidaw, Myanmar","Naypyidaw","Capital",19.76,96.06],
  // South Asia
  ["Dhaka, Bangladesh","Dhaka","Bengal",23.81,90.41],["Chittagong, Bangladesh","Chittagong","Coast",22.35,91.82],["Thimphu, Bhutan","Thimphu","Himalayas",27.47,89.63],["Kathmandu, Nepal","Kathmandu","Bagmati",27.71,85.32],["Pokhara, Nepal","Pokhara","Gandaki",28.20,83.98],["Colombo, Sri Lanka","Colombo","Western Province",6.92,79.86],["Kandy, Sri Lanka","Kandy","Central Province",7.29,80.63],["Male, Maldives","Male","Indian Ocean",4.17,73.50],
  ["Kolkata, India","Kolkata","West Bengal",22.57,88.36],["Patna, India","Patna","Bihar",25.59,85.13],["Bhubaneswar, India","Bhubaneswar","Odisha",20.29,85.82],["Guwahati, India","Guwahati","Assam",26.14,91.73],["Chennai, India","Chennai","Tamil Nadu",13.08,80.27],["Coimbatore, India","Coimbatore","Tamil Nadu",11.01,76.95],["Kochi, India","Kochi","Kerala",9.93,76.26],["Bangalore, India","Bangalore","Karnataka",12.97,77.59],["Mysore, India","Mysore","Karnataka",12.29,76.62],["Hyderabad, India","Hyderabad","Telangana",17.38,78.48],["Visakhapatnam, India","Visakhapatnam","Andhra Pradesh",17.68,83.21],["Pune, India","Pune","Maharashtra",18.52,73.85],["Nagpur, India","Nagpur","Maharashtra",21.14,79.08],["Mumbai, India","Mumbai","West Coast",19.07,72.87],["Surat, India","Surat","Gujarat",21.17,72.83],["Ahmedabad, India","Ahmedabad","Gujarat",23.02,72.57],["Indore, India","Indore","Madhya Pradesh",22.71,75.86],["Bhopal, India","Bhopal","Madhya Pradesh",23.25,77.41],["Jaipur, India","Jaipur","Rajasthan",26.91,75.78],["Jodhpur, India","Jodhpur","Rajasthan",26.23,73.02],["Lucknow, India","Lucknow","Uttar Pradesh",26.84,80.94],["Kanpur, India","Kanpur","Uttar Pradesh",26.44,80.33],["Agra, India","Agra","Uttar Pradesh",27.17,78.00],["Varanasi, India","Varanasi","Uttar Pradesh",25.31,82.97],["New Delhi, India","New Delhi","Capital",28.61,77.20],["Chandigarh, India","Chandigarh","North India",30.73,76.77],["Amritsar, India","Amritsar","Punjab",31.63,74.87],["Srinagar, India","Srinagar","Kashmir",34.08,74.79],
  ["Lahore, Pakistan","Lahore","Punjab",31.52,74.35],["Faisalabad, Pakistan","Faisalabad","Punjab",31.45,73.13],["Islamabad, Pakistan","Islamabad","Capital Territory",33.68,73.04],["Multan, Pakistan","Multan","Punjab",30.15,71.52],["Karachi, Pakistan","Karachi","Sindh",24.86,67.00],["Peshawar, Pakistan","Peshawar","Khyber",34.01,71.52],["Quetta, Pakistan","Quetta","Balochistan",30.17,66.97],["Kabul, Afghanistan","Kabul","Hindu Kush",34.55,69.20],["Kandahar, Afghanistan","Kandahar","South Afghanistan",31.62,65.71],["Herat, Afghanistan","Herat","West Afghanistan",34.35,62.20],
  // Central Asia & Russia
  ["Almaty, Kazakhstan","Almaty","Tien Shan",43.22,76.85],["Astana, Kazakhstan","Astana","North Kazakhstan",51.16,71.42],["Bishkek, Kyrgyzstan","Bishkek","Chuy Valley",42.87,74.59],["Dushanbe, Tajikistan","Dushanbe","Central Asia",38.55,68.77],["Tashkent, Uzbekistan","Tashkent","Uzbekistan",41.29,69.24],["Samarkand, Uzbekistan","Samarkand","Silk Road",39.65,66.97],["Ashgabat, Turkmenistan","Ashgabat","Karakum Desert",37.95,58.32],
  ["Krasnoyarsk, Russia","Krasnoyarsk","Siberia",56.01,92.85],["Novosibirsk, Russia","Novosibirsk","Siberia",55.00,82.93],["Omsk, Russia","Omsk","Irtysh River",54.98,73.36],["Tyumen, Russia","Tyumen","Ural",57.15,65.52],["Yekaterinburg, Russia","Yekaterinburg","Ural Mountains",56.83,60.60],["Chelyabinsk, Russia","Chelyabinsk","Ural",55.16,61.40],["Ufa, Russia","Ufa","Bashkortostan",54.73,55.95],["Kazan, Russia","Kazan","Tatarstan",55.79,49.10],["Samara, Russia","Samara","Volga River",53.20,50.15],["Volgograd, Russia","Volgograd","Volga",48.70,44.51],["Rostov-on-Don, Russia","Rostov","Don River",47.23,39.71],["Krasnodar, Russia","Krasnodar","Kuban",45.03,38.97],["Sochi, Russia","Sochi","Black Sea",43.59,39.72],
  // Middle East & Caucasus
  ["Baku, Azerbaijan","Baku","Caspian Sea",40.40,49.86],["Tbilisi, Georgia","Tbilisi","Caucasus",41.71,44.82],["Batumi, Georgia","Batumi","Black Sea",41.61,41.63],["Yerevan, Armenia","Yerevan","Ararat Plain",40.18,44.51],
  ["Tehran, Iran","Tehran","Alborz",35.68,51.38],["Mashhad, Iran","Mashhad","Khorasan",36.26,59.61],["Isfahan, Iran","Isfahan","Central Iran",32.65,51.66],["Shiraz, Iran","Shiraz","Fars",29.59,52.58],["Tabriz, Iran","Tabriz","East Azerbaijan",38.09,46.29],
  ["Muscat, Oman","Muscat","Gulf of Oman",23.58,58.40],["Salalah, Oman","Salalah","Dhofar",17.01,54.09],["Dubai, UAE","Dubai","Emirates",25.20,55.27],["Sharjah, UAE","Sharjah","Emirates",25.34,55.38],["Abu Dhabi, UAE","Abu Dhabi","Capital",24.45,54.37],["Doha, Qatar","Doha","Persian Gulf",25.28,51.53],["Manama, Bahrain","Manama","Middle East",26.22,50.58],["Kuwait City, Kuwait","Kuwait","Persian Gulf",29.37,47.97],
  ["Riyadh, Saudi Arabia","Riyadh","Najd",24.71,46.67],["Jeddah, Saudi Arabia","Jeddah","Red Sea Coast",21.48,39.19],["Mecca, Saudi Arabia","Mecca","Hejaz",21.38,39.85],["Medina, Saudi Arabia","Medina","Hejaz",24.47,39.61],["Dammam, Saudi Arabia","Dammam","Eastern Province",26.42,50.08],["Sana'a, Yemen","Sana'a","Yemen",15.36,44.20],["Aden, Yemen","Aden","Gulf of Aden",12.79,45.03],
  ["Baghdad, Iraq","Baghdad","Tigris",33.31,44.36],["Basra, Iraq","Basra","Shatt al-Arab",30.50,47.81],["Erbil, Iraq","Erbil","Kurdistan",36.19,44.01],["Damascus, Syria","Damascus","Levant",33.51,36.29],["Aleppo, Syria","Aleppo","North Syria",36.20,37.13],["Amman, Jordan","Amman","Middle East",31.95,35.92],["Aqaba, Jordan","Aqaba","Red Sea",29.52,35.00],["Jerusalem","Jerusalem","Levant",31.76,35.21],["Tel Aviv, Israel","Tel Aviv","Mediterranean",32.08,34.78],["Haifa, Israel","Haifa","North Israel",32.79,34.98],["Beirut, Lebanon","Beirut","Levant Coast",33.89,35.50],["Nicosia, Cyprus","Nicosia","Cyprus",35.18,33.38],
  // East & Southern Africa
  ["Victoria, Seychelles","Seychelles","Indian Ocean",-4.62,55.45],["Port Louis, Mauritius","Mauritius","Indian Ocean",-20.16,57.50],["Antananarivo, Madagascar","Antananarivo","Madagascar",-18.87,47.50],["Maputo, Mozambique","Maputo","Indian Ocean Coast",-25.96,32.57],["Beira, Mozambique","Beira","Sofala",-19.84,34.83],["Dar es Salaam, Tanzania","Dar es Salaam","Swahili Coast",-6.79,39.20],["Zanzibar City, Tanzania","Zanzibar","Island",-6.16,39.19],["Mombasa, Kenya","Mombasa","Coast",-4.04,39.66],["Nairobi, Kenya","Nairobi","East Africa",-1.29,36.82],["Kampala, Uganda","Kampala","Lake Victoria",0.34,32.58],["Kigali, Rwanda","Kigali","Rwanda",-1.94,30.06],["Bujumbura, Burundi","Bujumbura","Lake Tanganyika",-3.38,29.36],["Moroni, Comoros","Moroni","Comoros",-11.70,43.25],["Mogadishu, Somalia","Mogadishu","Horn of Africa",2.04,45.34],["Hargeisa, Somalia","Hargeisa","Somaliland",9.56,44.06],["Djibouti City, Djibouti","Djibouti","Horn of Africa",11.57,43.14],["Addis Ababa, Ethiopia","Addis Ababa","Highlands",9.03,38.74],["Asmara, Eritrea","Asmara","Eritrea",15.33,38.93],
  ["Lilongwe, Malawi","Lilongwe","Malawi",-13.96,33.77],["Lusaka, Zambia","Lusaka","Zambia",-15.38,28.32],["Livingstone, Zambia","Livingstone","Victoria Falls",-17.84,28.89],["Harare, Zimbabwe","Harare","Zimbabwe",-17.82,31.05],["Bulawayo, Zimbabwe","Bulawayo","Matabeleland",-20.14,28.58],["Gaborone, Botswana","Gaborone","Kalahari",-24.62,25.92],["Pretoria, South Africa","Pretoria","Gauteng",-25.74,28.18],["Johannesburg, South Africa","Johannesburg","South Africa",-26.20,28.04],["Durban, South Africa","Durban","KwaZulu-Natal",-29.85,31.02],["Cape Town, South Africa","Cape Town","Western Cape",-33.92,18.42],["Maseru, Lesotho","Maseru","Lesotho",-29.31,27.48],["Mbabane, Eswatini","Mbabane","Eswatini",-26.32,31.14],["Windhoek, Namibia","Windhoek","Khomas",-22.55,17.06],["Luanda, Angola","Luanda","West Coast",-8.83,13.23],
  // Central / West / North Africa
  ["Kinshasa, DRC","Kinshasa","Congo River",-4.44,15.26],["Lubumbashi, DRC","Lubumbashi","Katanga",-11.66,27.47],["Brazzaville, Congo","Brazzaville","Central Africa",-4.26,15.28],["Libreville, Gabon","Libreville","Equatorial Africa",0.41,9.45],["Yaounde, Cameroon","Yaounde","Central Africa",3.84,11.50],["Douala, Cameroon","Douala","Littoral",4.05,9.70],["Malabo, Equatorial Guinea","Malabo","Bioko",3.75,8.78],["Bangui, CAR","Bangui","Oubangui River",4.39,18.55],["N'Djamena, Chad","N'Djamena","Chad",12.11,15.05],
  ["Abuja, Nigeria","Abuja","Capital",9.07,7.39],["Lagos, Nigeria","Lagos","West Africa",6.52,3.37],["Kano, Nigeria","Kano","North Nigeria",12.00,8.59],["Port Harcourt, Nigeria","Port Harcourt","Rivers",4.81,7.00],["Niamey, Niger","Niamey","Niger River",13.51,2.11],["Cotonou, Benin","Cotonou","Benin",6.36,2.41],["Lome, Togo","Lome","Togo",6.12,1.22],["Accra, Ghana","Accra","Gulf of Guinea",5.60,-0.18],["Kumasi, Ghana","Kumasi","Ashanti",6.68,-1.62],["Abidjan, Ivory Coast","Abidjan","West Africa",5.35,-4.00],["Ouagadougou, Burkina Faso","Ouagadougou","Burkina Faso",12.36,-1.53],["Monrovia, Liberia","Monrovia","Atlantic Coast",6.31,-10.79],["Freetown, Sierra Leone","Freetown","Sierra Leone",8.46,-13.23],["Conakry, Guinea","Conakry","Guinea",9.53,-13.67],["Dakar, Senegal","Dakar","Cap-Vert",14.71,-17.46],["Banjul, Gambia","Banjul","Gambia",13.45,-16.57],["Praia, Cape Verde","Praia","Island Nation",14.93,-23.51],["Bamako, Mali","Bamako","Niger River",12.63,-8.00],["Nouakchott, Mauritania","Nouakchott","Mauritania",18.07,-15.96],
  ["Khartoum, Sudan","Khartoum","Nile",15.50,32.55],["Cairo, Egypt","Cairo","Nile River",30.04,31.23],["Alexandria, Egypt","Alexandria","Mediterranean",31.20,29.91],["Luxor, Egypt","Luxor","Upper Egypt",25.68,32.63],["Tripoli, Libya","Tripoli","Libya",32.88,13.19],["Benghazi, Libya","Benghazi","Cyrenaica",32.11,20.06],["Tunis, Tunisia","Tunis","North Africa",36.80,10.18],["Algiers, Algeria","Algiers","Mediterranean",36.75,3.05],["Oran, Algeria","Oran","Northwest Algeria",35.69,-0.63],["Rabat, Morocco","Rabat","Capital",34.02,-6.83],["Casablanca, Morocco","Casablanca","North Africa",33.57,-7.58],["Marrakesh, Morocco","Marrakesh","Morocco",31.62,-7.98],["Tangier, Morocco","Tangier","Gibraltar Strait",35.75,-5.83],
  // Heavily pruned Europe (Major cities and regional hubs only)
  ["Istanbul, Turkey","Istanbul","Eurasia",41.00,28.97],["Athens, Greece","Athens","Attica",37.98,23.72],["Sofia, Bulgaria","Sofia","Balkans",42.69,23.32],["Bucharest, Romania","Bucharest","Eastern Europe",44.42,26.10],["Kyiv, Ukraine","Kyiv","Ukraine",50.45,30.52],["Moscow, Russia","Moscow","Capital",55.75,37.61],["St. Petersburg, Russia","St. Petersburg","Baltic Sea",59.93,30.33],
  ["Helsinki, Finland","Helsinki","Uusimaa",60.16,24.93],["Tallinn, Estonia","Tallinn","Baltics",59.43,24.75],["Riga, Latvia","Riga","Latvia",56.94,24.10],["Vilnius, Lithuania","Vilnius","Lithuania",54.68,25.27],["Warsaw, Poland","Warsaw","Masovia",52.22,21.01],
  ["Belgrade, Serbia","Belgrade","Balkans",44.81,20.45],["Sarajevo, Bosnia","Sarajevo","Balkans",43.85,18.41],["Zagreb, Croatia","Zagreb","Croatia",45.81,15.98],["Budapest, Hungary","Budapest","Danube River",47.49,19.04],["Vienna, Austria","Vienna","Austria",48.20,16.37],["Prague, Czechia","Prague","Bohemia",50.07,14.43],
  ["Rome, Italy","Rome","Lazio",41.90,12.49],["Naples, Italy","Naples","Campania",40.85,14.26],["Milan, Italy","Milan","Lombardy",45.46,9.19],["Venice, Italy","Venice","Veneto",45.44,12.31],
  ["Zurich, Switzerland","Zurich","Switzerland",47.37,8.54],["Geneva, Switzerland","Geneva","Romandy",46.20,6.14],["Munich, Germany","Munich","Bavaria",48.13,11.58],["Berlin, Germany","Berlin","Germany",52.52,13.40],["Hamburg, Germany","Hamburg","North Germany",53.55,9.99],["Frankfurt, Germany","Frankfurt","Hesse",50.11,8.68],["Copenhagen, Denmark","Copenhagen","Zealand",55.67,12.56],["Oslo, Norway","Oslo","Scandinavia",59.91,10.75],["Stockholm, Sweden","Stockholm","Sweden",59.32,18.06],["Amsterdam, Netherlands","Amsterdam","North Holland",52.36,4.90],["Brussels, Belgium","Brussels","Belgium",50.85,4.35],
  ["Paris, France","Paris","Île-de-France",48.85,2.35],["Marseille, France","Marseille","Provence",43.29,5.36],["Lyon, France","Lyon","Rhône-Alpes",45.76,4.83],["Nice, France","Nice","Riviera",43.71,7.26],["Monaco","Monaco","Riviera",43.73,7.42],["Barcelona, Spain","Barcelona","Catalonia",41.38,2.16],["Madrid, Spain","Madrid","Iberian Peninsula",40.41,-3.70],["Seville, Spain","Seville","Andalusia",37.38,-5.98],["Lisbon, Portugal","Lisbon","Portugal",38.72,-9.13],["Porto, Portugal","Porto","Norte",41.15,-8.61],
  ["London, UK","London","England",51.50,-0.12],["Manchester, UK","Manchester","North West",53.48,-2.24],["Edinburgh, UK","Edinburgh","Scotland",55.95,-3.18],["Glasgow, UK","Glasgow","Scotland",55.86,-4.25],["Belfast, UK","Belfast","Northern Ireland",54.59,-5.93],["Dublin, Ireland","Dublin","Leinster",53.34,-6.26],["Reykjavik, Iceland","Reykjavik","Iceland",64.14,-21.94],["Nuuk, Greenland","Nuuk","Sermersooq",64.18,-51.69],
  // South America
  ["Fortaleza, Brazil","Fortaleza","Ceará",-3.73,-38.52],["Recife, Brazil","Recife","Pernambuco",-8.04,-34.88],["Salvador, Brazil","Salvador","Bahia",-12.97,-38.51],["Belo Horizonte, Brazil","Belo Horizonte","Minas Gerais",-19.92,-43.93],["Rio de Janeiro, Brazil","Rio","Southeast Brazil",-22.90,-43.17],["São Paulo, Brazil","São Paulo","Brazil",-23.55,-46.63],["Curitiba, Brazil","Curitiba","Paraná",-25.42,-49.27],["Porto Alegre, Brazil","Porto Alegre","Rio Grande",-30.03,-51.22],["Brasília, Brazil","Brasília","Federal District",-15.82,-47.92],["Goiânia, Brazil","Goiânia","Goiás",-16.68,-49.25],["Manaus, Brazil","Manaus","Amazonas",-3.11,-60.02],["Belém, Brazil","Belém","Pará",-1.45,-48.50],
  ["Montevideo, Uruguay","Montevideo","Uruguay",-34.90,-56.16],["Punta del Este, Uruguay","Punta del Este","Maldonado",-34.94,-54.92],["Buenos Aires, Argentina","Buenos Aires","Argentina",-34.60,-58.38],["Córdoba, Argentina","Córdoba","Central Argentina",-31.42,-64.18],["Rosario, Argentina","Rosario","Santa Fe",-32.94,-60.63],["Mendoza, Argentina","Mendoza","Cuyo",-32.89,-68.82],["Asunción, Paraguay","Asunción","Paraguay",-25.26,-57.63],["Santiago, Chile","Santiago","Andes",-33.44,-70.66],["Valparaíso, Chile","Valparaíso","Coast",-33.04,-71.62],["Antofagasta, Chile","Antofagasta","North Chile",-23.65,-70.39],["La Paz, Bolivia","La Paz","Altiplano",-16.48,-68.11],["Santa Cruz, Bolivia","Santa Cruz","Lowlands",-17.78,-63.18],["Lima, Peru","Lima","Pacific Coast",-12.04,-77.04],["Arequipa, Peru","Arequipa","South Peru",-16.40,-71.53],["Cusco, Peru","Cusco","Andes",-13.52,-71.96],["Quito, Ecuador","Quito","Pichincha",-0.22,-78.52],["Guayaquil, Ecuador","Guayaquil","Guayas",-2.18,-79.88],["Bogotá, Colombia","Bogotá","Colombia",4.71,-74.07],["Medellín, Colombia","Medellín","Antioquia",6.24,-75.56],["Cali, Colombia","Cali","Valle del Cauca",3.45,-76.53],["Barranquilla, Colombia","Barranquilla","Caribbean",10.96,-74.79],["Cartagena, Colombia","Cartagena","Bolívar",10.39,-75.48],["Caracas, Venezuela","Caracas","Capital District",10.48,-66.90],["Maracaibo, Venezuela","Maracaibo","Zulia",10.64,-71.61],["Georgetown, Guyana","Georgetown","Guyana",6.80,-58.15],["Paramaribo, Suriname","Paramaribo","Suriname",5.85,-55.20],["Cayenne, French Guiana","Cayenne","French Guiana",4.92,-52.31],
  // Caribbean & Central America
  ["Port of Spain, Trinidad","Port of Spain","Caribbean",10.66,-61.51],["Bridgetown, Barbados","Bridgetown","Barbados",13.10,-59.61],["Castries, St. Lucia","Castries","St. Lucia",14.01,-60.98],["San Juan, Puerto Rico","San Juan","Puerto Rico",18.46,-66.10],["Santo Domingo, DR","Santo Domingo","Hispaniola",18.48,-69.93],["Port-au-Prince, Haiti","Port-au-Prince","Haiti",18.53,-72.33],["Kingston, Jamaica","Kingston","Jamaica",17.97,-76.79],["Havana, Cuba","Havana","Cuba",23.11,-82.36],["Santiago de Cuba","Santiago de Cuba","Cuba",20.02,-75.82],["Nassau, Bahamas","Nassau","New Providence",25.04,-77.39],
  ["Panama City, Panama","Panama City","Panama",8.98,-79.51],["San José, Costa Rica","San José","Costa Rica",9.92,-84.09],["Managua, Nicaragua","Managua","Nicaragua",12.13,-86.25],["Tegucigalpa, Honduras","Tegucigalpa","Honduras",14.08,-87.20],["San Salvador, El Salvador","San Salvador","El Salvador",13.69,-89.19],["Guatemala City, Guatemala","Guatemala City","Guatemala",14.63,-90.52],["Belmopan, Belize","Belmopan","Belize",17.25,-88.76],
  // North America (East & Central)
  ["St. John's, Canada","St. John's","Newfoundland",47.56,-52.71],["Halifax, Canada","Halifax","Nova Scotia",44.64,-63.57],["Quebec City, Canada","Quebec City","Quebec",46.81,-71.20],["Montreal, Canada","Montreal","Quebec",45.50,-73.56],["Ottawa, Canada","Ottawa","Ontario",45.42,-75.69],["Toronto, Canada","Toronto","Ontario",43.65,-79.34],["Hamilton, Canada","Hamilton","Ontario",43.25,-79.87],["Winnipeg, Canada","Winnipeg","Manitoba",49.89,-97.13],
  ["Miami, USA","Miami","Florida",25.76,-80.19],["Orlando, USA","Orlando","Florida",28.53,-81.38],["Tampa, USA","Tampa","Florida",27.95,-82.45],["Atlanta, USA","Atlanta","Georgia",33.74,-84.38],["Savannah, USA","Savannah","Georgia",32.08,-81.09],["Charlotte, USA","Charlotte","North Carolina",35.22,-80.84],["Raleigh, USA","Raleigh","North Carolina",35.77,-78.63],["Richmond, USA","Richmond","Virginia",37.54,-77.43],["Washington DC, USA","Washington DC","Capital",38.90,-77.03],["Baltimore, USA","Baltimore","Maryland",39.29,-76.61],["Philadelphia, USA","Philadelphia","Pennsylvania",39.95,-75.16],["Pittsburgh, USA","Pittsburgh","Pennsylvania",40.44,-79.99],["New York, USA","New York","East Coast",40.71,-74.00],["Buffalo, USA","Buffalo","New York",42.88,-78.87],["Boston, USA","Boston","Massachusetts",42.36,-71.05],["Providence, USA","Providence","Rhode Island",41.82,-71.41],["Portland, USA","Portland","Maine",43.65,-70.25],
  ["Columbus, USA","Columbus","Ohio",39.96,-82.99],["Cleveland, USA","Cleveland","Ohio",41.49,-81.69],["Cincinnati, USA","Cincinnati","Ohio",39.10,-84.51],["Detroit, USA","Detroit","Michigan",42.33,-83.04],["Indianapolis, USA","Indianapolis","Indiana",39.76,-86.15],["Louisville, USA","Louisville","Kentucky",38.25,-85.75],["Nashville, USA","Nashville","Tennessee",36.16,-86.78],["Memphis, USA","Memphis","Tennessee",35.14,-90.04],["Chicago, USA","Chicago","Illinois",41.87,-87.62],["Milwaukee, USA","Milwaukee","Wisconsin",43.03,-87.90],["St. Louis, USA","St. Louis","Missouri",38.62,-90.19],["Kansas City, USA","Kansas City","Missouri",39.09,-94.57],["Omaha, USA","Omaha","Nebraska",41.25,-95.93],["Des Moines, USA","Des Moines","Iowa",41.58,-93.62],["Minneapolis, USA","Minneapolis","Minnesota",44.97,-93.26],
  ["New Orleans, USA","New Orleans","Louisiana",29.95,-90.07],["Little Rock, USA","Little Rock","Arkansas",34.74,-92.28],["Houston, USA","Houston","Texas",29.76,-95.36],["Dallas, USA","Dallas","Texas",32.77,-96.79],["Austin, USA","Austin","Texas",30.26,-97.74],["San Antonio, USA","San Antonio","Texas",29.42,-98.49],["El Paso, USA","El Paso","Texas",31.76,-106.48],["Oklahoma City, USA","Oklahoma City","Oklahoma",35.46,-97.51],["Tulsa, USA","Tulsa","Oklahoma",36.15,-95.99],
  // Mexico
  ["Monterrey, Mexico","Monterrey","Nuevo León",25.68,-100.31],["Mexico City, Mexico","Mexico City","Mexico",19.43,-99.13],["Puebla, Mexico","Puebla","Puebla",19.04,-98.20],["Guadalajara, Mexico","Guadalajara","Jalisco",20.65,-103.34],["Leon, Mexico","Leon","Guanajuato",21.12,-101.68],["Chihuahua, Mexico","Chihuahua","Northern Mexico",28.63,-106.08],["Ciudad Juarez, Mexico","Ciudad Juarez","Chihuahua",31.73,-106.48],["Hermosillo, Mexico","Hermosillo","Sonora",29.07,-110.95],["Tijuana, Mexico","Tijuana","Baja California",32.51,-117.00],["Cancun, Mexico","Cancun","Quintana Roo",21.16,-86.85],
  // North America (West) & North Pole
  ["Denver, USA","Denver","Colorado",39.73,-104.99],["Salt Lake City, USA","Salt Lake","Utah",40.76,-111.89],["Boise, USA","Boise","Idaho",43.61,-116.20],["Albuquerque, USA","Albuquerque","New Mexico",35.08,-106.65],["Phoenix, USA","Phoenix","Arizona",33.44,-112.07],["Tucson, USA","Tucson","Arizona",32.22,-110.92],["Las Vegas, USA","Las Vegas","Nevada",36.16,-115.13],["Reno, USA","Reno","Nevada",39.52,-119.81],
  ["San Diego, USA","San Diego","California",32.71,-117.16],["Los Angeles, USA","Los Angeles","California",34.05,-118.24],["San Jose, USA","San Jose","California",37.33,-121.88],["San Francisco, USA","San Francisco","California",37.77,-122.41],["Sacramento, USA","Sacramento","California",38.58,-121.49],["Portland, USA","Portland","Oregon",45.52,-122.67],["Seattle, USA","Seattle","Washington",47.60,-122.33],["Spokane, USA","Spokane","Washington",47.65,-117.42],
  ["Calgary, Canada","Calgary","Alberta",51.04,-114.07],["Edmonton, Canada","Edmonton","Alberta",53.54,-113.49],["Vancouver, Canada","Vancouver","British Columbia",49.28,-123.12],["Victoria, Canada","Victoria","British Columbia",48.42,-123.36],
  ["Juneau, USA","Juneau","Alaska",58.30,-134.41],["Anchorage, USA","Anchorage","Alaska",61.21,-149.90],["Fairbanks, USA","Fairbanks","Alaska",64.83,-147.71],
  ["Hilo, USA","Hilo","Hawaii",19.72,-155.09],["Kahului, USA","Kahului","Maui",20.89,-156.47],["Honolulu, USA","Honolulu","Hawaii",21.30,-157.85],["Lihue, USA","Lihue","Kauai",21.98,-159.37],
  ["North Pole","North Pole","Mission complete",90.00,0.00]
];

function haversineMiles(lat1, lon1, lat2, lon2) {
  const R = 3958.8;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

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

function latLngToVec(lat, lng, r = EARTH_R) {
  const phi = (90 - lat) * Math.PI / 180;
  const theta = (lng + 180) * Math.PI / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

function getRealSunDirection() {
  const now = new Date();
  const start = new Date(Date.UTC(now.getUTCFullYear(), 0, 0));
  const dayOfYear = Math.floor((now - start) / 86400000);
  const declination = -23.44 * Math.cos((2 * Math.PI / 365) * (dayOfYear + 10));
  const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
  return latLngToVec(declination, (12 - utcHours) * 15, 1).normalize();
}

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

const loader = new THREE.TextureLoader();
const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
let loadedCount = 0;
const checkLoaded = () => { if (++loadedCount >= 2) $('globeLoading').style.opacity = '0'; };
loader.load('https://cdn.jsdelivr.net/npm/three-globe@2.31.1/example/img/earth-blue-marble.jpg', tex => { tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso; earthUniforms.dayMap.value = tex; checkLoaded(); }, undefined, checkLoaded);
loader.load('https://cdn.jsdelivr.net/npm/three-globe@2.31.1/example/img/earth-night.jpg', tex => { tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso; earthUniforms.nightMap.value = tex; checkLoaded(); }, undefined, checkLoaded);

const starPos = [];
for (let i = 0; i < 2000; i++) {
  const r = THREE.MathUtils.randFloat(12, 32);
  const t = Math.random() * Math.PI * 2;
  const p = Math.acos(THREE.MathUtils.randFloatSpread(2));
  starPos.push(r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t));
}
const sg = new THREE.BufferGeometry();
sg.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xcfe4ff, size: 0.04, transparent: true, opacity: 0.8 }));
scene.add(stars);

// NEW: Magic Sparkle Trail System
const trailParticles = [];
const trailCount = 60;
for (let i = 0; i < trailCount; i++) {
  const p = new THREE.Mesh(new THREE.SphereGeometry(0.015, 4, 4), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  p.visible = false;
  world.add(p);
  trailParticles.push({ mesh: p, age: 0 });
}

const cityLabels = stops.map((stop, idx) => {
  const pos = latLngToVec(stop.lat, stop.lng, EARTH_R + 0.025);
  const el = document.createElement('div'); el.className = 'city-label'; el.textContent = stop.short; labelsLayer.appendChild(el);
  return { stop, idx, localPos: pos, el, active: false };
});

const sc = document.createElement('canvas'); sc.width = sc.height = 128;
const cx = sc.getContext('2d');
cx.shadowColor = '#ffd477'; cx.shadowBlur = 24; cx.font = '86px serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('🎅', 64, 66);
const santa = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthTest: true, depthWrite: false }));
santa.scale.set(0.28, 0.28, 1);
world.add(santa);

function setSanta(lat, lng) { santa.position.copy(latLngToVec(lat, lng, EARTH_R + 0.055)); }
setSanta(90, 0);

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

// NEW: Cinematic Mode Toggle
$('cinematicBtn').addEventListener('click', () => {
  document.body.classList.toggle('cinematic');
  setTimeout(resize, 50); // Give the DOM a beat to update grid before resizing canvas
});

// NEW: Procedural Audio Synthesizer (No external sound files required)
let audioCtx, windGain;
let isMuted = true;
function initAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  // 1. Wind synthesis (filtered white noise)
  const bufferSize = audioCtx.sampleRate * 2;
  const windBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const output = windBuffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    output[i] = (lastOut + (0.02 * white)) / 1.02; // Brown noise approximation
    lastOut = output[i];
    output[i] *= 3.5; 
  }
  const windSource = audioCtx.createBufferSource();
  windSource.buffer = windBuffer;
  windSource.loop = true;

  const windFilter = audioCtx.createBiquadFilter();
  windFilter.type = 'lowpass';
  windFilter.frequency.value = 400;

  const windMod = audioCtx.createOscillator();
  windMod.type = 'sine';
  windMod.frequency.value = 0.2; // Slow swooshing
  const windModGain = audioCtx.createGain();
  windModGain.gain.value = 250;
  windMod.connect(windModGain);
  windModGain.connect(windFilter.frequency);

  windGain = audioCtx.createGain();
  windGain.gain.value = 0;
  windSource.connect(windFilter).connect(windGain).connect(audioCtx.destination);
  windSource.start();
  windMod.start();

  // 2. Sleigh Bells (Rhythmic high-pitched oscillator bursts)
  function playBell() {
    if (isMuted || !missionActive) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(3200 + Math.random() * 300, audioCtx.currentTime);
    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + 0.2);
  }
  
  // Trot pattern
  setInterval(() => {
    playBell();
    setTimeout(playBell, 120);
    setTimeout(playBell, 280);
  }, 1000);
}

$('audioBtn').addEventListener('click', () => {
  if (!audioCtx) initAudio();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  isMuted = !isMuted;
  $('audioBtn').textContent = isMuted ? '🔇' : '🔊';
  if (windGain) windGain.gain.setTargetAtTime(isMuted ? 0 : 0.35, audioCtx.currentTime, 0.5);
});

let currentMode = 0, targetForceDay = 0, targetForceNight = 0;
const sunModes = [{ icon: '◐', title: 'Live Day/Night (UTC)', td: 0, tn: 0 }, { icon: '☀', title: 'Always Day', td: 1, tn: 0 }, { icon: '☾', title: 'Always Night (City Lights)', td: 0, tn: 1 }];
$('sunModeBtn').addEventListener('click', () => {
  currentMode = (currentMode + 1) % sunModes.length; const m = sunModes[currentMode];
  targetForceDay = m.td; targetForceNight = m.tn;
  $('sunModeBtn').textContent = m.icon; $('sunModeBtn').title = m.title; $('sunModeBtn').classList.toggle('active', currentMode !== 0);
});

function resize() { const w = mapEl.clientWidth, h = mapEl.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
new ResizeObserver(resize).observe(mapEl); resize();

let previewTimer = null, previewIndex = 0, previewProgress = 0, launchLogged = false, missionActive = false;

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
  missionActive = true;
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
  
  const pct = Math.min(1, (i + p) / (stops.length - 1));
  $('routeFill').style.width = (pct * 100) + '%'; $('routePercent').textContent = Math.round(pct * 100) + '% COMPLETE';
  $('mapStatus').innerHTML = 'SANTA IN TRANSIT<br>' + a.name.toUpperCase();
  $('mainStatus').textContent = 'Delivering Christmas magic';
  $('missionTag').textContent = 'IN FLIGHT'; $('networkState').textContent = 'MISSION ACTIVE';

  // NEW: Calculate simulated local Solar Time
  // Santa effectively chases solar midnight across the globe
  const simulatedUTC = LAUNCH_UTC + (pct * 24 * 3600 * 1000);
  const localOffsetMs = (lng / 15) * 3600 * 1000;
  const localDate = new Date(simulatedUTC + localOffsetMs);
  const hh = localDate.getUTCHours();
  const mm = String(localDate.getUTCMinutes()).padStart(2, '0');
  const ampm = hh >= 12 ? 'PM' : 'AM';
  const hh12 = hh % 12 || 12;

  if (i < stops.length - 1 && previewTimer) {
    $('nextStopHud').classList.add('active');
    $('hudDestination').textContent = b.name;
    $('hudLocalTime').textContent = `${hh12}:${mm} ${ampm} LOCAL`;
    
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
  
  // Wake up audio context if permitted
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  
  autoRotate = false; previewIndex = 0; previewProgress = 0; launchLogged = false;
  setMissionStarted(); showStop(0, 0);
  
  previewTimer = setInterval(() => {
    previewProgress += 0.22; 
    if (previewProgress >= 1) {
      previewProgress = 0; previewIndex++;
      if (previewIndex >= stops.length - 1) {
        clearInterval(previewTimer); previewTimer = null; missionActive = false; showStop(stops.length - 1, 0);
        $('mainStatus').textContent = 'Mission complete!'; $('missionTag').textContent = 'COMPLETE'; $('networkState').textContent = 'MISSION COMPLETE';
        $('statusCopy').textContent = 'Santa has completed the simulated journey and returned to the North Pole.';
        addFeed('🏁', 'Mission complete', 'Santa has returned to the North Pole.');
        return;
      }
    }
    showStop(previewIndex, previewProgress);
  }, 35);
}

function resetPreview() {
  if (previewTimer) clearInterval(previewTimer);
  previewTimer = null; previewIndex = 0; previewProgress = 0; launchLogged = false; autoRotate = true; missionActive = false;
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
  
  for (const p of trailParticles) p.mesh.visible = false;
}

$('previewBtn').addEventListener('click', startPreview); $('resetBtn').addEventListener('click', resetPreview);
updateCountdown(); setInterval(updateCountdown, 1000);
setInterval(() => earthUniforms.sunDir.value.copy(getRealSunDirection()), 60000);
cityLabels[stops.length - 1].active = true; cityLabels[stops.length - 1].el.classList.add('active');

const tmpWorld = new THREE.Vector3(), tmpProj = new THREE.Vector3(), camDir = new THREE.Vector3();
function animate() {
  requestAnimationFrame(animate);
  
  stars.rotation.y += 0.00015;
  stars.rotation.x += 0.00005;

  if (autoRotate && !isDragging) targetRotY += 0.0011;
  world.rotation.x += (targetRotX - world.rotation.x) * 0.09; world.rotation.y += (targetRotY - world.rotation.y) * 0.09;
  camera.position.z += (targetZoom - camera.position.z) * 0.1;
  earthUniforms.forceDay.value += (targetForceDay - earthUniforms.forceDay.value) * 0.1;
  earthUniforms.forceNight.value += (targetForceNight - earthUniforms.forceNight.value) * 0.1;

  const spriteScale = THREE.MathUtils.clamp((camera.position.z - 1.5) * 0.06, 0.12, 0.34);
  santa.scale.set(spriteScale, spriteScale, 1);
  renderer.render(scene, camera);

  // NEW: Emit and manage Magic Sparkle Trail particles
  if (missionActive && !isDragging) {
    // Spawn 2 particles per frame for a dense magical trail
    for(let k=0; k<2; k++) {
      const p = trailParticles.find(p => p.age <= 0) || trailParticles.reduce((a, b) => a.age > b.age ? a : b);
      p.mesh.position.copy(santa.position);
      p.mesh.position.x += (Math.random() - 0.5) * 0.05;
      p.mesh.position.y += (Math.random() - 0.5) * 0.05;
      p.mesh.position.z += (Math.random() - 0.5) * 0.05;
      p.age = 1.0;
      p.mesh.visible = true;
      p.mesh.material.color.setHex(Math.random() > 0.4 ? 0xffd477 : 0x55b8ff); // Mix gold and blue
    }
  }
  for (const p of trailParticles) {
    if (p.age > 0) {
      p.age -= 0.025; // fade speed
      p.mesh.scale.setScalar(p.age);
      p.mesh.material.opacity = p.age;
      if (p.age <= 0) p.mesh.visible = false;
    }
  }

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
