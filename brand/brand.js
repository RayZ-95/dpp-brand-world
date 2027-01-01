(() => {
'use strict';
const aiPieces=new Set(['w-turtleneck','w-wide-trousers','w-striped-shirt','w-midi-skirt','w-half-zip','w-run-shorts','w-rib-tank','w-wrap-skort','w-print-tee','w-denim-shorts','w-halter','w-ivory-cargos','m-turtleneck','m-pleated-trousers','m-brown-shirt','m-brown-trousers','m-rib-top','m-cargo-shorts','m-resort-shirt','m-pleated-shorts','m-yellow-tee','m-grey-joggers','m-striped-polo','m-grey-jeans']);
const pieceHost=document.getElementById('dpp');
if(window.STUDY&&window.STUDY.v==='b'&&pieceHost&&aiPieces.has(pieceHost.dataset.id)){
 location.replace((window.carryVersion|| (x=>x))('index.html'));
 return;
}
const products = {
 shirt: {
  id:'CS2026101', name:'Black Camp-Collar Shirt', line:'Technical Camp-Collar Shirt', color:'Black', price:'$1,150', weight:'265g',
  overview:'A camp-collar short-sleeve shirt with a chest patch pocket, a vertical zip pocket, and mesh under the shoulder. Metal snaps on the placket — for summer in the city or just outside it.',
  materials:['Shell: 70d stretch nylon plain weave, DWR','Mesh: 100% recycled polyester','Snaps and zip: YKK, matte black'],
  origin:{fabric:'Japan',dye:'Japan',made:'China'},
  sizes:['XS','S','M','L','XL'],
  features:['Water-repellent','Quick-dry','Mesh vent','4-way stretch'],
  pockets:['Chest patch pocket (zip)','Vertical zip pocket'],
  sustain:{recycled:'Mesh 100% recycled polyester · shell 40% recycled nylon',carbon:'9 kg CO2e',water:'620 L',cert:'bluesign® approved fabric',energy:'60% renewable energy'},
  care:['Machine wash 30°C gentle','Do not bleach','Tumble low or hang dry','Iron low','Do not dry-clean'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 bermuda: {
  id:'BS2026102', name:'Navy Cargo Bermuda', line:'Asymmetric Technical Bermuda Shorts', color:'Navy · Slate panel', price:'$1,280', weight:'340g',
  overview:'Below-knee cargo bermudas. A slate panel cuts across the left leg, a cargo zip sits on the right, and a webbing buckle adjusts the waist. Reflective piping follows the seams.',
  materials:['Shell: 4-way stretch nylon twill, DWR','Panel: recycled polyester ripstop','Belt: recycled nylon webbing · aluminium buckle'],
  origin:{fabric:'China',dye:'China',made:'Vietnam'},
  sizes:['28','30','32','34','36'],
  features:['Water-repellent','Abrasion-resistant','Reflective piping','Adjustable waist'],
  pockets:['Two zip hand pockets','Right-leg cargo zip','Back pocket'],
  sustain:{recycled:'Panels and webbing 100% recycled',carbon:'12 kg CO2e',water:'840 L',cert:'OEKO-TEX® Standard 100',energy:'55% renewable energy'},
  care:['Machine wash 30°C','Do not bleach','Hang dry','Do not iron reflective areas','Do not dry-clean'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 vest: {
  id:'VT2026103', name:'Charcoal Utility Vest', line:'Charcoal Utility Vest', color:'Charcoal', price:'$1,450', weight:'390g',
  overview:'A stand-collar utility vest. Mesh sits under the shoulder overlay, four zip pockets run chest to hem, and drawcords sit at the sides. Reflective tape outlines pockets and seams.',
  materials:['Shell: 3-layer nylon softshell','Mesh: 100% recycled polyester','Cords and toggles: recycled nylon'],
  origin:{fabric:'Korea',dye:'Korea',made:'China'},
  sizes:['XS','S','M','L','XL'],
  features:['Windproof','Water-repellent','Breathable','Reflective tape'],
  pockets:['Chest vertical zip','Chest square zip','Two hem zips'],
  sustain:{recycled:'Mesh 100% recycled · shell 30% recycled nylon',carbon:'14 kg CO2e',water:'910 L',cert:'bluesign® approved fabric',energy:'60% renewable energy'},
  care:['Machine wash 30°C gentle','Do not bleach','Hang dry','Do not iron','Do not dry-clean','Close all zips before washing'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 top: {
  id:'TP2026104', name:'Ivory Zip Top', line:'Ivory Cobalt Zip-Collar Tech Top', color:'Ivory · Navy · Cobalt', price:'$980', weight:'210g',
  overview:'A half-zip stand-collar short-sleeve top. Navy and cobalt panels on the shoulders, a horizontal zip pocket on the right chest, and side vents at the hem.',
  materials:['Shell: recycled polyester pique, UPF 40','Panel: stretch polyester','Zip: YKK, silver'],
  origin:{fabric:'Taiwan',dye:'Taiwan',made:'China'},
  sizes:['XS','S','M','L','XL'],
  features:['Moisture-wicking','UPF 40','4-way stretch','Anti-pilling'],
  pockets:['Right-chest horizontal zip'],
  sustain:{recycled:'Shell 100% recycled polyester',carbon:'7 kg CO2e',water:'480 L',cert:'GRS Global Recycled Standard',energy:'70% renewable energy'},
  care:['Machine wash 30°C','Do not bleach','Tumble low','Do not iron print or zip','Do not dry-clean'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 shorts: {
  id:'TS2026105', name:'Graphite Trail Shorts', line:'Graphite Trail Shorts', color:'Graphite · Cobalt', price:'$890', weight:'180g',
  overview:'Two-layer trail shorts. Graphite shell with cobalt side panels and reflective hem piping; a black liner underneath. Drawcord waist and a small zip at the back.',
  materials:['Outer: recycled polyester ripstop, DWR','Liner: recycled nylon · elastane','Drawcord: recycled polyester'],
  origin:{fabric:'Taiwan',dye:'Taiwan',made:'Vietnam'},
  sizes:['XS','S','M','L','XL'],
  features:['Lightweight','Quick-dry','Two-layer','Reflective piping'],
  pockets:['Back-waist zip','Liner side pocket'],
  sustain:{recycled:'Outer 100% recycled · liner 78% recycled',carbon:'6 kg CO2e',water:'410 L',cert:'GRS Global Recycled Standard',energy:'70% renewable energy'},
  care:['Machine wash 30°C','Do not bleach','Hang dry','Do not iron','Do not dry-clean','No fabric softener'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 trousers: {
  id:'HT2026106', name:'Stone Convertible Trousers', line:'Stone Gray Convertible Hiking Trousers', color:'Stone Gray', price:'$1,650', weight:'420g',
  overview:'Hiking trousers that zip off at the knee. Webbing buckle at the waist, a cargo zip on the right thigh, and drawcords at the hem. Cobalt zipper pulls stay usable in gloves.',
  materials:['Shell: stretch nylon twill, DWR','Knee zip: YKK two-way','Belt: recycled nylon webbing · aluminium buckle'],
  origin:{fabric:'China',dye:'China',made:'China'},
  sizes:['28','30','32','34','36'],
  features:['Zip-off legs','Water-repellent','Abrasion-resistant','UPF 50'],
  pockets:['Two zip hand pockets','Right-leg cargo zip','Two back pockets'],
  sustain:{recycled:'Webbing 100% recycled · shell 35% recycled nylon',carbon:'15 kg CO2e',water:'980 L',cert:'bluesign® approved fabric',energy:'55% renewable energy'},
  care:['Machine wash 30°C','Do not bleach','Hang dry','Iron low','Do not dry-clean','Close knee zips before washing'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 'w-bootcut': {
  id:'WT2026201', name:'Graphite Soft-Bootcut Trousers', line:'Graphite High-Waist Soft-Bootcut Performance Trousers', color:'Graphite', price:'$1,250', weight:'310g',
  overview:'High-waist soft-bootcut performance trousers. A hidden zip in the wide waistband, a close zip on the right thigh, and pale-grey reflective stitching on the seams.',
  materials:['Shell: recycled nylon · elastane 4-way knit, matte brushed','Waistband: double-layer high-stretch knit','Zip: YKK, matte'],
  origin:{fabric:'Taiwan',dye:'Taiwan',made:'China'},
  sizes:['XS','S','M','L','XL'],
  features:['4-way stretch','High-waist hold','Moisture-wicking','Reflective stitch'],
  pockets:['Hidden waistband zip','Right-leg zip'],
  sustain:{recycled:'Shell 76% recycled nylon',carbon:'8 kg CO2e',water:'560 L',cert:'GRS Global Recycled Standard',energy:'70% renewable energy'},
  care:['Machine wash 30°C gentle','Do not bleach','Lay flat to dry','Do not iron','Do not dry-clean','No fabric softener'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 'w-leggings': {
  id:'WL2026202', name:'Espresso 7/8 Leggings', line:'Espresso Sculpted 7/8 Performance Leggings', color:'Espresso · Grey panel', price:'$850', weight:'220g',
  overview:'Sculpted 7/8 leggings. Grey side panels run from waist to calf, close zip pockets sit on both thighs, and a small zip sits at the back of the waistband.',
  materials:['Shell: recycled polyester · elastane high-density knit','Panel: recycled nylon · elastane','Zip: YKK, silver'],
  origin:{fabric:'Taiwan',dye:'Taiwan',made:'Vietnam'},
  sizes:['XS','S','M','L','XL'],
  features:['Sculpted high waist','Opaque','Moisture-wicking','4-way stretch'],
  pockets:['Two thigh zips','Back waistband zip'],
  sustain:{recycled:'Shell 82% recycled polyester',carbon:'6 kg CO2e',water:'430 L',cert:'GRS Global Recycled Standard',energy:'70% renewable energy'},
  care:['Machine wash 30°C gentle','Do not bleach','Lay flat to dry','Do not iron','Do not dry-clean','No fabric softener'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 'w-zipneck': {
  id:'WZ2026203', name:'Ivory Cobalt Zip-Neck', line:'Ivory Cobalt Performance Zip-Neck Top', color:'Ivory · Cobalt · Grey', price:'$980', weight:'240g',
  overview:'A half-zip stand-collar long-sleeve. Cobalt at the shoulder and side, a dark-grey breathable panel under the arm, a vertical zip on the left chest, and reflective stitching at the elbow.',
  materials:['Shell: recycled polyester brushed knit, fleece inside','Panel: stretch polyester','Zip: YKK, silver'],
  origin:{fabric:'Taiwan',dye:'Taiwan',made:'China'},
  sizes:['XS','S','M','L','XL'],
  features:['Brushed warmth','Moisture-wicking','4-way stretch','Reflective stitch'],
  pockets:['Left-chest vertical zip'],
  sustain:{recycled:'Shell 100% recycled polyester',carbon:'8 kg CO2e',water:'520 L',cert:'GRS Global Recycled Standard',energy:'70% renewable energy'},
  care:['Machine wash 30°C','Do not bleach','Tumble low','Do not iron the zip','Do not dry-clean'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 'w-jacket': {
  id:'WJ2026204', name:'Ivory Lilac Training Jacket', line:'Ivory Lilac-Panel Zip Training Jacket', color:'Ivory · Lilac', price:'$1,850', weight:'330g',
  overview:'A slim stand-collar training jacket. Lilac panels run from chest to sleeve, pale-grey stitching follows the waist seams, two hidden zip pockets sit at the sides, and the cuffs have thumb holes.',
  materials:['Shell: recycled nylon · elastane brushed knit','Panel: recycled polyester · elastane','Zip: YKK, silver, two-way'],
  origin:{fabric:'Korea',dye:'Korea',made:'China'},
  sizes:['XS','S','M','L','XL'],
  features:['Slim fit','4-way stretch','Thumb holes','Moisture-wicking'],
  pockets:['Two hidden side zips'],
  sustain:{recycled:'Shell 74% recycled nylon · panel 100% recycled polyester',carbon:'10 kg CO2e',water:'680 L',cert:'bluesign® approved fabric',energy:'60% renewable energy'},
  care:['Machine wash 30°C gentle','Do not bleach','Lay flat to dry','Do not iron','Do not dry-clean','Close the zip before washing'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 'w-skort': {
  id:'WS2026205', name:'Ivory Technical Skort', line:'Ivory Technical Wrap Skort', color:'Ivory · Navy liner', price:'$1,080', weight:'260g',
  overview:'An asymmetric wrap skort. A crisp ivory shell, pleated on the right, a vertical zip with a cobalt pull on the left, and an adjustable webbing buckle. Navy liner shorts underneath.',
  materials:['Outer: recycled polyester · elastane twill, DWR','Liner: recycled nylon · elastane','Belt: recycled polyester webbing · aluminium buckle'],
  origin:{fabric:'China',dye:'China',made:'China'},
  sizes:['XS','S','M','L','XL'],
  features:['Water-repellent','Two-layer','Adjustable waist','Reflective tape'],
  pockets:['Left vertical zip','Liner side pocket'],
  sustain:{recycled:'Outer 100% recycled polyester · liner 78% recycled',carbon:'7 kg CO2e',water:'470 L',cert:'OEKO-TEX® Standard 100',energy:'65% renewable energy'},
  care:['Machine wash 30°C','Do not bleach','Hang dry','Iron the shell on low','Do not dry-clean'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 'w-vest': {
  id:'WV2026206', name:'Oxblood Technical Vest', line:"Women's Oxblood Technical Vest", color:'Oxblood', price:'$1,380', weight:'300g',
  overview:'A women\'s stand-collar softshell vest. Mesh under the shoulder overlay, a vertical zip on the chest, two angled zips at the waist, and pale-grey reflective stitching on the seams.',
  materials:['Shell: 3-layer nylon softshell, DWR','Mesh: 100% recycled polyester','Zip: YKK, silver, two-way'],
  origin:{fabric:'Korea',dye:'Korea',made:'China'},
  sizes:['XS','S','M','L','XL'],
  features:['Windproof','Water-repellent','Breathable','Reflective stitch'],
  pockets:['Chest vertical zip','Two angled waist zips'],
  sustain:{recycled:'Mesh 100% recycled · shell 30% recycled nylon',carbon:'11 kg CO2e',water:'720 L',cert:'bluesign® approved fabric',energy:'60% renewable energy'},
  care:['Machine wash 30°C gentle','Do not bleach','Hang dry','Do not iron','Do not dry-clean','Close all zips before washing'],
  auth:{status:'Verified',owner:'Brand stock · unsold',since:'2026-03-02',transfers:0}
 },
 "w-turtleneck": {"id": "WX2026207", "name": "Cream Rib Turtleneck", "line": "Cream Rib Turtleneck", "color": "Cream", "price": "$890", "weight": "230g", "overview": "A slim rib-knit turtleneck with a close neck and long sleeves. It sits flat under the jacket.", "materials": ["Knit: 90% merino wool · 10% cashmere"], "origin": {"fabric": "Italy", "dye": "Italy", "made": "China"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Slim fit", "Soft rib", "Temperature-regulating"], "pockets": ["No pockets"], "sustain": {"recycled": "15% recycled wool", "carbon": "9 kg CO2e", "water": "640 L", "cert": "Responsible Wool Standard", "energy": "60% renewable energy"}, "care": ["Hand wash cold or dry-clean", "Do not bleach", "Lay flat to dry", "Iron low inside out", "Store folded"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-wide-trousers": {"id": "WX2026208", "name": "Charcoal Wide-Leg Trousers", "line": "Charcoal Wide-Leg Trousers", "color": "Charcoal", "price": "$1,390", "weight": "480g", "overview": "High-waist wide-leg trousers with a pressed front crease, belt loops and slanted side pockets.", "materials": ["Shell: 70% wool · 30% recycled polyester", "Lining: recycled polyester"], "origin": {"fabric": "Italy", "dye": "Italy", "made": "China"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["High waist", "Pressed crease", "Fluid drape"], "pockets": ["Two side pockets", "Two back pockets"], "sustain": {"recycled": "30% recycled polyester", "carbon": "14 kg CO2e", "water": "920 L", "cert": "Responsible Wool Standard", "energy": "60% renewable energy"}, "care": ["Dry-clean only", "Do not bleach", "Do not tumble dry", "Iron low with a cloth", "Hang to rest between wears"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-striped-shirt": {"id": "WX2026209", "name": "Blue Stripe Cotton Shirt", "line": "Blue Stripe Cotton Shirt", "color": "Blue · White stripe", "price": "$780", "weight": "190g", "overview": "A straight cotton shirt with a pointed collar, fine blue stripes and white buttons.", "materials": ["Shell: 100% organic cotton poplin"], "origin": {"fabric": "Portugal", "dye": "Portugal", "made": "Portugal"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Breathable", "Crisp collar", "Straight fit"], "pockets": ["No pockets"], "sustain": {"recycled": "Buttons 50% recycled", "carbon": "6 kg CO2e", "water": "710 L", "cert": "GOTS certified cotton", "energy": "65% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Iron medium", "Do not dry-clean"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-midi-skirt": {"id": "WX2026210", "name": "Navy Slit Midi Skirt", "line": "Navy Slit Midi Skirt", "color": "Navy", "price": "$1,180", "weight": "410g", "overview": "A slim midi skirt with a high waist and a front slit that makes walking easy.", "materials": ["Shell: 65% wool · 35% recycled polyester", "Lining: recycled polyester"], "origin": {"fabric": "Italy", "dye": "Italy", "made": "China"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["High waist", "Front slit", "Fully lined"], "pockets": ["Two side pockets"], "sustain": {"recycled": "35% recycled polyester", "carbon": "12 kg CO2e", "water": "840 L", "cert": "Responsible Wool Standard", "energy": "60% renewable energy"}, "care": ["Dry-clean only", "Do not bleach", "Do not tumble dry", "Iron low with a cloth", "Hang to rest between wears"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-half-zip": {"id": "WX2026211", "name": "Cobalt Half-Zip Top", "line": "Cobalt Half-Zip Top", "color": "Cobalt · White", "price": "$920", "weight": "200g", "overview": "A close-fitting half-zip top with a stand collar and white side panels.", "materials": ["Shell: recycled polyester · elastane", "Zip: YKK, silver"], "origin": {"fabric": "Taiwan", "dye": "Taiwan", "made": "China"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Moisture-wicking", "4-way stretch", "Quick-dry"], "pockets": ["No pockets"], "sustain": {"recycled": "Shell 88% recycled polyester", "carbon": "7 kg CO2e", "water": "450 L", "cert": "GRS Global Recycled Standard", "energy": "70% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Do not iron", "Do not dry-clean", "No fabric softener"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-run-shorts": {"id": "WX2026212", "name": "Slate Two-Layer Running Shorts", "line": "Slate Two-Layer Running Shorts", "color": "Slate · Black liner", "price": "$790", "weight": "170g", "overview": "Two-layer running shorts with an elastic waist, reflective piping and a black liner.", "materials": ["Outer: recycled polyester", "Liner: recycled nylon · elastane"], "origin": {"fabric": "Taiwan", "dye": "Taiwan", "made": "Vietnam"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Lightweight", "Two-layer", "Reflective piping"], "pockets": ["Two side pockets"], "sustain": {"recycled": "Outer 100% recycled · liner 78% recycled", "carbon": "6 kg CO2e", "water": "400 L", "cert": "GRS Global Recycled Standard", "energy": "70% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Do not iron", "Do not dry-clean", "No fabric softener"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-rib-tank": {"id": "WX2026213", "name": "Ivory Rib Tank", "line": "Ivory Rib Tank", "color": "Ivory · Burgundy trim", "price": "$560", "weight": "130g", "overview": "A fitted rib tank with a high neckline and burgundy trim.", "materials": ["Knit: organic cotton · elastane"], "origin": {"fabric": "Portugal", "dye": "Portugal", "made": "Portugal"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Close fit", "Soft rib", "Breathable"], "pockets": ["No pockets"], "sustain": {"recycled": "No recycled content · organic cotton", "carbon": "4 kg CO2e", "water": "520 L", "cert": "GOTS certified cotton", "energy": "65% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Iron medium", "Do not dry-clean"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-wrap-skort": {"id": "WX2026214", "name": "Olive Wrap Skort", "line": "Olive Wrap Skort", "color": "Olive · Cobalt pull", "price": "$1,020", "weight": "250g", "overview": "A wrap skort with a webbing buckle, a side zip pocket and built-in shorts.", "materials": ["Outer: recycled nylon, DWR", "Liner: recycled nylon · elastane", "Belt: recycled polyester webbing"], "origin": {"fabric": "Korea", "dye": "Korea", "made": "China"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Water-repellent", "Built-in shorts", "Adjustable waist"], "pockets": ["Side zip pocket"], "sustain": {"recycled": "Outer 80% recycled nylon", "carbon": "8 kg CO2e", "water": "500 L", "cert": "bluesign® approved fabric", "energy": "60% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Do not iron", "Do not dry-clean", "No fabric softener"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-print-tee": {"id": "WX2026215", "name": "Ivory Graphic Tee", "line": "Ivory Graphic Tee", "color": "Ivory · Blue and burgundy print", "price": "$490", "weight": "190g", "overview": "A relaxed cotton tee with a small geometric print on the chest.", "materials": ["Shell: 100% organic cotton jersey"], "origin": {"fabric": "Portugal", "dye": "Portugal", "made": "Portugal"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Relaxed fit", "Soft jersey", "Breathable"], "pockets": ["No pockets"], "sustain": {"recycled": "No recycled content · organic cotton", "carbon": "5 kg CO2e", "water": "600 L", "cert": "GOTS certified cotton", "energy": "65% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Iron medium", "Do not dry-clean"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-denim-shorts": {"id": "WX2026216", "name": "Mid-Blue Denim Shorts", "line": "Mid-Blue Denim Shorts", "color": "Mid blue", "price": "$860", "weight": "420g", "overview": "Knee-length denim shorts with a high waist, patch pockets and contrast stitching.", "materials": ["Shell: 80% organic cotton · 20% recycled cotton denim"], "origin": {"fabric": "Japan", "dye": "Japan", "made": "China"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["High waist", "Durable denim", "Contrast stitch"], "pockets": ["Two patch pockets", "Two back pockets"], "sustain": {"recycled": "20% recycled cotton", "carbon": "10 kg CO2e", "water": "890 L", "cert": "GOTS certified cotton", "energy": "65% renewable energy"}, "care": ["Machine wash 30°C inside out", "Do not bleach", "Hang dry", "Iron medium", "Wash with dark colours"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-halter": {"id": "WX2026217", "name": "Dusty-Rose Halter Top", "line": "Dusty-Rose Halter Top", "color": "Dusty rose", "price": "$590", "weight": "140g", "overview": "A fitted rib halter top with a high neckline and open shoulders.", "materials": ["Knit: lyocell · organic cotton · elastane"], "origin": {"fabric": "Portugal", "dye": "Portugal", "made": "Portugal"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Close fit", "Soft rib", "4-way stretch"], "pockets": ["No pockets"], "sustain": {"recycled": "No recycled content · FSC-certified lyocell", "carbon": "4 kg CO2e", "water": "480 L", "cert": "OEKO-TEX® Standard 100", "energy": "65% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Iron medium", "Do not dry-clean"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "w-ivory-cargos": {"id": "WX2026218", "name": "Ivory Drawstring Trousers", "line": "Ivory Drawstring Trousers", "color": "Ivory", "price": "$1,120", "weight": "340g", "overview": "Loose, high-waist trousers with knee seams and drawcords at the hem.", "materials": ["Shell: 60% organic cotton · 40% recycled nylon", "Drawcord: recycled polyester"], "origin": {"fabric": "Japan", "dye": "Japan", "made": "China"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Loose fit", "Drawcord hem", "Lightweight"], "pockets": ["Two side pockets", "Two back pockets"], "sustain": {"recycled": "40% recycled nylon", "carbon": "9 kg CO2e", "water": "690 L", "cert": "bluesign® approved fabric", "energy": "60% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Iron medium", "Do not dry-clean"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-turtleneck": {"id": "MX2026107", "name": "Burgundy Merino Turtleneck", "line": "Burgundy Merino Turtleneck", "color": "Burgundy", "price": "$920", "weight": "280g", "overview": "A slim merino turtleneck with a folded neck and ribbed hem.", "materials": ["Knit: 100% merino wool"], "origin": {"fabric": "Italy", "dye": "Italy", "made": "China"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Slim fit", "Fine gauge", "Temperature-regulating"], "pockets": ["No pockets"], "sustain": {"recycled": "10% recycled wool", "carbon": "11 kg CO2e", "water": "720 L", "cert": "Responsible Wool Standard", "energy": "60% renewable energy"}, "care": ["Hand wash cold or dry-clean", "Do not bleach", "Lay flat to dry", "Iron low inside out", "Store folded"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-pleated-trousers": {"id": "MX2026108", "name": "Charcoal Pleated Wool Trousers", "line": "Charcoal Pleated Wool Trousers", "color": "Charcoal", "price": "$1,480", "weight": "560g", "overview": "Wide wool trousers with deep front pleats and a high waist.", "materials": ["Shell: 85% wool flannel · 15% recycled polyester"], "origin": {"fabric": "Italy", "dye": "Italy", "made": "China"}, "sizes": ["28", "30", "32", "34", "36"], "features": ["Wide leg", "Double pleats", "Fluid drape"], "pockets": ["Two side pockets", "Two back pockets"], "sustain": {"recycled": "15% recycled polyester", "carbon": "16 kg CO2e", "water": "1,010 L", "cert": "Responsible Wool Standard", "energy": "60% renewable energy"}, "care": ["Dry-clean only", "Do not bleach", "Do not tumble dry", "Iron low with a cloth", "Hang to rest between wears"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-brown-shirt": {"id": "MX2026109", "name": "Deep-Brown Cotton Shirt", "line": "Deep-Brown Cotton Shirt", "color": "Deep brown", "price": "$820", "weight": "240g", "overview": "A fitted long-sleeve shirt with a pointed collar and tonal buttons. Shown with a matching tie.", "materials": ["Shell: 100% organic cotton twill"], "origin": {"fabric": "Portugal", "dye": "Portugal", "made": "Portugal"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Fitted", "Soft twill", "Tonal buttons"], "pockets": ["No pockets"], "sustain": {"recycled": "Buttons 50% recycled", "carbon": "7 kg CO2e", "water": "760 L", "cert": "GOTS certified cotton", "energy": "65% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Iron medium", "Do not dry-clean"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-brown-trousers": {"id": "MX2026110", "name": "Deep-Brown Pleated Trousers", "line": "Deep-Brown Pleated Trousers", "color": "Deep brown", "price": "$1,450", "weight": "540g", "overview": "High-waist trousers with double pleats and a long, wide leg.", "materials": ["Shell: 75% wool · 25% recycled polyester"], "origin": {"fabric": "Italy", "dye": "Italy", "made": "China"}, "sizes": ["28", "30", "32", "34", "36"], "features": ["High waist", "Double pleats", "Wide leg"], "pockets": ["Two side pockets", "Two back pockets"], "sustain": {"recycled": "25% recycled polyester", "carbon": "15 kg CO2e", "water": "970 L", "cert": "Responsible Wool Standard", "energy": "60% renewable energy"}, "care": ["Dry-clean only", "Do not bleach", "Do not tumble dry", "Iron low with a cloth", "Hang to rest between wears"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-rib-top": {"id": "MX2026111", "name": "Beige Rib Top", "line": "Beige Rib Top", "color": "Beige · Burgundy neck", "price": "$680", "weight": "230g", "overview": "A close-fitting rib top with a burgundy band at the neck.", "materials": ["Knit: organic cotton · elastane"], "origin": {"fabric": "Portugal", "dye": "Portugal", "made": "Portugal"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Close fit", "Soft rib", "Breathable"], "pockets": ["No pockets"], "sustain": {"recycled": "No recycled content · organic cotton", "carbon": "6 kg CO2e", "water": "620 L", "cert": "GOTS certified cotton", "energy": "65% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Iron medium", "Do not dry-clean"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-cargo-shorts": {"id": "MX2026112", "name": "Brown Cargo Shorts", "line": "Brown Cargo Shorts", "color": "Brown", "price": "$980", "weight": "360g", "overview": "Above-knee cargo shorts with large side pockets and a front pleat.", "materials": ["Shell: 60% organic cotton · 40% recycled nylon"], "origin": {"fabric": "Japan", "dye": "Japan", "made": "China"}, "sizes": ["28", "30", "32", "34", "36"], "features": ["Durable", "Cargo pockets", "Regular fit"], "pockets": ["Two cargo pockets", "Two hand pockets"], "sustain": {"recycled": "40% recycled nylon", "carbon": "10 kg CO2e", "water": "730 L", "cert": "bluesign® approved fabric", "energy": "60% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Iron medium", "Do not dry-clean"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-resort-shirt": {"id": "MX2026113", "name": "Burgundy Short-Sleeve Shirt", "line": "Burgundy Short-Sleeve Shirt", "color": "Burgundy", "price": "$860", "weight": "200g", "overview": "A short-sleeve shirt with an open collar and white buttons. Shown over a dark tank.", "materials": ["Shell: 100% organic cotton"], "origin": {"fabric": "Portugal", "dye": "Portugal", "made": "Portugal"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Relaxed fit", "Open collar", "Breathable"], "pockets": ["No pockets"], "sustain": {"recycled": "Buttons 50% recycled", "carbon": "6 kg CO2e", "water": "680 L", "cert": "GOTS certified cotton", "energy": "65% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Iron medium", "Do not dry-clean"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-pleated-shorts": {"id": "MX2026114", "name": "Grey Pleated Shorts", "line": "Grey Pleated Shorts", "color": "Grey", "price": "$1,040", "weight": "310g", "overview": "Wide, knee-length shorts with front pleats and a long zip pocket on one leg.", "materials": ["Shell: recycled nylon, DWR", "Zip: YKK, matte black"], "origin": {"fabric": "Korea", "dye": "Korea", "made": "China"}, "sizes": ["28", "30", "32", "34", "36"], "features": ["Water-repellent", "Front pleats", "Wide leg"], "pockets": ["Two side pockets", "Leg zip pocket"], "sustain": {"recycled": "Shell 70% recycled nylon", "carbon": "9 kg CO2e", "water": "560 L", "cert": "bluesign® approved fabric", "energy": "60% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Do not iron", "Do not dry-clean", "No fabric softener"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-yellow-tee": {"id": "MX2026115", "name": "Pale-Yellow Tee", "line": "Pale-Yellow Tee", "color": "Pale yellow", "price": "$460", "weight": "200g", "overview": "A soft cotton tee with a round neck and an easy fit.", "materials": ["Shell: 100% organic cotton jersey"], "origin": {"fabric": "Portugal", "dye": "Portugal", "made": "Portugal"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Regular fit", "Soft jersey", "Breathable"], "pockets": ["No pockets"], "sustain": {"recycled": "No recycled content · organic cotton", "carbon": "5 kg CO2e", "water": "610 L", "cert": "GOTS certified cotton", "energy": "65% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Iron medium", "Do not dry-clean"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-grey-joggers": {"id": "MX2026116", "name": "Light-Grey Joggers", "line": "Light-Grey Joggers", "color": "Light grey", "price": "$980", "weight": "330g", "overview": "Loose joggers with a soft waist and drawcords at the hem.", "materials": ["Shell: 55% recycled nylon · 45% organic cotton", "Drawcord: recycled polyester"], "origin": {"fabric": "Japan", "dye": "Japan", "made": "China"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Loose fit", "Drawcord hem", "Lightweight"], "pockets": ["Two side pockets", "Back pocket"], "sustain": {"recycled": "55% recycled nylon", "carbon": "8 kg CO2e", "water": "590 L", "cert": "bluesign® approved fabric", "energy": "60% renewable energy"}, "care": ["Machine wash 30°C", "Do not bleach", "Hang dry", "Do not iron", "Do not dry-clean", "No fabric softener"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-striped-polo": {"id": "MX2026117", "name": "Blue Stripe Polo Knit", "line": "Blue Stripe Polo Knit", "color": "Cobalt · Ivory stripe", "price": "$940", "weight": "310g", "overview": "A cotton-knit polo with wide stripes, an ivory collar and a short button placket.", "materials": ["Knit: 100% organic cotton"], "origin": {"fabric": "Italy", "dye": "Italy", "made": "China"}, "sizes": ["XS", "S", "M", "L", "XL"], "features": ["Regular fit", "Soft knit", "Breathable"], "pockets": ["No pockets"], "sustain": {"recycled": "No recycled content · organic cotton", "carbon": "8 kg CO2e", "water": "740 L", "cert": "GOTS certified cotton", "energy": "65% renewable energy"}, "care": ["Hand wash cold or dry-clean", "Do not bleach", "Lay flat to dry", "Iron low inside out", "Store folded"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}},
 "m-grey-jeans": {"id": "MX2026118", "name": "Washed-Grey Jeans", "line": "Washed-Grey Jeans", "color": "Washed grey", "price": "$990", "weight": "620g", "overview": "Relaxed, straight jeans in a soft grey wash.", "materials": ["Shell: 80% organic cotton · 20% recycled cotton denim"], "origin": {"fabric": "Japan", "dye": "Japan", "made": "China"}, "sizes": ["28", "30", "32", "34", "36"], "features": ["Relaxed fit", "Soft wash", "Durable denim"], "pockets": ["Two front pockets", "Coin pocket", "Two back pockets"], "sustain": {"recycled": "20% recycled cotton", "carbon": "13 kg CO2e", "water": "1,050 L", "cert": "GOTS certified cotton", "energy": "65% renewable energy"}, "care": ["Machine wash 30°C inside out", "Do not bleach", "Hang dry", "Iron medium", "Wash with dark colours"], "auth": {"status": "Verified", "owner": "Brand stock · unsold", "since": "2026-03-02", "transfers": 0}}
};
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list = arr => `<ul>${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const rows = pairs => `<dl>${pairs.map(([k,v]) => `<div class="row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
window.brandProducts = products;
const host = document.getElementById('dpp');
if (!host) return;
const p = products[host.dataset.id];
if (!p) return;
host.innerHTML = `
 <div class="dpp-head"><span class="kicker">DIGITAL PRODUCT PASSPORT</span><p class="dpp-id">${esc(p.id)} · ${esc(p.line)}</p></div>
 <div class="dpp-tabs" aria-hidden="true"><span>Digital Twin</span><span>Authentication</span><span>Product Info</span><span>Supply Chain</span><span>Sustainability</span><span>Care Guide</span></div>
 <div class="dpp-grid">
  <section class="dpp-card"><h3>Authentication</h3><p class="verified"><i>✓</i>${esc(p.auth.status)}</p>${rows([['Product ID',p.id],['Made in',p.origin.made],['Current Owner',p.auth.owner],['Listed',p.auth.since],['Transfer Count',p.auth.transfers]])}</section>
  <section class="dpp-card"><h3>Product Info</h3><p class="overview">${esc(p.overview)}</p>${rows([['Color',p.color],['Price',p.price],['Weight',p.weight],['Sizes',p.sizes.join(' / ')]])}<h4>Core Features</h4>${list(p.features)}<h4>Pockets</h4>${list(p.pockets)}</section>
  <section class="dpp-card"><h3>Supply Chain</h3><h4>Fabric Composition</h4>${list(p.materials)}<h4>Origin</h4>${rows([['Fabric Origin',p.origin.fabric],['Dyeing',p.origin.dye],['Assembly',p.origin.made]])}</section>
  <section class="dpp-card"><h3>Sustainability</h3>${rows([['Recycled Materials',p.sustain.recycled],['Carbon Footprint',p.sustain.carbon],['Water Footprint',p.sustain.water],['Certification',p.sustain.cert],['Energy',p.sustain.energy]])}</section>
  <section class="dpp-card"><h3>Care Guide</h3>${list(p.care)}</section>
 </div>`;
})();
