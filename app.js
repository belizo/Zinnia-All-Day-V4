/* ════════════════════════════════════════════════════════
   ZINNIA ALL DAY — app.js v4
   • Real Zinnia TV video data + CDN thumbnails
   • Distinct per-playlist colors (12-color palette)
   • Scheduled items visually greyed-out in Available panel
   • Queue + Calendar are ONE data source (playQueue)
   • No Vimeo API config
════════════════════════════════════════════════════════ */

// ─────────────────────────────────── CONSTANTS

const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

const GENRES = [
  'Daily Living','Animals','Caregiver Education','Exercise & Meditation',
  'Faith','Fun & Games','Holidays','Interests','Nature','Quizzes','Travel',
];

// 12 visually distinct colors — each new playlist gets the next one
const PL_COLORS = [
  '#3a7dc9', // blue
  '#2ea07b', // teal
  '#d46b2f', // amber
  '#8b4fba', // purple
  '#c94040', // red
  '#4a9e5c', // green
  '#b05090', // pink
  '#4e7ab5', // steel blue
  '#c8882a', // gold
  '#5a6ea8', // indigo
  '#3a9e9e', // cyan
  '#a05a30', // brown
];

const GENRE_BG = {
  'Daily Living':        '#cfe0f5',
  'Animals':             '#cff0d8',
  'Caregiver Education': '#fce0c8',
  'Exercise & Meditation':'#e4d6f5',
  'Faith':               '#fdefc8',
  'Fun & Games':         '#ffd6e0',
  'Holidays':            '#d6f0fa',
  'Interests':           '#e8f5d0',
  'Nature':              '#c8f0e0',
  'Quizzes':             '#fce8d0',
  'Travel':              '#d0e8f8',
};

// ─────────────────────────────────── REAL ZINNIA VIDEO DATA
// Thumbnails from Zinnia's public CDN (vhx.imgix.net)

const ZINNIA_VIDEOS = [
  { id:'z01', title:'Good Morning', duration:'5:13', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/20aeb1e5-f36d-4a88-93f5-c738493d9949?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Wake up slowly, watching people go through their morning routines.' },
  { id:'z02', title:'Good Morning with Friendly Messages', duration:'22:23', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/2126c742-61b6-410a-ac6a-ba2ea1bd01bd.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A gentle start to the day — waking up, washing up, eating, and moving.' },
  { id:'z03', title:'Good Night', duration:'8:56', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/fda6300e-7821-441e-9359-c66fd00a1242?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Wind down peacefully at the end of the day.' },
  { id:'z04', title:'Good Night with Friendly Messages', duration:'15:14', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/90295927-7499-4205-983e-c4f368e50977.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A calming bedtime routine with friendly reminders.' },
  { id:'z05', title:'Go Back to Sleep', duration:'4:28', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/2f8312bb-0f83-4e0f-91ed-4ca334c12a73?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Something to remind us it\'s still night — time to rest a little longer.' },
  { id:'z06', title:'Drink Water', duration:'8:27', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/a43eb938-98a3-4499-9260-443992bea252.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The best cue to stay hydrated is watching others do it.' },
  { id:'z07', title:'Drink Water with Friendly Messages', duration:'8:21', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/dc3524c7-e190-42d9-80c3-4b26d0397875.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Inspire hydration with a refreshing glass of water and friendly messages.' },
  { id:'z08', title:'Let\'s Drink Water', duration:'9:51', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/3ed3a437-64e0-4141-95d3-1771cd95281c.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Seeing people and animals quench their thirst is a great reminder for us.' },
  { id:'z09', title:'Brush Your Teeth', duration:'6:18', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/8f41ae2d-6889-4d91-9e56-17d97d4733ae?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Follow along as we enjoy the steps in brushing our teeth.' },
  { id:'z10', title:'Brush Your Teeth with Erin', duration:'2:45', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/8f41ae2d-6889-4d91-9e56-17d97d4733ae?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Erin leads us in brushing our teeth.' },
  { id:'z11', title:'Get Ready for Lunch', duration:'20:21', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/c5318b4c-edf1-421f-a6b8-b6891df476f6?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Get in the mood to eat by watching a variety of lunch foods.' },
  { id:'z12', title:'Get Ready to Shower', duration:'19:23', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/8f368a6f-e1bd-4b89-9b08-3cdad0b2736f?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A step-by-step guide to getting clean and refreshed.' },
  { id:'z13', title:'Let\'s Eat Lunch', duration:'6:32', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/d36af2de-1891-4fe0-bba0-25cf0f5e0c1c?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Enjoy people savoring a variety of lunch foods.' },
  { id:'z14', title:'Let\'s Eat Lunch with Friendly Messages', duration:'7:17', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/d36af2de-1891-4fe0-bba0-25cf0f5e0c1c?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Mealtime encouragement with friendly care messages.' },
  { id:'z15', title:'Let\'s Get Clean', duration:'9:30', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b8bb75c-964b-4dc4-be33-9fd44a3cfe12?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Videos of people taking showers and baths to help get us mentally prepared.' },
  { id:'z16', title:'Let\'s Get Dressed', duration:'8:24', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/e46196c5-0be9-461f-82cd-1e62297196d2?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Watching people dress themselves helps prepare us for changing our clothes.' },
  { id:'z17', title:'Men Get Dressed', duration:'9:15', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/f91d1533-646f-4db6-a98f-b4c56b03962d?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Men of all ages select and wear their outfits.' },
  { id:'z18', title:'Women Get Dressed', duration:'16:36', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/518bb722-aa06-4154-b837-65b60ab8f797?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Women choose their clothes and get ready for the day.' },
  { id:'z19', title:'Use the Toilet', duration:'7:16', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/fca31297-3196-4e93-8c52-40ef7d8b141d.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A straightforward guide to using the toilet independently.' },
  { id:'z20', title:'Let\'s Move', duration:'14:16', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/bd1f78da-4cf7-43e5-85b4-5989f8db7e78?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Get inspired to move with people doing stretches, walking, and more.' },
  { id:'z21', title:'Time for Medications', duration:'12:49', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/1d3a10ad-ab5a-4705-a25b-ddf279f52f64?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Friendly reminders to take medications on time.' },
  { id:'z22', title:'Personal Grooming', duration:'10:24', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/5e81ebcf-d45e-4121-b59e-f6a9322b993c.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Men and women wash up, do their hair and nails, and get dressed up.' },
  { id:'z23', title:'Primp & Polish', duration:'13:35', genre:'Daily Living', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Hair, nails, makeup — feeling put-together and proud.' },
  { id:'z30', title:'Dogs', duration:'7:54', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/49bb7752-9fd0-4e0e-9762-e0e83a0d6b09?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Enjoy the antics and adventures of man\'s best friend.' },
  { id:'z31', title:'Cats', duration:'9:00', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/07c17c08-dbde-414f-91bf-524338348f98.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Kittens and cats at their most playful, curious, and cuddly.' },
  { id:'z32', title:'Bunnies', duration:'9:34', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/c6105d0f-32cc-4634-8d1b-02e427bacfcd.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Enjoy munching, grooming and hopping with adorable rabbits.' },
  { id:'z33', title:'Birds', duration:'9:33', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/66fd8faa-f7c9-48a4-983b-12b444bde8bf.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A colorful journey through the world of birds.' },
  { id:'z34', title:'Butterflies', duration:'9:28', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/4d277361-5de5-4b6e-9ee1-a09856d133a2.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Butterflies dining on nectar and moving together in a flutter.' },
  { id:'z35', title:'Dolphins', duration:'9:29', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/faa9af9c-fa10-4780-9ac8-7c54e94350c6?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Dolphins leaping, swimming and playing in the ocean.' },
  { id:'z36', title:'Elephants', duration:'8:06', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/7450b166-eaa3-45f9-9bb4-6829fc935ad3?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The world\'s largest land animals — intelligent and deeply family-oriented.' },
  { id:'z37', title:'Equestrian', duration:'9:37', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/faf30e9a-20b3-440c-88c3-84a47684faac?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Horses, riders, and the beauty of equestrian sport.' },
  { id:'z38', title:'Nesting Hummingbirds', duration:'12:06', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/81d92591-0518-4d9f-8965-6b20b00da8ab?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Citizen scientist Eric Pittman shares footage of hummingbird nests.' },
  { id:'z39', title:'Name That Bird', duration:'10:24', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/ce021426-c3df-43fa-8d8a-c67fe45094d7.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Challenge yourself to identify both common and exotic birds.' },
  { id:'z40', title:'Name That Dog Breed', duration:'10:58', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/dce85ccc-a23b-4e21-b20a-7fa0f1555592.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'See if you can identify the breeds of these popular dogs.' },
  { id:'z41', title:'Kittens', duration:'9:34', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/cfce66a7-4864-4a80-967e-5306144a2b44?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Kitties exploring the world outside the nest, growing into playful cats.' },
  { id:'z42', title:'Puppies', duration:'9:58', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/9ab17c8f-a932-4bf9-92ae-0b29de60285c?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Young dogs exploring the world and being irresistibly adorable.' },
  { id:'z43', title:'Running Free', duration:'9:44', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/a5bf3e51-2512-4c47-8118-527034aacf90?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Gallop along with horses running free with their herds.' },
  { id:'z44', title:'Sleepy Animals', duration:'34:44', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/39d9c0ed-5a1c-4ec4-8865-8b12488c10f4?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Relax with animals who are all tuckered out and ready to snooze.' },
  { id:'z45', title:'People and Pets', duration:'9:59', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/f7174d07-2d65-4cc2-adc5-6b20aac1cc01?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'People interacting with dogs, cats, horses, bunnies — even a lizard!' },
  { id:'z46', title:'Undersea Creatures', duration:'10:27', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/c143e815-aee2-46da-a46c-e8727661a3ba?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Visit coral reefs and seabeds — manta rays, seahorses and more.' },
  { id:'z47', title:'African Safari', duration:'10:00', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/62450d11-dc78-40fd-aed2-76cbeebe50d3?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Get close to thriving wildlife — a trip of a lifetime!' },
  { id:'z48', title:'Wildlife Nature Walk', duration:'19:52', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/7416f7ac-74f5-4129-9aa8-b8c252736f1f?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A walk in the forest with birds, eagles, bears, moose, deer and more.' },
  { id:'z49', title:'Whales', duration:'9:57', genre:'Animals', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b449486-2865-4c44-8b4f-65e91337f9ee?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Follow whales as they breech and swim through the ocean with their young.' },
  { id:'z55', title:'Aurora Borealis', duration:'6:34', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/78320e14-aa24-4add-af42-bdd62f57bb57?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The stunning northern lights dancing across the night sky.' },
  { id:'z56', title:'Birds', duration:'9:33', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/66fd8faa-f7c9-48a4-983b-12b444bde8bf.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A colorful journey through the world of birds.' },
  { id:'z57', title:'Bloom', duration:'11:38', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/fbd1f4df-1507-4427-88e1-ac346a3afc4e.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Time-lapse videos of flowers blooming open to full glory.' },
  { id:'z58', title:'Butterflies', duration:'9:28', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/4d277361-5de5-4b6e-9ee1-a09856d133a2.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Butterflies dining on nectar and moving together in a flutter.' },
  { id:'z59', title:'Cliffs of Moher', duration:'7:59', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/1366633e-d2e2-4d4d-9a5c-470c7a2d1135.jpg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Spectacular cliffs in Ireland, home to 20 bird species.' },
  { id:'z60', title:'Fall Leaves', duration:'7:52', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/5ffda705-2a1a-4905-bc71-e431806c3ade?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Brilliant reds, oranges and golds of autumn foliage.' },
  { id:'z61', title:'Flower Fields', duration:'11:32', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/674fc8a8-f77e-4a50-85c0-559991fda355?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Fields of flowers from around the world soothe mind and soul.' },
  { id:'z62', title:'Flowers', duration:'9:43', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/62de1a59-7eb1-44c8-991b-891c016d1360.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A soothing visual bouquet of beautiful flower varieties.' },
  { id:'z63', title:'Life of the Butterfly', duration:'16:16', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/1de8c4e3-9263-4eb0-bdb8-afc15caba7c9.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The remarkable journey from caterpillar to butterfly.' },
  { id:'z64', title:'Lily Pond', duration:'14:28', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/7337f049-b071-47a9-b163-51596145e280?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Tranquil water lilies at a serene pond in Victoria, BC.' },
  { id:'z65', title:'Mountains', duration:'9:58', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/5bade8c6-6e42-4903-b9fa-1eb33d4497d5.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Sweeping mountain vistas from around the world.' },
  { id:'z66', title:'National Parks', duration:'9:54', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/3dc30ba0-564b-4efa-a17f-9f58c46208af?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Landmark locations in National Parks across the US and Canada.' },
  { id:'z67', title:'Nesting Hummingbirds', duration:'12:06', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/81d92591-0518-4d9f-8965-6b20b00da8ab?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Citizen scientist Eric Pittman shares footage of hummingbird nests.' },
  { id:'z68', title:'Night Sky', duration:'4:41', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/d8c5efac-2bc8-4cd0-aa4e-903b2325a144?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Feel the expansiveness of the universe with beautiful night skies.' },
  { id:'z69', title:'Outdoor Recreation', duration:'16:12', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/3feb6099-caf6-4d57-960b-b599282a4b07.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Hiking, camping, fishing, boating and roasting dinner on an open fire.' },
  { id:'z70', title:'Pacific Forest Walk', duration:'39:45', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/6390c8fe-8509-4c69-9efe-ff5729d84c87?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A leisurely walk through Capilano River Regional Park in BC.' },
  { id:'z71', title:'Roses', duration:'10:42', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/4bb91587-498f-4015-b648-4595c33b2ac4.jpg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The sumptuous elegance of roses in full bloom.' },
  { id:'z72', title:'Spring Flowers', duration:'17:23', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/6166cae7-1b63-4fda-a0a1-1fa72b826463?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Tulips, pansies, daffodils and more stunning spring flowers.' },
  { id:'z73', title:'Stone Balancing', duration:'32:12', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/2c04126e-7541-4bb5-b009-212c2014b97f?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The meditative art of balancing stones in nature.' },
  { id:'z74', title:'Sunrise', duration:'9:59', genre:'Nature', thumb:'https://vhx.imgix.net/zinniatv1/assets/cc041308-7636-4f0a-a338-cf4c82f8da3b.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Welcome the new day with beautiful sunrises from around the world.' },
  { id:'z80', title:'African Safari', duration:'10:00', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/62450d11-dc78-40fd-aed2-76cbeebe50d3?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Get close to thriving wildlife — a trip of a lifetime!' },
  { id:'z81', title:'Alaska', duration:'9:59', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/d39a2fba-8e31-4b96-877e-a40418208d11?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Surrounded by wilderness, Alaska is rich with natural and cultural treasures.' },
  { id:'z82', title:'Amsterdam', duration:'9:56', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/b52c9427-162d-4a0a-b1f4-64d6541de21c?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Enjoy the peaceful canals and bustling sights of Amsterdam.' },
  { id:'z83', title:'Austria', duration:'9:58', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/76e20c4f-60fd-45c9-aa25-38ade81514b8.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Austria\'s best landscapes, architecture, and local life.' },
  { id:'z84', title:'California Road Trip', duration:'21:12', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/060d61c8-ef3c-41ff-a90c-5c47cb3a8e8e?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'From San Diego north through cities and National Parks.' },
  { id:'z85', title:'Florence', duration:'9:46', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/19e6d5be-3878-4ad6-a4a8-67459a3d70e2.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Stroll through the art and architecture of beautiful Florence, Italy.' },
  { id:'z86', title:'Florida', duration:'10:01', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/65a60621-b8e5-4d56-be29-b6354f35c016.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Sunshine, beaches and the vibrant life of Florida.' },
  { id:'z87', title:'Greece', duration:'10:01', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/258d0530-3ac2-491a-81b0-dd4b6726332e.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The rugged beauty of Greece — stunning landscapes and whitewashed villages.' },
  { id:'z88', title:'Hawaii', duration:'10:00', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/25c9d22a-d9d0-4c7d-8226-3876b26bfeeb.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Snorkel, surf and relax in this Hawaiian vacation for the mind.' },
  { id:'z89', title:'Hawaiian Breeze', duration:'21:39', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/1982a963-2518-42fd-9870-27d1e28a1edf?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Soak up the vibe of the Hawaiian Islands — beaches, wildlife and aloha.' },
  { id:'z90', title:'London', duration:'9:56', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/507791ea-512a-4b24-916a-5135c0d00879?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Explore the iconic sights and culture of London.' },
  { id:'z91', title:'Malaysia', duration:'10:02', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/df876192-e299-4f10-9e66-9e81a94df0d0.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A colorful journey through the sights and culture of Malaysia.' },
  { id:'z92', title:'Mexico', duration:'10:00', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/8143ba38-529c-4f5a-9ce4-6dc7e2cef084.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Vibrant colors, food and culture from across Mexico.' },
  { id:'z93', title:'New York', duration:'9:58', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/0dfa7af6-6402-4cfe-a622-ab2aad14c1f6.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The energy and iconic landmarks of New York City.' },
  { id:'z94', title:'Northern India', duration:'44:43', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/fa47b555-c792-4bb4-95f1-e040710de522?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'From the Taj Mahal to the sacred Ganges — an unforgettable journey.' },
  { id:'z95', title:'Paris', duration:'3:27', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/170d0b4e-8342-42af-940f-062785a9893f?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A beautiful trip through the architecture and cuisine of Paris.' },
  { id:'z96', title:'San Francisco', duration:'9:44', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/333cfb47-c592-4b19-8a91-9f9b818ed2c7.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Golden Gate, cable cars and the hills of San Francisco.' },
  { id:'z97', title:'Seattle', duration:'6:52', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/a330c5ac-b477-406c-be2e-999e0ca88965?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Pike Place Market, the waterfront, and Seattle\'s vibrant spirit.' },
  { id:'z98', title:'Tokyo', duration:'9:53', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/b1163cf4-6c83-4434-84ad-21ad3223b7b1?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Ancient temples, neon streets, and the wonder of Tokyo.' },
  { id:'z99', title:'Venice', duration:'14:39', genre:'Travel', thumb:'https://vhx.imgix.net/zinniatv1/assets/099ff8ac-4db3-4515-a7e7-aaffdb4aadb8?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Gondolas, canals, and the timeless beauty of Venice.' },
  { id:'zi01', title:'Baking', duration:'7:55', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/109933a3-0804-4699-8611-ff56aebd626f.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Everyone\'s favorite baked goodies — measuring, mixing, and the oven.' },
  { id:'zi02', title:'Baseball', duration:'9:58', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/e1689fdb-9760-4e1d-a190-eaffcdbf4609?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Professional and amateur baseball players in action.' },
  { id:'zi03', title:'Coffee', duration:'9:59', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/209f5a2f-f728-4a06-a3ea-b2466dc78dc9.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'From bean to barista — a celebration of the world\'s favorite morning ritual.' },
  { id:'zi04', title:'Classic Cars', duration:'9:59', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Vintage automobiles and the culture around classic car collecting.' },
  { id:'zi05', title:'Farm', duration:'10:12', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'All the animals and activities of a busy, happy farm.' },
  { id:'zi06', title:'Grilling', duration:'8:02', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Sizzling food on the grill — the joy of outdoor cooking.' },
  { id:'zi07', title:'Hockey', duration:'7:33', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Fast-paced skating and the excitement of hockey.' },
  { id:'zi08', title:'Ice Cream', duration:'9:59', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Every flavor, every cone — a cool celebration of ice cream.' },
  { id:'zi09', title:'Motorcycles', duration:'30:32', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The open road and the freedom of motorcycle riding.' },
  { id:'zi10', title:'Needlecraft', duration:'9:53', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Knitting, crocheting and embroidery — the art of the needle.' },
  { id:'zi11', title:'Painting', duration:'9:48', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Artists at work, bringing color and life to the canvas.' },
  { id:'zi12', title:'Sewing', duration:'10:00', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Watch people sew all kinds of projects, from dresses to accessories.' },
  { id:'zi13', title:'Skating', duration:'8:02', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Ice skating and skiing through snowy winter scenes.' },
  { id:'zi14', title:'Soccer', duration:'13:00', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The beautiful game — goals, passes and teamwork around the world.' },
  { id:'zi15', title:'Sunday Drive', duration:'5:03', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'A relaxing drive through countryside and small towns.' },
  { id:'zi16', title:'The \'50s', duration:'9:59', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Nostalgia for the 1950s — music, fashion and life back then.' },
  { id:'zi17', title:'Vintage Commercials', duration:'23:28', genre:'Interests', thumb:'https://vhx.imgix.net/zinniatv1/assets/9c93234f-b7be-42ae-a63b-c866c191460f-1111d37b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Classic TV commercials from decades past — a fun trip down memory lane.' },
  { id:'zf01', title:'Just Fun', duration:'10:00', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/561ebf77-a4fd-4887-851b-dbf90a4ee40c?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Daily laughter — people and animals being silly and having a good time.' },
  { id:'zf02', title:'More Fun', duration:'9:55', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/0965c4ee-1289-4e22-98c5-e4b6a5db9949.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'More moments of joy, silliness and pure fun.' },
  { id:'zf03', title:'Famous Faces', duration:'8:07', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/4d35e4a9-7ed7-4ae3-965c-362ffdf5fc25.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'See if you can name these famous faces from history and pop culture.' },
  { id:'zf04', title:'Silly Jokes', duration:'8:10', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/4e9507f0-afd8-423e-a240-b9a967339604.jpg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Easy, funny jokes to share a smile and a laugh.' },
  { id:'zf05', title:'Popcorn Facts', duration:'8:08', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/2d8f35f3-e72c-4f1f-a93e-6e0ac28c680a?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Fun and surprising facts about everyone\'s favorite movie snack.' },
  { id:'zf06', title:'Shoes', duration:'9:52', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/b335f5f0-9a4d-4289-a977-7df800cc272d.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Look at footwear in a whole new way — with some historical trivia.' },
  { id:'zf07', title:'Name That Spring Flower', duration:'11:14', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/3afa9897-6b60-4403-890e-fb88af8e360d.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'How many of these spring flowers can you identify?' },
  { id:'zf08', title:'Name That Exotic Animal', duration:'10:11', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/215af82a-4674-467e-ad62-c4f5a24886fe.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Wild animals from around the world — how many can you name?' },
  { id:'zf09', title:'Let\'s Talk About the Farm', duration:'9:54', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/e60e3665-7649-4f33-a3af-2920c6926b5b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Stories and memories about farm life and growing up in the country.' },
  { id:'zf10', title:'Let\'s Talk About Picnics', duration:'9:48', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/e60e3665-7649-4f33-a3af-2920c6926b5b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Remember your favorite picnic spots and outdoor meals?' },
  { id:'zf11', title:'Let\'s Talk About a Sunday Drive', duration:'9:56', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/e60e3665-7649-4f33-a3af-2920c6926b5b.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Take a ride through history with discussion cues to kick off conversation.' },
  { id:'zf12', title:'Let\'s Talk About Winter Fun', duration:'12:16', genre:'Fun & Games', thumb:'https://vhx.imgix.net/zinniatv1/assets/1e1584de-348a-4f71-918a-59a09c0f5863?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Snow, sleds, hot cocoa — a gentle conversation about winter activities.' },
  { id:'zq01', title:'US Presidents Quiz', duration:'16:49', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/86e5af0d-9055-4941-847f-4d33e0b75115?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'How many presidents can you name? A fun, gentle challenge.' },
  { id:'zq02', title:'1960s Rock and Roll Quiz', duration:'11:55', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/26486b91-f090-4458-8e1a-ba3f57a9e2d3?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Test your knowledge of the music that defined a generation.' },
  { id:'zq03', title:'All About Dogs Quiz', duration:'13:00', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/b9d44014-3417-4853-99ed-f1c2e3b209be?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'How much do you know about man\'s best friend?' },
  { id:'zq04', title:'Birds of New England Quiz', duration:'11:28', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/a3178abd-0560-4bcb-b425-249c118da573?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Identify the beautiful birds of New England.' },
  { id:'zq05', title:'Christmas Traditions Quiz', duration:'12:52', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/14d6879a-0519-4be7-934e-8b0e72521d47?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Christmas traditions from around the world.' },
  { id:'zq06', title:'Gardening Quiz', duration:'11:51', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/8db56116-d28e-4452-bfbf-ac9b1235c8b2?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'How green is your thumb? Test your gardening knowledge.' },
  { id:'zq07', title:'Italian Food Quiz', duration:'8:37', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/0222c912-4734-4d25-9ae1-ddd395af1ff3?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Pasta, pizza, gelato — how well do you know Italian food?' },
  { id:'zq08', title:'New Year\'s Quiz', duration:'13:20', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/9947cc2c-3da2-4021-aac2-88d8ee06f74f?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Fun facts and traditions about New Year celebrations.' },
  { id:'zq09', title:'Thanksgiving Quiz', duration:'12:45', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/48ee899b-97d4-45b2-b3f1-c627031a3774?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'How much do you know about Thanksgiving history and traditions?' },
  { id:'zq10', title:'Valentine\'s Day Quiz', duration:'11:33', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/1cbf4d47-5a93-472f-a8c5-04195e511ccc?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Love, roses and chocolate — all things Valentine\'s Day.' },
  { id:'zq11', title:'Famous Places Quiz', duration:'9:55', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/6753773c-f20d-4cee-a4d2-9b9307fa3e8a.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Take a quick trip around the world to test your knowledge.' },
  { id:'zq12', title:'Discover Canada Quiz', duration:'11:34', genre:'Quizzes', thumb:'https://vhx.imgix.net/zinniatv1/assets/6753773c-f20d-4cee-a4d2-9b9307fa3e8a.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'How much do you know about our friendly neighbor to the north?' },
  { id:'zh01', title:'Thanksgiving', duration:'9:57', genre:'Holidays', thumb:'https://vhx.imgix.net/zinniatv1/assets/2602d382-902d-4bfa-9751-2424847c752e?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Enjoy the sights and sounds of Thanksgiving gatherings.' },
  { id:'zh02', title:'Thanksgiving Day', duration:'9:52', genre:'Holidays', thumb:'https://vhx.imgix.net/zinniatv1/assets/1be929a4-e0cc-46bc-a66e-dc07cb93850b?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The warmth of a traditional Thanksgiving celebration.' },
  { id:'zh03', title:'Holiday Tree', duration:'7:36', genre:'Holidays', thumb:'https://vhx.imgix.net/zinniatv1/assets/acc4e7b5-ecaa-4b53-a177-42e1cce69a3e?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Beautiful holiday trees decorated with care and tradition.' },
  { id:'zh04', title:'Holiday Flavors', duration:'6:03', genre:'Holidays', thumb:'https://vhx.imgix.net/zinniatv1/assets/1317303d-7e06-4a06-8cfa-bc368c3afca1?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Gingerbread, peppermint, eggnog — the tastes of the season.' },
  { id:'zh05', title:'Let\'s Talk About Christmas', duration:'11:04', genre:'Holidays', thumb:'https://vhx.imgix.net/zinniatv1/assets/df64f3ad-b85b-4d08-884e-94d8b7cfe9f2?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Share your favorite Christmas memories and traditions.' },
  { id:'zh06', title:'Let\'s Talk About Hanukkah', duration:'9:48', genre:'Holidays', thumb:'https://vhx.imgix.net/zinniatv1/assets/d8626979-25e8-4159-8f0b-7120952d09d6?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The festival of lights — candles, latkes and family.' },
  { id:'zh07', title:'Let\'s Talk About Thanksgiving', duration:'9:57', genre:'Holidays', thumb:'https://vhx.imgix.net/zinniatv1/assets/77f7d0ac-8b13-418d-aaae-a0e7ba3a4564?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Conversation starters about the holiday and what it means.' },
  { id:'zh08', title:'Let\'s Talk About Winter Fun', duration:'12:16', genre:'Holidays', thumb:'https://vhx.imgix.net/zinniatv1/assets/1e1584de-348a-4f71-918a-59a09c0f5863?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Snow, sleds, hot cocoa — all the best things about winter.' },
  { id:'zr01', title:'Faith and Gratitude', duration:'3:21', genre:'Faith', thumb:'https://vhx.imgix.net/zinniatv1/assets/79e11f84-f814-4bac-b39e-5185f99bf7a5?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Share in the joy of people feeling spiritual faith and gratitude.' },
  { id:'zr02', title:'Churches', duration:'10:01', genre:'Faith', thumb:'https://vhx.imgix.net/zinniatv1/assets/90aee31e-e4ae-481d-8b16-5ef1552c35a1.jpeg?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Beautiful churches from humble parishes to the greatest cathedrals.' },
  { id:'zr03', title:'Beatitudes', duration:'2:00', genre:'Faith', thumb:'https://vhx.imgix.net/zinniatv1/assets/ac266bc3-a5a7-4f0e-8755-45224d1d7dd6.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'The highest ideals of Jesus\' teachings on love and humility.' },
  { id:'zr04', title:'Old Testament Quiz', duration:'12:42', genre:'Faith', thumb:'https://vhx.imgix.net/zinniatv1/assets/ac266bc3-a5a7-4f0e-8755-45224d1d7dd6.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Test your knowledge of the Old Testament.' },
  { id:'zr05', title:'New Testament Quiz', duration:'12:47', genre:'Faith', thumb:'https://vhx.imgix.net/zinniatv1/assets/ac266bc3-a5a7-4f0e-8755-45224d1d7dd6.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Test your knowledge of the New Testament.' },
  { id:'zc01', title:'Coping with Repetition', duration:'7:00', genre:'Caregiver Education', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'How to respond with patience when someone repeats themselves.' },
  { id:'zc02', title:'Caregiver Self-Care', duration:'6:18', genre:'Caregiver Education', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Tips for caregivers to take care of their own wellbeing.' },
  { id:'zc03', title:'Dementia and Communication', duration:'9:58', genre:'Caregiver Education', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'How to connect and communicate with someone living with dementia.' },
  { id:'zc04', title:'Dementia and Emotions', duration:'5:00', genre:'Caregiver Education', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Understanding and responding to emotional changes in dementia.' },
  { id:'zc05', title:'Dementia and the Holidays', duration:'7:05', genre:'Caregiver Education', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'How to make the holidays meaningful and less stressful.' },
  { id:'zc06', title:'Depression and Apathy', duration:'6:35', genre:'Caregiver Education', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Recognizing and addressing low mood and lack of motivation.' },
  { id:'zc07', title:'Successful Bathing', duration:'6:00', genre:'Caregiver Education', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Making bath time comfortable, safe and respectful.' },
  { id:'zc08', title:'Helping with Hydration', duration:'5:17', genre:'Caregiver Education', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Tips for encouraging someone to drink enough water.' },
  { id:'zc09', title:'Slowing Progression', duration:'5:34', genre:'Caregiver Education', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Lifestyle strategies that may help slow dementia progression.' },
  { id:'zc10', title:'Fostering Security', duration:'5:44', genre:'Caregiver Education', thumb:'https://vhx.imgix.net/zinniatv1/assets/4b685078-4182-4330-aff5-04a4a1ec372b-a43f8e2e.png?auto=format%2Ccompress&fit=crop&h=360&q=70&w=640', desc:'Creating a safe and calming environment for people with dementia.' },
];

// ─────────────────────────────────── STATE

const state = {
  videos:           ZINNIA_VIDEOS,
  filteredVideos:   [...ZINNIA_VIDEOS],
  selectedVideoIds: new Set(),
  playlists:    JSON.parse(localStorage.getItem('zinnia_playlists') || '[]'),
  activePlaylistId: null,
  currentGenre: 'All',
  // Single source of truth for BOTH queue view and calendar view
  // Each item: { plId?, videoId?, day: '' | '0'–'6', time: 'HH:MM' | '', type: 'playlist'|'video' }
  playQueue:    JSON.parse(localStorage.getItem('zinnia_queue_v4') || '[]'),
  currentWeekStart: getWeekStart(new Date()),
  editingPlaylistId: null,
  editVideos:   [],
  queue:        [], // flat video list for player
  currentPlayerIdx: 0,
  isPlaying:    false,
  progressTimer: null,
  progressPct:  0,
  timePickerIdx: null,
};

// ─────────────────────────────────── BOOT

document.addEventListener('DOMContentLoaded', () => {
  migrateOldQueue();
  renderVideoGrid();
  renderPlaylists();
  renderBrowsePage();
  renderQueueSchedule();
  renderSchedule();
});

function migrateOldQueue() {
  // Migrate from v3 key if present
  const oldV3 = localStorage.getItem('zinnia_queue_v3');
  if (oldV3 && !localStorage.getItem('zinnia_queue_v4')) {
    localStorage.setItem('zinnia_queue_v4', oldV3);
    state.playQueue = JSON.parse(oldV3);
  }
  // Migrate legacy day/time/days fields -> slots array
  let dirty = false;
  state.playQueue.forEach(item => {
    if (!item.slots) {
      item.slots = [];
      const legacyDays = item.days && item.days !== '' ? item.days.split(',') : (item.day !== undefined ? [item.day] : []);
      if (item.time && legacyDays.length) {
        legacyDays.forEach(d => item.slots.push({ day: d, time: item.time }));
      } else if (item.time) {
        item.slots.push({ day: '', time: item.time });
      }
      delete item.day; delete item.days; delete item.time; delete item.durationMins;
      dirty = true;
    }
  });
  if (dirty) saveQueue();
}

// ─────────────────────────────────── PAGE NAVIGATION

function showPage(name) {
  // Reset play-now queue when navigating away from player
  if (name !== 'player') state.queue = [];
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name)?.classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.remove('active');
    if (a.dataset.page === name) a.classList.add('active');
  });
  // Always refresh both schedule views from shared state
  if (name === 'schedule')       { renderSchedule(); renderQueueSchedule(); }
  if (name === 'queue-schedule') { renderQueueSchedule(); renderDayCols(); }
  if (name === 'player')         { renderPlayerPage(); }
  if (name === 'browse')         { renderBrowsePage(); }
  if (name === 'playlists')      { renderPlaylists(); renderVideoGrid(); }
}

// ─────────────────────────────────── VIDEO GRID

function renderVideoGrid() {
  const grid = document.getElementById('videoGrid');
  grid.innerHTML = '';
  if (state.filteredVideos.length === 0) {
    const d = document.createElement('div');
    d.className = 'empty-card';
    d.innerHTML = '<p style="color:var(--muted)">No videos match your search. Try a different word.</p>';
    grid.appendChild(d);
    return;
  }
  state.filteredVideos.forEach(v => grid.appendChild(createVideoCard(v)));
}

function createVideoCard(video) {
  const sel = state.selectedVideoIds.has(video.id);
  const card = document.createElement('div');
  card.className = 'video-card' + (sel ? ' selected' : '');
  card.onclick = () => toggleVideoSelect(video);
  card.innerHTML = `
    <div class="video-thumb">
      <img src="${esc(video.thumb)}" alt="${esc(video.title)}" loading="lazy"
           onerror="this.style.display='none'" />
      <div class="thumb-overlay">
        <div class="thumb-play">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#072843"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </div>
        ${sel ? `<div class="selected-check"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></div>` : ''}
      </div>
    </div>
    <div class="video-meta">
      <h4>${esc(video.title)}</h4>
      <p class="duration">${video.duration}</p>
      <span class="genre-tag">${esc(video.genre)}</span>
    </div>`;
  return card;
}

function toggleVideoSelect(video) {
  if (state.selectedVideoIds.has(video.id)) state.selectedVideoIds.delete(video.id);
  else state.selectedVideoIds.add(video.id);
  updateSelectedUI();
  renderVideoGrid();
}

function removeFromSelection(id) {
  state.selectedVideoIds.delete(id);
  updateSelectedUI();
  renderVideoGrid();
}

function updateSelectedUI() {
  const count = state.selectedVideoIds.size;
  document.getElementById('selectedBadge').style.display = count ? 'inline-flex' : 'none';
  document.getElementById('selectedCount').textContent = count;

  // Show/hide Play Now button
  const playNowBtn = document.getElementById('playNowBtn');
  if (playNowBtn) playNowBtn.style.display = count ? 'inline-flex' : 'none';

  const list = document.getElementById('selectedVideosList');
  const msg  = document.getElementById('noSelectionMsg');
  list.innerHTML = '';
  const selected = state.videos.filter(v => state.selectedVideoIds.has(v.id));
  msg.style.display = selected.length ? 'none' : '';
  selected.forEach(v => {
    const d = document.createElement('div');
    d.className = 'sel-vid-item';
    d.innerHTML = `
      <img src="${esc(v.thumb)}" alt="" onerror="this.style.display='none'" />
      <span style="flex:1;line-height:1.3">${esc(v.title)}</span>
      <button class="remove-btn" onclick="event.stopPropagation();removeFromSelection('${v.id}')">
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        Remove
      </button>`;
    list.appendChild(d);
  });
}

// Play Now — immediately plays the current selection
function playNow() {
  if (!state.selectedVideoIds.size) { showToast('Pick at least one video first'); return; }
  const selected = state.videos.filter(v => state.selectedVideoIds.has(v.id));
  state.queue = selected;
  state.currentPlayerIdx = 0;
  showPage('player');
}

// ─────────────────────────────────── GENRE FILTER

function selectGenre(btn, genre) {
  document.querySelectorAll('#genrePills .pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  state.currentGenre = genre;
  filterVideos();
}

function filterVideos() {
  const q = (document.getElementById('videoSearch')?.value || '').toLowerCase();
  state.filteredVideos = state.videos.filter(v => {
    const genreOk = state.currentGenre === 'All' || v.genre === state.currentGenre;
    const textOk  = !q || v.title.toLowerCase().includes(q) || v.genre.toLowerCase().includes(q);
    return genreOk && textOk;
  });
  renderVideoGrid();
}

// ─────────────────────────────────── PLAYLISTS

function openSaveModal() {
  document.getElementById('playlistNameInput').value = '';
  document.getElementById('saveModal').classList.add('open');
  setTimeout(() => document.getElementById('playlistNameInput').focus(), 40);
}
function closeSaveModal() { document.getElementById('saveModal').classList.remove('open'); }

function savePlaylist() {
  const name = document.getElementById('playlistNameInput').value.trim();
  if (!name) { showToast('Please enter a playlist name'); return; }
  if (!state.selectedVideoIds.size) { showToast('Select at least one video first'); return; }
  const videos = state.videos.filter(v => state.selectedVideoIds.has(v.id));
  const color  = PL_COLORS[state.playlists.length % PL_COLORS.length];
  const pl = { id: 'pl_' + Date.now(), name, videos, color, createdAt: new Date().toISOString() };
  state.playlists.push(pl);
  persistPlaylists();
  renderPlaylists();
  closeSaveModal();
  state.selectedVideoIds.clear();
  updateSelectedUI();
  renderVideoGrid();
  showToast(`"${name}" saved with ${videos.length} video${videos.length !== 1 ? 's' : ''}! 🎉`);
}

function persistPlaylists() {
  localStorage.setItem('zinnia_playlists', JSON.stringify(state.playlists));
}

function renderPlaylists() {
  const list = document.getElementById('playlistList');
  list.innerHTML = '';
  if (!state.playlists.length) {
    list.innerHTML = '<p class="empty-msg" style="padding:6px 0">No playlists yet. Select videos above and save.</p>';
    return;
  }
  state.playlists.forEach(pl => {
    const qItem = state.playQueue.find(i => i.plId === pl.id);
    const inQueueNow = !!qItem;
    const item = document.createElement('div');
    item.className = 'playlist-item';
    item.style.background = pl.color;
    item.onclick = () => loadPlaylistIntoSelection(pl.id);
    item.innerHTML = `
      <div style="flex:1;min-width:0">
        <div class="pl-name">${esc(pl.name)}</div>
        <div class="pl-meta">${pl.videos.length} video${pl.videos.length !== 1 ? 's' : ''}
          ${inQueueNow ? `<span class="pl-scheduled-badge" style="margin-left:5px">In queue</span>` : ''}
        </div>
      </div>
      <div class="pl-actions">
        <button class="pl-btn" onclick="event.stopPropagation();openEditModal('${pl.id}')">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          Edit
        </button>
        <button class="pl-btn" onclick="event.stopPropagation();deletePlaylist('${pl.id}')">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
          Delete
        </button>
      </div>`;
    list.appendChild(item);
  });
}

function loadPlaylistIntoSelection(id) {
  const pl = state.playlists.find(p => p.id === id);
  if (!pl) return;
  state.selectedVideoIds = new Set(pl.videos.map(v => v.id));
  updateSelectedUI();
  renderVideoGrid();
  showToast(`"${pl.name}" loaded into selection`);
}

function deletePlaylist(id) {
  const pl = state.playlists.find(p => p.id === id);
  if (!pl || !confirm(`Delete "${pl.name}"?`)) return;
  state.playlists  = state.playlists.filter(p => p.id !== id);
  state.playQueue  = state.playQueue.filter(i => i.plId !== id);
  persistPlaylists();
  saveQueue();
  renderPlaylists();
  renderQueueSchedule();
  renderDayCols();
  renderSchedulePlaylists();
  showToast('Playlist deleted');
}

// ─────────────────────────────────── EDIT MODAL

let editDragSrcIdx = null;

function openEditModal(id) {
  const pl = state.playlists.find(p => p.id === id);
  if (!pl) return;
  state.editingPlaylistId = id;
  state.editVideos = pl.videos.map(v => ({ ...v }));
  document.getElementById('editModalDot').style.background = pl.color;
  document.getElementById('editPlaylistName').value = pl.name;
  renderEditList();
  renderEditAvailable();
  document.getElementById('editModal').classList.add('open');
}
function closeEditModal() {
  document.getElementById('editModal').classList.remove('open');
  state.editingPlaylistId = null;
  state.editVideos = [];
}

function renderEditList() {
  const el = document.getElementById('editPlaylistVideos');
  el.innerHTML = '';
  const count = state.editVideos.length;
  document.getElementById('editVideoCount').textContent = `${count} video${count !== 1 ? 's' : ''}`;
  if (!count) { el.innerHTML = '<p class="empty-msg">No videos yet.</p>'; return; }
  state.editVideos.forEach((v, idx) => {
    const row = document.createElement('div');
    row.className = 'ev-item';
    row.draggable = true;
    row.dataset.idx = idx;
    row.innerHTML = `
      <span class="ev-handle" title="Drag to reorder">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="9" y1="6" x2="15" y2="6"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="18" x2="15" y2="18"/></svg>
      </span>
      <img src="${esc(v.thumb)}" alt="" onerror="this.style.display='none'" />
      <span class="ev-title">${esc(v.title)}</span>
      <span class="ev-dur">${v.duration}</span>
      <button class="ev-remove" onclick="removeFromEditList(${idx})">
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        Remove
      </button>`;
    row.addEventListener('dragstart', e => { editDragSrcIdx = idx; row.classList.add('dragging-ev'); e.dataTransfer.effectAllowed='move'; });
    row.addEventListener('dragend',   () => { row.classList.remove('dragging-ev'); editDragSrcIdx = null; });
    row.addEventListener('dragover',  e => { e.preventDefault(); row.classList.add('drag-over-ev'); });
    row.addEventListener('dragleave', () => row.classList.remove('drag-over-ev'));
    row.addEventListener('drop', e => {
      e.preventDefault(); row.classList.remove('drag-over-ev');
      if (editDragSrcIdx !== null && editDragSrcIdx !== idx) {
        const moved = state.editVideos.splice(editDragSrcIdx, 1)[0];
        state.editVideos.splice(idx, 0, moved);
        renderEditList();
      }
    });
    el.appendChild(row);
  });
}

function removeFromEditList(idx) { state.editVideos.splice(idx,1); renderEditList(); renderEditAvailable(); }

function renderEditAvailable() {
  const el = document.getElementById('editAvailableVideos');
  const q  = (document.getElementById('editSearch')?.value || '').toLowerCase();
  el.innerHTML = '';
  const inIds = new Set(state.editVideos.map(v => v.id));
  const filtered = state.videos.filter(v => !q || v.title.toLowerCase().includes(q));
  if (!filtered.length) { el.innerHTML = '<p class="empty-msg">No videos found.</p>'; return; }
  filtered.forEach(v => {
    const already = inIds.has(v.id);
    const row = document.createElement('div');
    row.className = 'ev-add-item' + (already ? ' already-in' : '');
    row.innerHTML = `
      <img src="${esc(v.thumb)}" alt="" onerror="this.style.display='none'" />
      <span class="ev-title">${esc(v.title)}</span>
      <span class="ev-dur">${v.duration}</span>
      <button class="ev-add-btn" ${already ? 'disabled' : ''} onclick="addToEditList('${v.id}')">
        ${already
          ? `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg> Added`
          : `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Add`}
      </button>`;
    el.appendChild(row);
  });
}

function addToEditList(videoId) {
  if (state.editVideos.find(v => v.id === videoId)) { showToast('This video is already in the playlist'); return; }
  const v = state.videos.find(v => v.id === videoId);
  if (v) { state.editVideos.push({ ...v }); renderEditList(); renderEditAvailable(); }
}
function filterEditVideos() { renderEditAvailable(); }

function saveEditedPlaylist() {
  const pl = state.playlists.find(p => p.id === state.editingPlaylistId);
  if (!pl) return;
  pl.name   = document.getElementById('editPlaylistName').value.trim() || pl.name;
  pl.videos = state.editVideos;
  persistPlaylists();
  renderPlaylists();
  renderSchedulePlaylists();
  renderQueueSchedule();
  closeEditModal();
  showToast(`"${pl.name}" updated`);
}

// ─────────────────────────────────── QUEUE SCHEDULE (PRIMARY VIEW)

let qsDragFromPlId   = null;
let qsDragFromQueueIdx = null;

function renderQueueSchedule() {
  renderQsAvailable();
  renderQsVideos();
  renderQsQueue();
  renderQsSummary();
}

function switchQsTab(btn, tab) {
  document.querySelectorAll('#page-queue-schedule .qs-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('qsTabPlaylists').style.display = tab === 'playlists' ? '' : 'none';
  document.getElementById('qsTabVideos').style.display    = tab === 'videos'    ? '' : 'none';
  if (tab === 'videos') renderQsVideos();
}

function switchCalTab(btn, tab) {
  document.querySelectorAll('#page-schedule .qs-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('calTabPlaylists').style.display = tab === 'playlists' ? '' : 'none';
  document.getElementById('calTabVideos').style.display    = tab === 'videos'    ? '' : 'none';
  if (tab === 'videos') renderCalVideos();
}

// Helper: get video item label for queue display
function getQueueItemLabel(item) {
  if (item.type === 'video' || item.videoId) {
    const v = state.videos.find(v => v.id === item.videoId);
    return v ? v.title : 'Video';
  }
  const pl = state.playlists.find(p => p.id === item.plId);
  return pl ? pl.name : 'Playlist';
}

// Helper: get queue item color
function getQueueItemColor(item) {
  if (item.type === 'video' || item.videoId) {
    const v = state.videos.find(v => v.id === item.videoId);
    return GENRE_BG[v?.genre] ? darkenColor(GENRE_BG[v.genre]) : '#3a7dc9';
  }
  const pl = state.playlists.find(p => p.id === item.plId);
  return pl?.color || '#3a7dc9';
}

function darkenColor(hex) {
  // Shift pastel genre bg to a richer tone for chips
  const map = {
    '#cfe0f5':'#2e6db4','#cff0d8':'#2e9e6a','#fce0c8':'#c96a28',
    '#e4d6f5':'#7a4ab0','#fdefc8':'#c89020','#ffd6e0':'#c04070',
    '#d6f0fa':'#2090c0','#e8f5d0':'#5a9020','#c8f0e0':'#2a9a70',
    '#fce8d0':'#b86020','#d0e8f8':'#2070b0',
  };
  return map[hex] || '#3a7dc9';
}

// Render individual videos in queue available panel
function renderQsVideos() {
  const el = document.getElementById('qsVideoList');
  if (!el) return;
  const q = (document.getElementById('qsVideoSearch')?.value || '').toLowerCase();
  const videos = q ? state.videos.filter(v =>
    v.title.toLowerCase().includes(q) || v.genre.toLowerCase().includes(q)
  ) : state.videos;

  el.innerHTML = '';
  videos.forEach(v => {
    const inQueue = state.playQueue.some(i => i.videoId === v.id);
    const chip = document.createElement('div');
    chip.className = 'qs-chip qs-video-chip' + (inQueue ? ' already-queued' : '');
    chip.style.background = darkenColor(GENRE_BG[v.genre] || '#cfe0f5');
    chip.draggable = !inQueue;
    chip.title = inQueue ? 'Already in queue' : 'Drag or click + Add';
    chip.innerHTML = `
      <img src="${esc(v.thumb)}" alt="" onerror="this.style.display='none'"
           style="width:38px;height:26px;object-fit:cover;border-radius:4px;flex-shrink:0;opacity:0.9" />
      <div style="flex:1;min-width:0;overflow:hidden">
        <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:0.79rem">${esc(v.title)}</div>
        <div style="font-size:0.68rem;font-weight:400;opacity:0.85;margin-top:1px">${esc(v.genre)} · ${v.duration}${inQueue ? ' · in queue' : ''}</div>
      </div>
      <button class="qs-chip-add" ${inQueue ? 'disabled' : ''} onclick="event.stopPropagation();addVideoToQueue('${v.id}')">
        ${inQueue
          ? `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg> Added`
          : `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Add`}
      </button>`;

    if (!inQueue) {
      chip.addEventListener('dragstart', e => {
        chip.classList.add('dragging');
        e.dataTransfer.setData('qsVideoId', v.id);
      });
      chip.addEventListener('dragend', () => chip.classList.remove('dragging'));
    }
    el.appendChild(chip);
  });
}

// Render individual videos in calendar sidebar
function renderCalVideos() {
  const el = document.getElementById('calVideoList');
  if (!el) return;
  const q = (document.getElementById('calVideoSearch')?.value || '').toLowerCase();
  const videos = q ? state.videos.filter(v =>
    v.title.toLowerCase().includes(q) || v.genre.toLowerCase().includes(q)
  ) : state.videos;

  el.innerHTML = '';
  videos.forEach(v => {
    const qItem = state.playQueue.find(i => i.videoId === v.id);
    const slots = qItem?.slots || [];
    const inQueue = slots.length > 0;
    const chip = document.createElement('div');
    chip.className = 'schedule-playlist-chip';
    chip.style.background = darkenColor(GENRE_BG[v.genre] || '#cfe0f5');
    chip.draggable = true;
    chip.title = inQueue
      ? `Scheduled ${slots.length} time${slots.length > 1 ? 's' : ''} — drag to add another slot`
      : 'Drag onto the calendar to pick a time';
    chip.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:0">
        <img src="${esc(v.thumb)}" alt="" onerror="this.style.display='none'"
             style="width:36px;height:24px;object-fit:cover;border-radius:4px;flex-shrink:0;opacity:0.9" />
        <div style="min-width:0">
          <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:0.79rem">${esc(v.title)}</div>
          <div class="chip-meta">${esc(v.genre)} · ${v.duration}${inQueue ? ` · ${slots.length}× scheduled` : ''}</div>
        </div>
      </div>
      ${inQueue
        ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`
        : `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/></svg>`}`;

    chip.addEventListener('dragstart', e => {
      chip.classList.add('dragging');
      e.dataTransfer.setData('calVideoId', v.id);
    });
    chip.addEventListener('dragend', () => chip.classList.remove('dragging'));
    el.appendChild(chip);
  });
}

function addVideoToQueue(videoId) {
  if (state.playQueue.some(i => i.videoId === videoId)) { showToast('This video is already in your queue'); return; }
  const v = state.videos.find(v => v.id === videoId);
  if (!v) return;
  state.playQueue.push({ videoId, type: 'video', day: '', time: '' });
  saveQueue();
  renderQueueSchedule();
  showToast(`"${v.title}" added to your queue`);
}

function renderQsAvailable() {
  const el   = document.getElementById('qsAvailable');
  const noEl = document.getElementById('qsNoPlaylists');
  if (!el) return;
  el.innerHTML = '';
  if (!state.playlists.length) { if (noEl) noEl.style.display = ''; return; }
  if (noEl) noEl.style.display = 'none';

  state.playlists.forEach(pl => {
    const qItem = state.playQueue.find(i => i.plId === pl.id);
    const inQueue = !!qItem;
    const chip = document.createElement('div');
    chip.className = 'qs-chip' + (inQueue ? ' already-queued' : '');
    chip.style.background = pl.color;
    chip.draggable = !inQueue;
    chip.title = inQueue ? 'Already in queue — use Set Time to schedule days' : 'Drag or tap + Add';
    const schedLabel = (qItem && qItem.slots && qItem.slots.length)
      ? (() => {
          const isEveryDay = qItem.slots.some(s => s.day === '');
          const dayLabel = isEveryDay ? 'Every Day' : [...new Set(qItem.slots.map(s => DAYS[parseInt(s.day)].slice(0,3)))].join(', ');
          const timePart = [...new Set(qItem.slots.map(s => formatTime12(s.time)))].join(', ');
          return `<span style="font-size:0.68rem;opacity:0.9;margin-top:2px;display:block">
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="vertical-align:-1px"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${esc(dayLabel)} · ${esc(timePart)}
          </span>`;
        })()
      : '';

    chip.innerHTML = `
      <svg class="qs-chip-drag" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="2">
        <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
      </svg>
      <div style="flex:1;min-width:0;overflow:hidden">
        <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(pl.name)}</div>
        <div style="font-size:0.7rem;font-weight:400;opacity:0.85;margin-top:1px">${pl.videos.length} video${pl.videos.length !== 1 ? 's' : ''}${inQueue ? ' · in queue' : ''}</div>
        ${schedLabel}
      </div>
      <button class="qs-chip-add" ${inQueue ? 'disabled' : ''} onclick="event.stopPropagation();addToQueue('${pl.id}')">
        ${inQueue
          ? `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg> Added`
          : `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Add`}
      </button>`;

    if (!inQueue) {
      chip.addEventListener('dragstart', e => {
        qsDragFromPlId = pl.id; qsDragFromQueueIdx = null;
        chip.classList.add('dragging');
        e.dataTransfer.setData('qsPlId', pl.id);
      });
      chip.addEventListener('dragend', () => { chip.classList.remove('dragging'); qsDragFromPlId = null; });
    }
    el.appendChild(chip);
  });
}

function addToQueue(plId) {
  if (state.playQueue.some(i => i.plId === plId)) { showToast('This playlist is already in your queue'); return; }
  state.playQueue.push({ plId, day: '', time: '' });
  saveQueue();
  renderQueueSchedule();
  const pl = state.playlists.find(p => p.id === plId);
  showToast(`"${pl?.name}" added to your queue`);
}

function renderQsQueue() {
  const list     = document.getElementById('qsQueueList');
  const emptyEl  = document.getElementById('qsEmptyMsg');
  const clearBtn = document.getElementById('clearQueueBtn');
  list.innerHTML = '';
  if (clearBtn) clearBtn.style.display = state.playQueue.length ? 'inline-flex' : 'none';

  if (!state.playQueue.length) {
    if (emptyEl) { list.appendChild(emptyEl); emptyEl.style.display = ''; }
    setupQsDropzone(list);
    return;
  }
  if (emptyEl) emptyEl.style.display = 'none';
  setupQsDropzone(list);

  state.playQueue.forEach((item, idx) => {
    const isVideo = item.type === 'video' || item.videoId;
    const label   = getQueueItemLabel(item);
    const color   = getQueueItemColor(item);

    let subLabel = '';
    if (isVideo) {
      const v = state.videos.find(v => v.id === item.videoId);
      subLabel = v ? `${v.genre} · ${v.duration}` : '1 video';
    } else {
      const pl = state.playlists.find(p => p.id === item.plId);
      if (!pl) return;
      subLabel = `${pl.videos.length} video${pl.videos.length !== 1 ? 's' : ''}`;
    }

    const row = document.createElement('div');
    row.className = 'qs-queue-item';
    row.style.background = color;
    row.draggable = true;
    row.dataset.idx = idx;

    let timeBadge = '';
    if (item.slots && item.slots.length) {
      const isEveryDay = item.slots.some(s => s.day === '');
      let dayLabel = '';
      if (isEveryDay) {
        dayLabel = 'Every Day';
      } else {
        const uniqueDays = [...new Set(item.slots.map(s => s.day))];
        dayLabel = uniqueDays.map(d => DAYS[parseInt(d)].slice(0,3)).join(', ');
      }
      const uniqueTimes = [...new Set(item.slots.map(s => formatTime12(s.time)))].join(', ');
      const parts = [dayLabel, uniqueTimes].filter(Boolean).join(' · ');
      if (parts) {
        timeBadge = `<span class="qs-item-time-badge">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${esc(parts)}
        </span>`;
      }
    }

    row.innerHTML = `
      <span class="drag-handle" title="Drag to reorder">⠿</span>
      <div class="qs-item-icon">
        ${isVideo
          ? `<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style="opacity:0.8"><polygon points="5 3 19 12 5 21 5 3"/></svg>`
          : `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="opacity:0.8"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/></svg>`}
      </div>
      <div class="qs-item-info">
        <div class="qs-item-name">${esc(label)}</div>
        <div class="qs-item-meta">
          <span>${subLabel}</span>
          ${timeBadge}
        </div>
      </div>
      <div class="qs-item-actions">
        <button class="qs-item-btn" onclick="event.stopPropagation();openTimePicker(${idx})" title="Pick a day &amp; time">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Set Time
        </button>
        <button class="qs-item-btn remove" onclick="event.stopPropagation();removeFromQueue(${idx})" title="Remove">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          Remove
        </button>
      </div>`;

    row.addEventListener('dragstart', e => {
      qsDragFromQueueIdx = idx; qsDragFromPlId = null;
      row.classList.add('dragging');
      e.dataTransfer.setData('qsQueueIdx', idx);
    });
    row.addEventListener('dragend', () => { row.classList.remove('dragging'); qsDragFromQueueIdx = null; });
    row.addEventListener('dragover', e => {
      e.preventDefault();
      document.querySelectorAll('.qs-queue-item').forEach(r => r.style.borderTop = '');
      row.style.borderTop = '3px solid rgba(255,255,255,0.75)';
    });
    row.addEventListener('dragleave', () => row.style.borderTop = '');
    row.addEventListener('drop', e => {
      e.preventDefault();
      row.style.borderTop = '';
      const fromPlId    = e.dataTransfer.getData('qsPlId');
      const fromVideoId = e.dataTransfer.getData('qsVideoId');
      const fromIdx     = e.dataTransfer.getData('qsQueueIdx');
      if (fromPlId) {
        if (!state.playQueue.some(i => i.plId === fromPlId)) {
          state.playQueue.splice(idx, 0, { plId: fromPlId, type: 'playlist', day: '', time: '' });
          saveQueue(); renderQueueSchedule();
        }
      } else if (fromVideoId) {
        if (!state.playQueue.some(i => i.videoId === fromVideoId)) {
          state.playQueue.splice(idx, 0, { videoId: fromVideoId, type: 'video', day: '', time: '' });
          saveQueue(); renderQueueSchedule();
        }
      } else if (fromIdx !== '') {
        const fi = parseInt(fromIdx);
        if (!isNaN(fi) && fi !== idx) {
          const moved = state.playQueue.splice(fi, 1)[0];
          state.playQueue.splice(idx, 0, moved);
          saveQueue(); renderQsQueue(); renderQsSummary();
        }
      }
    });
    list.appendChild(row);
  });
}

function setupQsDropzone(list) {
  list.addEventListener('dragover', e => { e.preventDefault(); list.classList.add('drag-over'); });
  list.addEventListener('dragleave', e => { if (!list.contains(e.relatedTarget)) list.classList.remove('drag-over'); });
  list.addEventListener('drop', e => {
    e.preventDefault(); list.classList.remove('drag-over');
    const plId    = e.dataTransfer.getData('qsPlId');
    const videoId = e.dataTransfer.getData('qsVideoId');
    if (plId && !state.playQueue.some(i => i.plId === plId)) {
      state.playQueue.push({ plId, type: 'playlist', day: '', time: '' });
      saveQueue(); renderQueueSchedule();
    } else if (videoId && !state.playQueue.some(i => i.videoId === videoId)) {
      state.playQueue.push({ videoId, type: 'video', day: '', time: '' });
      saveQueue(); renderQueueSchedule();
    }
  });
}

function removeFromQueue(idx) {
  state.playQueue.splice(idx, 1);
  saveQueue();
  renderQueueSchedule();
  renderDayCols();
  renderSchedulePlaylists();
  renderCalVideos();
}

function clearQueue() {
  if (!state.playQueue.length || !confirm('Clear all items from the queue?')) return;
  state.playQueue = [];
  saveQueue();
  renderQueueSchedule();
  renderDayCols();
  renderSchedulePlaylists();
  renderCalVideos();
  showToast('Queue cleared');
}

function saveQueue() {
  localStorage.setItem('zinnia_queue_v4', JSON.stringify(state.playQueue));
}

function renderQsSummary() {
  const el = document.getElementById('qsSummary');
  if (!state.playQueue.length) { el.innerHTML = '<p class="empty-msg">Your queue summary will appear here.</p>'; return; }

  let totalVideos = 0, totalSecs = 0;
  state.playQueue.forEach(item => {
    if (item.type === 'video' || item.videoId) {
      const v = state.videos.find(v => v.id === item.videoId);
      if (v) { totalVideos++; totalSecs += durationToSeconds(v.duration); }
    } else {
      const pl = state.playlists.find(p => p.id === item.plId);
      if (pl) { totalVideos += pl.videos.length; totalSecs += playlistTotalSeconds(pl); }
    }
  });

  const withTime = state.playQueue.filter(i => i.slots && i.slots.length).length;

  el.innerHTML = `
    <div class="summary-stats">
      <div class="summary-stat"><div class="summary-num">${state.playQueue.length}</div><div class="summary-label">Items</div></div>
      <div class="summary-stat"><div class="summary-num">${totalVideos}</div><div class="summary-label">Videos</div></div>
      <div class="summary-stat"><div class="summary-num" style="font-size:1.1rem">${formatDuration(totalSecs)}</div><div class="summary-label">Total Time</div></div>
    </div>
    ${withTime ? `<p style="font-size:0.74rem;color:var(--muted);margin-bottom:10px">${withTime} item${withTime > 1 ? 's' : ''} with scheduled time</p>` : ''}
    ${state.playQueue.map((item, i) => {
      const isVideo = item.type === 'video' || item.videoId;
      const label   = getQueueItemLabel(item);
      const color   = getQueueItemColor(item);
      const timeStr = (() => {
        if (!item.slots || !item.slots.length) return '';
        const isEveryDay = item.slots.some(s => s.day === '');
        const dayLabel = isEveryDay
          ? 'Every Day'
          : [...new Set(item.slots.map(s => DAYS[parseInt(s.day)].slice(0,3)))].join(', ');
        const timePart = [...new Set(item.slots.map(s => formatTime12(s.time)))].join(', ');
        return [dayLabel, timePart].filter(Boolean).join(' · ');
      })();
      let durSecs = 0;
      if (isVideo) {
        const v = state.videos.find(v => v.id === item.videoId);
        if (v) durSecs = durationToSeconds(v.duration);
      } else {
        const pl = state.playlists.find(p => p.id === item.plId);
        if (pl) durSecs = playlistTotalSeconds(pl);
      }
      return `<div class="summary-pl-row">
        <span style="width:18px;font-size:0.69rem;color:var(--muted);font-weight:700;flex-shrink:0">${i+1}</span>
        <span style="width:10px;height:10px;border-radius:50%;background:${color};flex-shrink:0;display:inline-block"></span>
        <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(label)}</span>
        <span style="font-size:0.69rem;color:var(--muted);white-space:nowrap;flex-shrink:0;margin-left:4px">${formatDuration(durSecs)}</span>
        ${timeStr ? `<span style="font-size:0.69rem;color:var(--muted);white-space:nowrap;flex-shrink:0">${esc(timeStr)}</span>` : ''}
      </div>`;
    }).join('')}`;
}

// ─────────────────────────────────── TIME PICKER

function openTimePicker(idx) {
  state.timePickerIdx = idx;
  const item = state.playQueue[idx];
  if (!item) return;
  const label = getQueueItemLabel(item);
  document.getElementById('timePickerPlName').textContent = label;

  // Use earliest existing slot as the default time, or blank
  const firstSlot = item.slots && item.slots.length ? item.slots[0] : null;
  document.getElementById('timePickerTime').value = firstSlot ? firstSlot.time : '';

  // Populate day chips from existing slots
  const dayChips = document.querySelectorAll('#dayChipRow .day-chip');
  const activeDays = item.slots && item.slots.length
    ? item.slots.map(s => s.day)
    : [''];
  const isEveryDay = activeDays.includes('');

  dayChips.forEach(chip => {
    const v = chip.dataset.day;
    chip.classList.remove('active','every-day-active');
    if (v === '' && isEveryDay) chip.classList.add('active','every-day-active');
    else if (v !== '' && !isEveryDay && activeDays.includes(v)) chip.classList.add('active');
  });

  document.getElementById('timePickerModal').classList.add('open');
}
function toggleDayChip(chip) {
  const val = chip.dataset.day;
  const dayChips = Array.from(document.querySelectorAll('#dayChipRow .day-chip'));
  const everyDayChip = dayChips.find(c => c.dataset.day === '');

  if (val === '') {
    // "Every Day" selected — deselect all others, toggle every day
    dayChips.forEach(c => c.classList.remove('active','every-day-active'));
    chip.classList.add('active','every-day-active');
  } else {
    // Deselect "Every Day" chip first
    everyDayChip.classList.remove('active','every-day-active');
    chip.classList.toggle('active');
    // If nothing selected, default back to every day
    const anySelected = dayChips.some(c => c.dataset.day !== '' && c.classList.contains('active'));
    if (!anySelected) {
      everyDayChip.classList.add('active','every-day-active');
    }
  }
}
function closeTimePicker() { document.getElementById('timePickerModal').classList.remove('open'); state.timePickerIdx = null; }

function applyQueueItemTime() {
  if (state.timePickerIdx === null) return;
  const idx  = state.timePickerIdx;
  const time = document.getElementById('timePickerTime').value;
  const item = state.playQueue[idx];
  if (!item) return;

  // Collect selected day chips
  const dayChips = Array.from(document.querySelectorAll('#dayChipRow .day-chip'));
  const selectedDays = dayChips.filter(c => c.classList.contains('active')).map(c => c.dataset.day);
  const isEveryDay = selectedDays.includes('');

  // Build new slots: one slot per selected day (or one every-day slot)
  if (isEveryDay) {
    item.slots = time ? [{ day: '', time }] : [];
  } else {
    item.slots = time
      ? selectedDays.map(d => ({ day: d, time }))
      : [];
  }

  saveQueue();
  closeTimePicker();
  sortQueueByTime();
  renderQsQueue(); renderQsSummary(); renderQsAvailable(); renderQsVideos();
  renderDayCols(); renderSchedulePlaylists(); renderCalVideos(); renderPlaylists();

  if (time) {
    const dayLabel = isEveryDay ? 'Every Day' : selectedDays.map(d => DAYS[parseInt(d)]).join(', ');
    showToast(`Set to play: ${dayLabel} at ${formatTime12(time)}`);
  }
}
function clearQueueItemTime() {
  if (state.timePickerIdx === null) return;
  const item = state.playQueue[state.timePickerIdx];
  if (item) item.slots = [];
  saveQueue();
  closeTimePicker();
  renderQsQueue(); renderQsSummary(); renderQsAvailable(); renderQsVideos();
  renderDayCols(); renderSchedulePlaylists(); renderCalVideos(); renderPlaylists();
  showToast('Play time cleared — still in your queue');
}
// ─────────────────────────────────── CALENDAR VIEW

function getWeekStart(d) {
  const day = new Date(d);
  day.setDate(day.getDate() - day.getDay());
  day.setHours(0,0,0,0);
  return day;
}
function changeWeek(dir) {
  state.currentWeekStart = new Date(state.currentWeekStart);
  state.currentWeekStart.setDate(state.currentWeekStart.getDate() + dir * 7);
  renderSchedule();
}

function renderSchedule() {
  renderWeekHeader();
  renderTimeCol();
  renderDayCols();
  renderSchedulePlaylists();
  const mid = new Date(state.currentWeekStart);
  mid.setDate(mid.getDate() + 3);
  const el = document.getElementById('scheduleMonthTitle');
  if (el) el.textContent = mid.toLocaleDateString('en-US', { month:'long', year:'numeric' });
}

function renderWeekHeader() {
  const el = document.getElementById('weekHeader');
  if (!el) return;
  const today = new Date(); today.setHours(0,0,0,0);
  el.innerHTML = '<div></div>';
  for (let i = 0; i < 7; i++) {
    const d = new Date(state.currentWeekStart);
    d.setDate(d.getDate() + i);
    const isToday = d.getTime() === today.getTime();
    const div = document.createElement('div');
    div.className = 'day-head' + (isToday ? ' today' : '');
    div.innerHTML = `${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]}<span class="day-num">${d.getDate()}</span>`;
    el.appendChild(div);
  }
}

function renderTimeCol() {
  const el = document.getElementById('timeCol');
  if (!el) return;
  el.innerHTML = '';
  for (let h = 6; h < 22; h++) {
    for (let m = 0; m < 60; m += 30) {
      const slot = document.createElement('div');
      slot.className = 'time-slot';
      if (m === 0) {
        const hh = h > 12 ? h - 12 : (h === 0 ? 12 : h);
        slot.textContent = `${hh}${h < 12 ? 'am' : 'pm'}`;
      }
      el.appendChild(slot);
    }
  }
}

// Sort queue items by their earliest slot time, unscheduled at end
function sortQueueByTime() {
  const withSlots    = state.playQueue.filter(i => i.slots && i.slots.length);
  const withoutSlots = state.playQueue.filter(i => !i.slots || !i.slots.length);
  withSlots.sort((a, b) => {
    const aMin = Math.min(...a.slots.map(s => { const [h,m] = s.time.split(':').map(Number); return h*60+m; }));
    const bMin = Math.min(...b.slots.map(s => { const [h,m] = s.time.split(':').map(Number); return h*60+m; }));
    return aMin - bMin;
  });
  state.playQueue = [...withSlots, ...withoutSlots];
  saveQueue();
}

// Helper: get duration minutes for a queue item
function getItemDurationMins(item) {
  if (item.type === 'video' || item.videoId) {
    const v = state.videos.find(v => v.id === item.videoId);
    return v ? Math.ceil(durationToSeconds(v.duration) / 60) : 5;
  }
  const pl = state.playlists.find(p => p.id === item.plId);
  return pl ? Math.ceil(playlistTotalSeconds(pl) / 60) : 30;
}

// Calendar: return all {item, qIdx, slotIdx} for a given day-of-week
// Slots with day==='' appear on ALL days
function queueItemsForDOW(dow) {
  const results = [];
  state.playQueue.forEach((item, qIdx) => {
    if (!item.slots) return;
    item.slots.forEach((slot, slotIdx) => {
      if (!slot.time) return;
      const matchAll = slot.day === '' || slot.day === undefined;
      const matchDay = !matchAll && parseInt(slot.day) === dow;
      if (matchAll || matchDay) results.push({ item, qIdx, slotIdx, slot });
    });
  });
  return results;
}

function timeToSlot(timeStr) {
  const [hStr, mStr] = timeStr.split(':');
  const h = parseInt(hStr), rawM = parseInt(mStr);
  const m = rawM < 15 ? 0 : rawM < 45 ? 30 : 0;
  return { h: rawM >= 45 ? h + 1 : h, m };
}

function renderDayCols() {
  const el = document.getElementById('dayCols');
  if (!el) return;
  el.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const d = new Date(state.currentWeekStart);
    d.setDate(d.getDate() + i);
    el.appendChild(buildDayCol(d));
  }
}

function buildDayCol(date) {
  const col = document.createElement('div');
  col.className = 'day-col';
  const dow = date.getDay();

  // Build slot → queue items map for this day-of-week
  const slotMap = {};
  queueItemsForDOW(dow).forEach(({ item, qIdx, slotIdx, slot }) => {
    const { h, m } = timeToSlot(slot.time);
    const key = `${h}_${m}`;
    if (!slotMap[key]) slotMap[key] = [];
    slotMap[key].push({ item, qIdx, slotIdx, slot });
  });

  for (let h = 6; h < 22; h++) {
    for (let m = 0; m < 60; m += 30) {
      const cell = document.createElement('div');
      cell.className = 'day-cell';

      cell.addEventListener('dragover', e => { e.preventDefault(); cell.classList.add('drag-over'); });
      cell.addEventListener('dragleave', () => cell.classList.remove('drag-over'));
      cell.addEventListener('drop', e => {
        e.preventDefault(); cell.classList.remove('drag-over');
        const plId    = e.dataTransfer.getData('playlistId') || e.dataTransfer.getData('qsPlId');
        const videoId = e.dataTransfer.getData('calVideoId');
        const moveData = e.dataTransfer.getData('calMoveSlot'); // "qIdx:slotIdx"
        const timeVal = `${pad(h)}:${pad(m)}`;
        const dayStr  = String(dow);

        if (plId) {
          // Find or create queue entry for this playlist
          let qIdx = state.playQueue.findIndex(i => i.plId === plId);
          if (qIdx < 0) {
            state.playQueue.push({ plId, type: 'playlist', slots: [] });
            qIdx = state.playQueue.length - 1;
          }
          const item = state.playQueue[qIdx];
          if (!item.slots) item.slots = [];
          // Add this day+time slot only if not already present
          const dup = item.slots.some(s => s.day === dayStr && s.time === timeVal);
          if (!dup) item.slots.push({ day: dayStr, time: timeVal });
          const pl = state.playlists.find(p => p.id === plId);
          sortQueueByTime();
          saveQueue(); renderDayCols(); renderQueueSchedule(); renderSchedulePlaylists(); renderPlaylists();
          showToast(`"${pl?.name}" added to ${DAYS[dow]} at ${formatTime12(timeVal)}`);

        } else if (videoId) {
          // Find or create queue entry for this video
          let qIdx = state.playQueue.findIndex(i => i.videoId === videoId);
          if (qIdx < 0) {
            state.playQueue.push({ videoId, type: 'video', slots: [] });
            qIdx = state.playQueue.length - 1;
          }
          const item = state.playQueue[qIdx];
          if (!item.slots) item.slots = [];
          const dup = item.slots.some(s => s.day === dayStr && s.time === timeVal);
          if (!dup) item.slots.push({ day: dayStr, time: timeVal });
          const v = state.videos.find(v => v.id === videoId);
          sortQueueByTime();
          saveQueue(); renderDayCols(); renderQueueSchedule(); renderSchedulePlaylists();
          showToast(`"${v?.title}" added to ${DAYS[dow]} at ${formatTime12(timeVal)}`);

        } else if (moveData) {
          // Moving an existing slot to a new day/time
          const [qIdxStr, slotIdxStr] = moveData.split(':');
          const qIdx = parseInt(qIdxStr), slotIdx = parseInt(slotIdxStr);
          if (!isNaN(qIdx) && !isNaN(slotIdx) && state.playQueue[qIdx]?.slots?.[slotIdx]) {
            state.playQueue[qIdx].slots[slotIdx] = { day: dayStr, time: timeVal };
            sortQueueByTime();
            saveQueue(); renderDayCols(); renderQueueSchedule(); renderSchedulePlaylists(); renderPlaylists();
          }
        }
      });

      // Render events from slots
      const key = `${h}_${m}`;
      if (slotMap[key]) {
        slotMap[key].forEach(({ item, qIdx, slotIdx, slot }) => {
          const isVideo = item.type === 'video' || item.videoId;
          let blockLabel = '', blockColor = getQueueItemColor(item);
          const dMins = getItemDurationMins(item);

          if (isVideo) {
            const v = state.videos.find(v => v.id === item.videoId);
            blockLabel = v?.title || 'Video';
          } else {
            const pl = state.playlists.find(p => p.id === item.plId);
            blockLabel = pl?.name || 'Playlist';
          }

          const block = document.createElement('div');
          block.className = 'event-block';
          block.style.background = blockColor;
          block.draggable = true;
          block.title = `${blockLabel} — ${slot.day === '' ? 'Every Day' : DAYS[dow]} ${formatTime12(slot.time)}`;

          const slotHeight = 38;
          const blockH = Math.max(slotHeight - 4, Math.round((dMins / 30) * slotHeight) - 4);
          block.style.height = `${blockH}px`;
          block.style.top    = '2px';
          block.style.bottom = 'auto';
          block.style.zIndex = '2';

          const durLabel = dMins >= 60
            ? `${Math.floor(dMins/60)}h${dMins%60 ? ' '+dMins%60+'m' : ''}`
            : `${dMins}m`;

          block.innerHTML = `
            <span style="overflow:hidden;white-space:nowrap;text-overflow:ellipsis;flex:1;display:flex;flex-direction:column;gap:1px">
              <span>${esc(blockLabel)}</span>
              ${dMins > 30 ? `<span style="font-size:0.58rem;opacity:0.8">${durLabel}</span>` : ''}
            </span>
            <button class="event-remove" onclick="event.stopPropagation();removeSlotFromQueue(${qIdx},${slotIdx})" title="Remove from calendar">✕</button>`;

          // Pass qIdx:slotIdx so the drop handler knows which slot is moving
          block.addEventListener('dragstart', e => {
            e.dataTransfer.setData('calMoveSlot', `${qIdx}:${slotIdx}`);
            block.classList.add('dragging');
          });
          block.addEventListener('dragend', () => block.classList.remove('dragging'));
          cell.appendChild(block);
        });
      }
      col.appendChild(cell);
    }
  }
  return col;
}
// Remove one slot from a queue item. If no slots remain, remove the item entirely.
function removeSlotFromQueue(qIdx, slotIdx) {
  const item = state.playQueue[qIdx];
  if (!item || !item.slots) return;
  const label = getQueueItemLabel(item);
  item.slots.splice(slotIdx, 1);
  if (item.slots.length === 0) {
    // No more scheduled slots — keep item in queue but unscheduled
    // (user can re-schedule or remove manually from queue view)
  }
  saveQueue();
  renderDayCols(); renderQueueSchedule(); renderSchedulePlaylists(); renderPlaylists();
  showToast(`"${label}" removed from this time slot`);
}

// Schedule sidebar chips (greyed out when already scheduled on calendar)
function renderSchedulePlaylists() {
  const el    = document.getElementById('schedulePlaylists');
  const empty = document.getElementById('scheduleNoPlaylists');
  if (!el) return;
  el.innerHTML = '';
  if (!state.playlists.length) { if (empty) empty.style.display = ''; return; }
  if (empty) empty.style.display = 'none';

  state.playlists.forEach(pl => {
    const qItem = state.playQueue.find(i => i.plId === pl.id);
    const slots = qItem?.slots || [];
    const scheduled = slots.length > 0;
    const chip = document.createElement('div');
    chip.className = 'schedule-playlist-chip';
    chip.style.background = pl.color;
    chip.draggable = true;

    let slotSummary = '';
    if (scheduled) {
      const isEveryDay = slots.some(s => s.day === '');
      const dayLabel = isEveryDay ? 'Every Day' : [...new Set(slots.map(s => DAYS[parseInt(s.day)].slice(0,3)))].join(', ');
      const timePart = [...new Set(slots.map(s => formatTime12(s.time)))].join(', ');
      slotSummary = `${dayLabel} · ${timePart}`;
    }

    chip.title = scheduled
      ? `Playing: ${slotSummary} — drag to add another slot`
      : 'Drag onto the calendar to set a play time';

    chip.innerHTML = `
      <div>
        <div>${esc(pl.name)}</div>
        <div class="chip-meta">
          ${pl.videos.length} video${pl.videos.length !== 1 ? 's' : ''}
          ${scheduled ? ` · ${slots.length} slot${slots.length > 1 ? 's' : ''}` : ''}
        </div>
      </div>
      ${scheduled
        ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`
        : `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/></svg>`}`;

    chip.addEventListener('dragstart', e => { e.dataTransfer.setData('playlistId', pl.id); chip.classList.add('dragging'); });
    chip.addEventListener('dragend',   () => chip.classList.remove('dragging'));
    el.appendChild(chip);
  });
}

// ─────────────────────────────────── PLAYER

function renderPlayerPage() {
  // Build queue from playQueue if not already set by playNow()
  if (!state.queue || !state.queue.length) {
    const queueVideos = [];
    state.playQueue.forEach(item => {
      if (item.type === 'video' || item.videoId) {
        const v = state.videos.find(v => v.id === item.videoId);
        if (v) queueVideos.push(v);
      } else {
        const pl = state.playlists.find(p => p.id === item.plId);
        if (pl) queueVideos.push(...pl.videos);
      }
    });
    if (!queueVideos.length) {
      const selected = state.videos.filter(v => state.selectedVideoIds.has(v.id));
      state.queue = selected.length ? selected : state.videos.slice(0, 8);
    } else {
      state.queue = queueVideos;
    }
  }
  state.currentPlayerIdx = 0;

  const queueEl = document.getElementById('queueList');
  queueEl.innerHTML = '';
  state.queue.forEach((v, idx) => {
    const item = document.createElement('div');
    item.className = 'queue-item' + (idx === 0 ? ' active' : '');
    item.onclick = () => playVideoAtIdx(idx);
    item.innerHTML = `
      <img src="${esc(v.thumb)}" alt="" onerror="this.style.display='none'" />
      <span style="line-height:1.3">${esc(v.title)}</span>`;
    queueEl.appendChild(item);
  });

  if (state.queue.length) loadPlayerVideo(state.queue[0]);
}

function loadPlayerVideo(video) {
  document.getElementById('playerVideoTitle').textContent    = video.title;
  document.getElementById('playerVideoDuration').textContent = video.duration;
  document.getElementById('progressFill').style.width = '0%';
  document.getElementById('timeDisplay').textContent  = '0:00';
  state.progressPct = 0;
  clearInterval(state.progressTimer);
  state.isPlaying = false;
  const icon = document.getElementById('playPauseIcon');
  if (icon) icon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';

  const embed = document.getElementById('playerEmbed');
  // Show thumbnail as preview
  embed.innerHTML = `
    <img src="${esc(video.thumb)}" alt="${esc(video.title)}"
         style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;opacity:0.7" />
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px">
      <button onclick="togglePlay()" style="width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,0.92);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .15s" onmouseover="this.style.transform='scale(1.06)'" onmouseout="this.style.transform='scale(1)'">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#072843"><polygon points="5 3 19 12 5 21 5 3"/></svg>
      </button>
      <p style="color:white;font-size:0.82rem;font-weight:500;text-shadow:0 1px 4px rgba(0,0,0,0.5)">${esc(video.title)}</p>
    </div>`;
}

function playVideoAtIdx(idx) {
  if (!state.queue?.length || idx >= state.queue.length) return;
  state.currentPlayerIdx = idx;
  document.querySelectorAll('.queue-item').forEach((el, i) => el.classList.toggle('active', i === idx));
  loadPlayerVideo(state.queue[idx]);
}
function prevVideo() { playVideoAtIdx(Math.max(0, state.currentPlayerIdx - 1)); }
function nextVideo() { playVideoAtIdx(Math.min((state.queue?.length || 1) - 1, state.currentPlayerIdx + 1)); }

function togglePlay() {
  state.isPlaying = !state.isPlaying;
  const icon = document.getElementById('playPauseIcon');
  if (state.isPlaying) {
    icon.innerHTML = '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
    runProgress();
  } else {
    icon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
    clearInterval(state.progressTimer);
  }
}

function runProgress() {
  clearInterval(state.progressTimer);
  state.progressTimer = setInterval(() => {
    state.progressPct = Math.min(state.progressPct + 0.08, 100);
    document.getElementById('progressFill').style.width = state.progressPct + '%';
    // Fake time display from duration
    const video = state.queue?.[state.currentPlayerIdx];
    if (video) {
      const parts = video.duration.split(':').map(Number);
      const totalSecs = parts.length === 3 ? parts[0]*3600 + parts[1]*60 + parts[2] : parts[0]*60 + parts[1];
      const elapsed = Math.floor(totalSecs * state.progressPct / 100);
      document.getElementById('timeDisplay').textContent = formatDuration(elapsed);
    }
    if (state.progressPct >= 100) { clearInterval(state.progressTimer); state.isPlaying = false; nextVideo(); }
  }, 200);
}

function seekProgress(e) {
  const bar = e.currentTarget;
  const pct = (e.offsetX / bar.offsetWidth) * 100;
  state.progressPct = pct;
  document.getElementById('progressFill').style.width = pct + '%';
}

// ─────────────────────────────────── BROWSE

function renderBrowsePage() {
  const el = document.getElementById('browseGenres');
  if (!el) return;
  el.innerHTML = '';
  GENRES.forEach(g => {
    const card = document.createElement('div');
    card.className = 'browse-genre-card';
    card.style.background = GENRE_BG[g] || '#e0eaf5';
    card.innerHTML = `<span>${esc(g)}</span>`;
    card.onclick = () => { showPage('playlists'); selectGenreByName(g); };
    el.appendChild(card);
  });
}

function selectGenreByName(genre) {
  document.querySelectorAll('#genrePills .pill').forEach(p => {
    if (p.textContent.trim() === genre) { selectGenre(p, genre); }
  });
}

// ─────────────────────────────────── UTILITIES

function formatTime12(timeStr) {
  if (!timeStr) return '';
  const [hStr, mStr] = timeStr.split(':');
  const h = parseInt(hStr), m = parseInt(mStr);
  const ampm = h < 12 ? 'AM' : 'PM';
  return `${h === 0 ? 12 : h > 12 ? h - 12 : h}:${pad(m)} ${ampm}`;
}

function formatDuration(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) return `${h}:${pad(m)}:${pad(s)}`;
  return `${m}:${pad(s)}`;
}

function durationToSeconds(durStr) {
  if (!durStr) return 0;
  const parts = String(durStr).split(':').map(Number);
  if (parts.length === 3) return parts[0]*3600 + parts[1]*60 + parts[2];
  if (parts.length === 2) return parts[0]*60 + parts[1];
  return 0;
}

function playlistTotalSeconds(pl) {
  if (!pl) return 0;
  return pl.videos.reduce((s, v) => s + durationToSeconds(v.duration), 0);
}

function pad(n) { return String(n).padStart(2,'0'); }

function esc(str) {
  return String(str||'')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function showToast(msg) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ─────────────────────────────────── KEYBOARD / MODAL CLOSE

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  closeSaveModal(); closeEditModal(); closeTimePicker();
});
['saveModal','editModal','timePickerModal'].forEach(id => {
  document.getElementById(id)?.addEventListener('click', function(e) {
    if (e.target !== this) return;
    if (id === 'saveModal')       closeSaveModal();
    if (id === 'editModal')       closeEditModal();
    if (id === 'timePickerModal') closeTimePicker();
  });
});