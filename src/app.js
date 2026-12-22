const U={a:{n:'Aarav',c:'#0E6B58',f:1},m:{n:'Meera',c:'#B4541A',f:1},r:{n:'Rohan',c:'#5B4BB7',f:1},i:{n:'Isha',c:'#A12D5A',f:1},k:{n:'Karan',c:'#6B7A72'},p:{n:'Priya',c:'#2F7FC1'},d:{n:'Dev',c:'#7A8F1F'},y:{n:'You',c:'#14221C'}};
const DD={vp:{n:'Vada Pav',e:'🥪',a:'#F2B01E',b:'#E07B1F',o:'Created near Dadar station in the 1960s as a cheap, filling meal for mill workers.',g:'Spiced potato fritter, soft pav, garlic chutney, fried green chili'},
pb:{n:'Pav Bhaji',e:'🍛',a:'#E0592A',b:'#B02A1E',o:'Began as a quick late-night lunch for textile mill workers, then went to the streets.',g:'Mashed vegetables, tomato, butter, pav bhaji masala, buttered pav'},
ms:{n:'Misal Pav',e:'🔥',a:'#D9822B',b:'#9C3B12',o:'A Maharashtrian classic from sprouted moth beans, with regional styles in Kolhapur and Pune.',g:'Sprouted moth beans, spicy tarri, farsan, onion, lemon, pav'},
pp:{n:'Pani Puri',e:'🥟',a:'#9ACB5B',b:'#3F8F4B',o:'A chaat found across India. Mumbai’s version uses cold, spiced mint water.',g:'Crisp puri, potato, chickpeas, tamarind, mint-cumin water'},
bm:{n:'Bun Maska',e:'☕',a:'#E9C27A',b:'#B9803A',o:'Soft bun with butter, from Irani cafés, eaten dipped in sweet chai.',g:'Soft bun, butter, sugar, served with chai'},
dosa:{n:'Dosa',e:'🥞',a:'#E8B65C',b:'#B9772A',o:'A crisp South Indian crepe of fermented rice and lentil batter. Mumbai stalls add cheese, schezwan and other twists.',g:'Rice and lentil batter, potato masala, chutneys, sambar'},
momo:{n:'Momos',e:'🥡',a:'#F1E3C8',b:'#C9A56B',o:'Steamed dumplings from Himalayan food traditions. Mumbai stalls also serve them fried and tandoori.',g:'Flour wrapper, veg or chicken filling, spicy red chutney'},
chaat:{n:'Chaat',e:'🥗',a:'#9ACB5B',b:'#C7782B',o:'A family of tangy, crunchy snacks from North India. Bhel puri and sev puri are Mumbai favourites.',g:'Puffed rice or puri, sev, chutneys, onion, tamarind'}};
const RAW_PLACES = [
  {
    "id": "aarons-bake-n-brew-house",
    "name": "Aaron's Bake N Brew House",
    "area": "malad",
    "locality": "Orlem, Malad",
    "type": "eatery",
    "knownFor": [
      "pav",
      "rolls",
      "burger",
      "cookies",
      "irani chicken mayo roll",
      "pizza bun"
    ],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "arsalans-shawarma-king",
    "name": "Arsalan's Shawarma King",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/Dg2uoMSDYzm/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "bella",
    "name": "Bella",
    "area": "malad",
    "locality": "Malad West",
    "type": "eatery",
    "knownFor": [
      "wood-fired pizza",
      "burrata dal makhani",
      "gochujang pasta",
      "gochujang dimsums",
      "eggless tiramisu"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DfyuvSGM0er/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "benne-podi",
    "name": "Benne Podi",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "beyond-wine-dine",
    "name": "Beyond-Wine & Dine",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DN21ojvwviS/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "bharat-family-bar",
    "name": "Bharat Family Bar",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "bohiba",
    "name": "Bohiba",
    "area": "malad",
    "locality": "Infinity Mall, Malad",
    "type": "eatery",
    "knownFor": [
      "toxic tiramisu",
      "boho floats",
      "truffle mushroom eclairs with parmesan frosting",
      "lotus stem quinoa shammi kebab with gochujang aioli",
      "mexican burrito sizzler with paneer",
      "sparkling cucumber",
      "hazelnut praline"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DTBAUEGjbFU/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "bread-lab-bakehouse-cafe",
    "name": "Bread Lab Bakehouse & Cafe",
    "area": "malad",
    "locality": "Malad West",
    "type": "eatery",
    "knownFor": [
      "avocado toast with burrata and cherry tomatoes",
      "penne pasta",
      "spicy pesto pizza"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DZkaQGUM9CP/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "brownie-cottage",
    "name": "Brownie Cottage",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "brunch-n-munch",
    "name": "Brunch 'N' Munch",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "cafe-delhi-heights",
    "name": "Cafe Delhi Heights",
    "area": "malad",
    "locality": "Inorbit Mall, Malad West",
    "type": "eatery",
    "knownFor": [
      "juicy lucy burger",
      "chicken wings",
      "shrimp dish",
      "chocolate cake"
    ],
    "sourceUrl": "https://www.instagram.com/p/DEAC-O2N6cJ/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "carters-blue",
    "name": "Carter's Blue",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "chef-james-kitchen",
    "name": "Chef James Kitchen",
    "area": "malad",
    "locality": "Olive Nest Hotel, Harun Khan Road, Malad West",
    "type": "eatery",
    "knownFor": [
      "sushi rolls",
      "grilled chicken yakitori skewers",
      "ramen",
      "kimchi",
      "soju",
      "yangnyeom chicken",
      "prawns tempura sushi roll",
      "carbonara ramyun chicken",
      "makgeolli",
      "nikkei gyoza"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DYUjY1JIJ4U/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "chholay",
    "name": "Chholay",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "chilli-n-chutney",
    "name": "Chilli n Chutney",
    "area": "malad",
    "locality": "Shop No. 2, Aruna Residency, Sunder Nagar, Malad West",
    "type": "eatery",
    "knownFor": [
      "sabudana vada",
      "mysore masala dosa",
      "idli and vada",
      "spicy chicken dish (chinese menu)",
      "veg thai curry with rice",
      "chocolate ice cream"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dbi3rUfIZOd/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "chimichurri-x-poptates",
    "name": "Chimichurri x Poptates",
    "area": "malad",
    "locality": "Malad West",
    "type": "eatery",
    "knownFor": [
      "momos",
      "pop tate's sizzler",
      "dessert cake",
      "mocktails"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dau9nTTtALn/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "colins-cafe",
    "name": "Colin's Cafe",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [
      "iced matcha strawberry latte",
      "peach iced tea",
      "turnip cake",
      "mongolian bowl",
      "thai burnt toast"
    ],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "copper-chimney",
    "name": "Copper Chimney",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "cremure",
    "name": "Cremure",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "daromas-coffee",
    "name": "D'Aromas Coffee",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "dakshin-bar",
    "name": "Dakshin Bar",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "dessert-therapy",
    "name": "Dessert Therapy",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "fingerprint-kitchen-bar",
    "name": "Fingerprint Kitchen & Bar",
    "area": "malad",
    "locality": "Near Chakki Metro station, Malad",
    "type": "eatery",
    "knownFor": [
      "chocolate brownie with ice cream",
      "tandoori paneer tikka stuffed pizza",
      "kung pao paneer bao",
      "bhutanese ema datshi bowl",
      "murgh laal maas kabab",
      "chicken keema roll",
      "prawns tempura sushi",
      "korean gochujang rice bowl",
      "afghani chicken pizza",
      "walnut brownie with vanilla ice cream"
    ],
    "sourceUrl": "https://www.instagram.com/reel/De_T_YtIDG2/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "fir-milenge-by-payal-thakkar",
    "name": "Fir Milenge by Payal Thakkar",
    "area": "malad",
    "locality": "Hotel Mumbai House, just outside Valnai Metro Station, Malad",
    "type": "eatery",
    "knownFor": [
      "grand tandoori platter",
      "blue pea coconut curry with rice",
      "hyderabadi paneer biryani",
      "blue sea mocktail",
      "berry blast mocktail",
      "pull me up chocolate cake"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DKUTsoNC0Rf/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "francos",
    "name": "Francos",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "glass-house-lounge",
    "name": "Glass House Lounge",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "goan-cart",
    "name": "Goan Cart",
    "area": "malad",
    "locality": "Orlem, Malad West",
    "type": "eatery",
    "knownFor": [
      "goan sorpotel pav",
      "goan pork sausage pav",
      "chicken cafreal pav",
      "double steak burger",
      "buff chilly egg frankie",
      "buff steak pav",
      "buff chilli sandwich",
      "ros omelette pav",
      "goan sausage pav",
      "bodybuilder burger",
      "chicken cafreal"
    ],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "golden-delicacy",
    "name": "Golden Delicacy",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "green-tadka",
    "name": "Green Tadka",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/Dg2uoMSDYzm/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "greens",
    "name": "Greens",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "hotel-shree-devi",
    "name": "Hotel Shree Devi",
    "area": "malad",
    "locality": "Malad West",
    "type": "eatery",
    "knownFor": [
      "desi-style pizza",
      "pav bhaji",
      "caramel custard"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dd9MXXvNDRa/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "hundo",
    "name": "Hundo",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "hunky-dory",
    "name": "Hunky Dory",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [
      "nachos",
      "biriyani"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DJ64BFMymYE/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "jimis-burger",
    "name": "Jimis Burger",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/Dg2uoMSDYzm/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "joeys-pizza",
    "name": "Joey's Pizza",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "k-bhagat-tarachand",
    "name": "K Bhagat Tarachand",
    "area": "malad",
    "locality": "Malad West",
    "type": "eatery",
    "knownFor": [
      "dal tadka",
      "harabhara kebab",
      "golgappe/pani puri",
      "papad churi",
      "dahi bhalle",
      "kaju paneer",
      "ghee phulka",
      "lassi",
      "gulab jamun"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DNfzSCTsdwy/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "kake-da-hotel",
    "name": "Kake Da Hotel",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "kamats-legacy",
    "name": "Kamat's Legacy",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "krave-korner",
    "name": "Krave Korner",
    "area": "malad",
    "locality": "Shop No. 1 N.P Shah, Marwadi Chawl, Near MTNL Telephone exchange, SV Road, Malad West, Mumbai 400064",
    "type": "eatery",
    "knownFor": [
      "pesto burst melted cheese sandwich",
      "paneer tikka supreme sub",
      "kulcha pizza",
      "peri peri kasaada",
      "cheese khari"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DU_He-JjaKQ/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "kung-thai",
    "name": "Kung Thai",
    "area": "malad",
    "locality": "Gala no. 4, Rimsan Estate, Chincholi Bunder Road, Malad West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "tom yum soup",
      "asparagus tempura sushi",
      "california sushi",
      "cottage cheese chilly with basil sauce",
      "golden fried crispy baby corn",
      "pan-fried chili garlic momo",
      "chatpata crispy corn"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DNdauHczoqO/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "lil-gamby-x-hungry-kong",
    "name": "Lil Gamby x Hungry Kong",
    "area": "malad",
    "locality": "Shop No. 6, Unity Heights, Nadiadwala Colony Rd, next to Pizza Hut, Malad West",
    "type": "eatery",
    "knownFor": [
      "gully boy pizza",
      "chaspus pizza",
      "korean bao",
      "fire-spiced chicken wings",
      "burnt chilli chicken bowl",
      "edamame veg dim sum",
      "pull-me-apart garlic bread",
      "swirls dirty dunk"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DQtysISgtiq/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "m-m-mithaiwala",
    "name": "M.M. Mithaiwala",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/Dg2uoMSDYzm/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "mainland-china",
    "name": "Mainland China",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "malad-social",
    "name": "Malad Social",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "mangoos",
    "name": "Mangoos",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "merry-morsels",
    "name": "Merry Morsels",
    "area": "malad",
    "locality": "Shop No. 3, Costa Rica, Sundar Cross Lane, Orlem, Malad West, Mumbai 400064",
    "type": "eatery",
    "knownFor": [
      "cold coffee",
      "americano",
      "american-style breakfast plate",
      "arrabiata penne pasta",
      "cobb salad",
      "biscoff cheesecake jar",
      "chocolate waffle sandwich",
      "nutty chocolate sundae"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DKw7qWfNuaN/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "merwans-cakes-stop",
    "name": "Merwans Cakes Stop",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/Dg2uoMSDYzm/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "morbi-malad",
    "name": "Morbi Malad",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/Dg2uoMSDYzm/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "morya-fast-food",
    "name": "Morya Fast Food",
    "area": "malad",
    "locality": "Outside Kothari Milestone, S V Road, Malad West",
    "type": "eatery",
    "knownFor": [
      "cheese bread pudla",
      "khichiya papad"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DVLiLNyCL4U/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "nashtapur",
    "name": "Nashtapur",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [
      "kachori",
      "rajasthani snacks"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DY2fk8qP6IghasncEkJ5ViDJuzOg421Lssx78c0/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "novsaan",
    "name": "Novsaan",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "ocean-kitchen",
    "name": "Ocean Kitchen",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "persia-darbar",
    "name": "Persia Darbar",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/Dg2uoMSDYzm/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "pinto-sando",
    "name": "Pinto Sando",
    "area": "malad",
    "locality": "Orlem, Malad",
    "type": "eatery",
    "knownFor": [
      "chicken patty sando",
      "mushroom melt",
      "goan cafreal sandwich",
      "tiramisu"
    ],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "pop-tates-malad",
    "name": "Pop Tate's Malad",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DN21ojvwviS/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "pranavs-franky",
    "name": "Pranav's Franky",
    "area": "malad",
    "locality": "Near Ijima Towers, Mindspace, Malad",
    "type": "eatery",
    "knownFor": [
      "seekh kebab roll (franky)"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DF5HCtXPI77/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "protein-chef-cafe",
    "name": "Protein Chef Cafe",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [
      "juicy chicken tikka",
      "double stuffed paneer cheese burger",
      "healthy pancake",
      "keto chocolate mousse",
      "dark chocolate keto waffle",
      "keto dark chocolate cake"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DQhMgoMDOKc/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "queen-margheritas",
    "name": "Queen Margherita's",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "radio-bar",
    "name": "Radio Bar",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "ramsukh-bhelpuri",
    "name": "Ramsukh Bhelpuri",
    "area": "malad",
    "locality": "Opposite Carmel School, Malad West",
    "type": "stall",
    "knownFor": [
      "pani puri",
      "grilled sandwiches",
      "cheese chilli panini",
      "sev puri toast",
      "dahi papdi chaat"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DFUUTF5vqdW/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "richies",
    "name": "Richie's",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "roops-north-east-momos",
    "name": "Roop's North East Momos",
    "area": "malad",
    "locality": "Beside Mariyo's Pizzeria, near Infant Jesus School, Malad (West)",
    "type": "eatery",
    "knownFor": [
      "tandoori momos",
      "veg chili momos",
      "classic veg steamed momos",
      "veg kurkure momos"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DEpPX0coCXa/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "samvene-the-bagel-cafe",
    "name": "Samvene – The Bagel Cafe",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "sangwans-chole-kulche",
    "name": "Sangwan's Chole Kulche",
    "area": "malad",
    "locality": "Just opposite Upper Govind Nagar, Malad East",
    "type": "eatery",
    "knownFor": [
      "chole kulche (regular)",
      "chole kulche (masala)",
      "chole kulche (cheese)",
      "chole kulche (jain)"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DS0UCKdiM8c/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "santosham",
    "name": "Santosham",
    "area": "malad",
    "locality": "Evershine Nagar, Malad",
    "type": "eatery",
    "knownFor": [
      "banana leaf sadhya",
      "ghee podi idli",
      "medu vada",
      "adai dosa",
      "filter coffee ice cream",
      "jaggery mysore pak"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DfrjofzidXi/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "sernyaa",
    "name": "Sernyaa",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "shree-gomateshwara-bhavan",
    "name": "Shree Gomateshwara Bhavan",
    "area": "malad",
    "locality": "Shop No. 1 & 2, Shree Balaji Enclave, Behind Evershine Mall, Chincholi Bunder, Malad West, Mumbai - 64",
    "type": "eatery",
    "knownFor": [
      "bahubali dosa",
      "benne dosa",
      "idli",
      "vada",
      "filter coffee",
      "masala rice bombs",
      "cheese-burst dosa",
      "chole bhature",
      "biryani",
      "coffee ice cream",
      "neer dosa",
      "rasam",
      "coorg idli",
      "chettinad veg curry",
      "malabar paratha",
      "moong dal halwa",
      "virgin mojito",
      "blue lagoon",
      "banana pakoda",
      "achari paneer dosa",
      "medu vada sandwich",
      "mango shira",
      "chettinad idli"
    ],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "shri-balaji",
    "name": "Shri Balaji",
    "area": "malad",
    "locality": "Near Ijima Towers, Mindspace, Malad",
    "type": "eatery",
    "knownFor": [
      "flying kulcha"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DF5HCtXPI77/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "sigree-global-grill",
    "name": "Sigree Global Grill",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DN21ojvwviS/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "soon-li",
    "name": "Soon Li",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "sora-cafe",
    "name": "Sora Cafe",
    "area": "malad",
    "locality": "Shop No. 6, Auris Galleria, below Malad Metro station, Malad West",
    "type": "eatery",
    "knownFor": [
      "parsi akuri",
      "eggs kejriwal",
      "shakshouka",
      "wild mushroom truffle hash brown",
      "pesto paneer wrap",
      "peri peri paneer melt",
      "alfredo pasta",
      "london viral caramel chocolate cake",
      "basil pesto pasta",
      "loaded nachos",
      "nutella shake",
      "gooey chocolate chip cookie"
    ],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "south-dilli",
    "name": "South Dilli",
    "area": "malad",
    "locality": "Opposite Lemon Tree Premier Hotel, Chincholi Bunder, Malad West",
    "type": "eatery",
    "knownFor": [
      "onion cheese kulche",
      "pahadi chaap",
      "benne podi dosa",
      "makhan mastani with butter kulcha",
      "babycorn salt n pepper",
      "white sauce pasta",
      "mint cooler",
      "lassi",
      "semiya payasam"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DgZ37wKIVzP/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "sozo-izakaya",
    "name": "Sozo Izakaya",
    "area": "malad",
    "locality": "Shop No. 9, Ground Floor, Shreeji Eternity, New Link Rd, Malad (W), Mumbai",
    "type": "eatery",
    "knownFor": [
      "salmon sushi roll",
      "ebi furai",
      "sozo chicken smash bao burger",
      "steamed dumplings",
      "sozo tres leches",
      "steamed cream cheese dumplings",
      "korean gochujang ramen",
      "sozomaki sushi",
      "crispy daikon cake",
      "cottage craze sandos",
      "peach iced tea"
    ],
    "sourceUrl": "https://www.instagram.com/p/DUGAw86jOGq/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "sri-sainath",
    "name": "Sri Sainath",
    "area": "malad",
    "locality": "Opposite Balaji Pure Veg Restaurant, S V Road, Malad West",
    "type": "eatery",
    "knownFor": [
      "mysore masala dosa",
      "bombstick sandwich"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DVLiLNyCL4U/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "stacks-racks",
    "name": "Stacks & Racks",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "stir-fry-grill",
    "name": "Stir Fry Grill",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "the-burrow-cafe",
    "name": "The Burrow Cafe",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "the-food-studio",
    "name": "The Food Studio",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "the-game-ranch",
    "name": "The Game Ranch",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "the-mukbang-cafe",
    "name": "The Mukbang Cafe",
    "area": "malad",
    "locality": "Shop no. 14, Linkway Estate, New Link Road, Malad (W), Mumbai",
    "type": "eatery",
    "knownFor": [
      "nachos",
      "paneer bhurji pizza",
      "mexican sizzler",
      "burnt garlic fried rice with paneer chilli gravy",
      "veg crispy",
      "chocolate volcano",
      "enchiladas",
      "teekha tadka pizza",
      "chinatown sizzler",
      "mexican rice",
      "paneer shanghai",
      "sizzling brownie",
      "spinach paprika sizzler",
      "bbq paneer sizzler",
      "paneer shashlik sizzler"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DIybMvOo2tT/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "the-munch-box",
    "name": "The Munch Box",
    "area": "malad",
    "locality": "Malad West",
    "type": "eatery",
    "knownFor": [
      "crispy seasoned fries",
      "mezze platter",
      "loaded cheesy platter"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dc_-h7ZocFf/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "udupis-cafe",
    "name": "Udupi's Cafe",
    "area": "malad",
    "locality": "Shop No. 2, Shree Sainath Shopping Centre, SV Road, Malad West, Mumbai 400064",
    "type": "eatery",
    "knownFor": [
      "masala dosa",
      "ghee podi dosa",
      "benne dosa",
      "pizza dosa",
      "poori bhaji",
      "upma",
      "paniyaram",
      "pineapple sheera",
      "filter coffee",
      "udupi's special cheese dosa",
      "jini roll dosa",
      "spicy corn cheese uttapam",
      "goli bhaji",
      "kesari bath"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DQ1mj73kz4m/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "uncles-kitchen",
    "name": "Uncle's Kitchen",
    "area": "malad",
    "locality": "Orlem, Malad West",
    "type": "eatery",
    "knownFor": [
      "chicken in garlic hot and sweet sauce",
      "chicken spring rolls",
      "chicken lollipop",
      "chicken mushroom pot rice"
    ],
    "sourceUrl": "https://www.instagram.com/p/DZ7P-87gvfk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "unscrptd",
    "name": "UNSCRPTD",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "vinay-maggi",
    "name": "Vinay Maggi",
    "area": "malad",
    "locality": "Near Ijima Towers, Mindspace, Malad",
    "type": "eatery",
    "knownFor": [
      "maggi noodles"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DF5HCtXPI77/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "vivek-vada-pav",
    "name": "Vivek Vada Pav",
    "area": "malad",
    "locality": "Ganga Vihar, Rd Number 3, Raheja Twp, Malad East",
    "type": "stall",
    "knownFor": [
      "vada pav"
    ],
    "sourceUrl": "https://www.instagram.com/p/DXMsdVdjO7K/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "warehouse",
    "name": "Warehouse",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DN21ojvwviS/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "wins-smoke-house",
    "name": "Win's Smoke House",
    "area": "malad",
    "locality": "Malad",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DLr5zTtJvLp/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "woka-woka",
    "name": "Woka Woka",
    "area": "malad",
    "locality": "Shop No 4, Rimsan Estate, Off New Link Road, Malad West, Mumbai - 64 (Mindspace)",
    "type": "eatery",
    "knownFor": [
      "chilli chicken",
      "spicy ramen",
      "triple fried rice"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DFDWXFyMS8V/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "ashtamii-bhog",
    "name": "Ashtamii Bhog",
    "area": "kandivali",
    "locality": "Mahavir Nagar, Kandivali",
    "type": "eatery",
    "knownFor": [
      "spaghetti pasta with garlic bread",
      "pizza",
      "dimsums",
      "paneer chili",
      "dal tadka rice",
      "grilled paneer",
      "grilled corn",
      "momos/baos"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DHtbKUJywo9/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "azzurro-greens",
    "name": "Azzurro Greens",
    "area": "kandivali",
    "locality": "Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "tomato soup",
      "crispy onion rings",
      "sushi rolls",
      "vegetable pizza",
      "pull-me tiramisu"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DbTlMIGtqCt/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "bahar-biryani-centre",
    "name": "Bahar Biryani Centre",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "chicken biryani"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DYKl6V4t5xF/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "balora-restaurant",
    "name": "Balora Restaurant",
    "area": "kandivali",
    "locality": "New Link Road, Kandivali West, Mumbai 400064",
    "type": "eatery",
    "knownFor": [
      "sushi",
      "sizzler chilly cottage",
      "japanese khao soi curry with sticky rice",
      "oso berry mocktail",
      "starry ocean mocktail",
      "saffron ice cream",
      "chilli cottage cheese",
      "beet asparagus tempura ur amaki",
      "veg lahori",
      "garlic naan",
      "walnut brownie"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DNYTz8poYME/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "banana-leaf",
    "name": "Banana Leaf",
    "area": "kandivali",
    "locality": "Jethava Nagar, Kandivali West; Shraddha Gold Crest, Kasturba Rd, Ghanshyam Nagar, Kandivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "butter garlic idli",
      "pacche benne dosa",
      "dakshin biryani",
      "bella sheera",
      "amras with hot puris",
      "mango milkshake",
      "fresh mango with ice cream"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DXjjqkeDKhg/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "banjos-the-food-chain",
    "name": "Banjo's The Food Chain",
    "area": "kandivali",
    "locality": "Next to KES College, a few minutes from Kandivali Station, Kandivali",
    "type": "eatery",
    "knownFor": [
      "veg delight pizza",
      "loaded nachos",
      "loaded cheesy fries",
      "kitkat milkshake",
      "chocolate brownie with ice cream",
      "grilled sandwich"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dba1bAWvZfm/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "best-borivali-faluda-kulfi-malai-center",
    "name": "Best Borivali Faluda Kulfi Malai Center",
    "area": "kandivali",
    "locality": "Khaugali, Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DFFwcC1yT6s/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "low"
  },
  {
    "id": "bombay-shake-co",
    "name": "Bombay Shake Co.",
    "area": "kandivali",
    "locality": "Opposite Children's Academy School, Ashok Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "grilled cheese chili corn sandwich",
      "hot chocolate",
      "rose cooler",
      "chocolate hazelnut milkshake"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DEctckmNa-c/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "cafe-east-asia",
    "name": "Café East Asia",
    "area": "kandivali",
    "locality": "Near Atul Tower and Dahanukarwadi metro station, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "sushi",
      "thai soup",
      "steamed dumplings",
      "khao suey",
      "sizzling brownie with ice cream",
      "spicy crunchy veg sushi",
      "whiskey flame paneer",
      "loaded nachos with guacamole",
      "yaki soba noodles",
      "peach & apricot zing mocktail",
      "peshawari paneer",
      "crispy veggies",
      "edamame with roasted veg dimsum",
      "dulce cheese cake"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DJwhLnxs_gU/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "classic-cravings",
    "name": "Classic Cravings",
    "area": "kandivali",
    "locality": "Singh Estate Road, Kandivali East (directions: straight from McDonald's to Thakur College, then Singh Estate Road)",
    "type": "eatery",
    "knownFor": [
      "chicken fries",
      "crab lollipop",
      "tandoori lollipop",
      "kurkure momos",
      "chicken tandoor momos",
      "chicken steam momos",
      "chicken pahadi momos",
      "shawarma",
      "chicken bowl shawarma",
      "chicken makhani shawarma"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DeEDBhStuU7/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "crave-junction",
    "name": "Crave Junction",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "strawberry parfaits",
      "strawberry milkshakes",
      "chocolate-covered strawberries",
      "shanghai potato sizzler",
      "bbq paneer sizzler",
      "avocado sev puri",
      "paneer thecha puri",
      "filter coffee",
      "lychee lush",
      "biscoff tres leches",
      "kunafa brownie",
      "pav bhaji sizzler",
      "paprika veggie sizzler",
      "cheese ball in momosra sauce"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DgEshu9o_yk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "creamillaa",
    "name": "Creamillaa",
    "area": "kandivali",
    "locality": "Thakur Village, Kandivali East",
    "type": "eatery",
    "knownFor": [
      "chocolate brownie dessert"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DGVeHrzIQ52/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "delior",
    "name": "Delior",
    "area": "kandivali",
    "locality": "Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "chocolate eclairs",
      "layered tub cakes",
      "dome cakes"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DKY3ndZs4IR/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "dfc-korean-point",
    "name": "DFC Korean Point",
    "area": "kandivali",
    "locality": "Khaugali, Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DFFwcC1yT6s/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "dim-sum-che",
    "name": "Dim Sum Che",
    "area": "kandivali",
    "locality": "Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "ricotta spinach dim sum",
      "veg japanese gyoza",
      "water chestnut & corn dim sum",
      "mushroom cheese mandu",
      "wasabi edamame truffle dim sum",
      "steamed bao buns"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DFPvXEjN7la/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "dmw-pan-asian",
    "name": "DMW Pan Asian",
    "area": "kandivali",
    "locality": "Dahanukar Wadi Rd, Kandivali West, 400067",
    "type": "eatery",
    "knownFor": [
      "nasi goreng rice",
      "asian hot chilli noodles",
      "korean ramen bowl",
      "peri peri cheese momo",
      "tempura asparagus sushi",
      "crunchy cheese finger roll sushi",
      "dim sums"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DJcDGcYIRpq/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "dosti-adda",
    "name": "Dosti Adda",
    "area": "kandivali",
    "locality": "Balaji Roadways, near Raj High School, Damu Nagar, Kandivali East",
    "type": "eatery",
    "knownFor": [
      "french fries",
      "fries blast",
      "wafer chaat masala",
      "fried momos"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Ddo317sOY1U/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "five-palm",
    "name": "Five Palm",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "spicy asian dimsum",
      "cheese naan bomb",
      "blue rice",
      "garnet red mocktail",
      "chocolate dessert",
      "cheese fondue platter",
      "steamed dumplings",
      "paneer and olive pizza",
      "mini bao tacos"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DIvudp0KoTi/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "gen-z-socials-aai-shree-khodiyar-katiyawadi-dhaba",
    "name": "Gen Z Socials & Aai Shree Khodiyar Katiyawadi Dhaba",
    "area": "kandivali",
    "locality": "Kandivali West, 2 minutes from Kandivali Station",
    "type": "eatery",
    "knownFor": [
      "unlimited gujarati thali"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DVvxZTLEvMu/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "jagtap-misal",
    "name": "Jagtap Misal",
    "area": "kandivali",
    "locality": "Thakur Village, Kandivali East",
    "type": "eatery",
    "knownFor": [
      "misal pav"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DT_5KrzghFd/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "low"
  },
  {
    "id": "jain-sweets-bhel-puri-house",
    "name": "Jain Sweets & Bhel Puri House",
    "area": "kandivali",
    "locality": "Opposite Kandivali railway station (East & West), Kandivali",
    "type": "stall",
    "knownFor": [
      "pav bhaji",
      "chole bhature",
      "packaged namkeen snacks",
      "indian sweets"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dd9D-W9szYS/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "just-go-momos",
    "name": "Just Go Momos",
    "area": "kandivali",
    "locality": "Thakur Village, Kandivali East",
    "type": "eatery",
    "knownFor": [
      "steamed momos",
      "pan-fried momos",
      "paneer cheese corn momos"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DGVeHrzIQ52/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "k-town",
    "name": "K-TOWN",
    "area": "kandivali",
    "locality": "Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "cheese corn dog"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DKY3ndZs4IR/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "la-joie",
    "name": "La Joie",
    "area": "kandivali",
    "locality": "Mahavir Nagar, Kandivali",
    "type": "eatery",
    "knownFor": [
      "nutella bombolini",
      "custard bombolini"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Df1nM0rhGx3/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "magari",
    "name": "Magari",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "crispy lotus stem",
      "smoky harissa penne pasta",
      "garlic bread"
    ],
    "sourceUrl": "https://www.instagram.com/p/DaS5TXuiDcb/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "masala-mavens",
    "name": "Masala Maven's",
    "area": "kandivali",
    "locality": "Pancholia School Road, Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "spring rolls",
      "cottage cheese pesto",
      "hot & sour soup",
      "veg crispy",
      "rajma chawal",
      "italian burger",
      "spicy guava mojito",
      "brutella chocolate milkshake",
      "mexican sizzler"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DENP4QcspPg/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "oye-teri-kulcha-culture",
    "name": "Oye Teri Kulcha Culture",
    "area": "kandivali",
    "locality": "Mahavir Nagar, Kandivali",
    "type": "eatery",
    "knownFor": [
      "afghani chaap",
      "crunchy paneer",
      "cheese onion capsicum garlic chili kulcha",
      "amritsari kulcha",
      "sitafal lassi",
      "strawberry lassi",
      "mango lassi",
      "malai dar rasgulla",
      "nawabi litchi"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DbC1dqlsNhl/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "papillon-veg-dining-bar",
    "name": "Papillon Veg Dining & Bar",
    "area": "kandivali",
    "locality": "Kandivali Recreational Club, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "loaded nachos",
      "pav bhaji",
      "cheese pizza",
      "grilled skewers",
      "sundae"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DZg-WaAxtG_/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "peh-pooja-special-pav-bhaji-pulav",
    "name": "Peh Pooja Special Pav Bhaji & Pulav",
    "area": "kandivali",
    "locality": "Khaugali, Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DFFwcC1yT6s/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "pizza-neo",
    "name": "Pizza Neo",
    "area": "kandivali",
    "locality": "Ashok Nagar, Kandivali",
    "type": "eatery",
    "knownFor": [
      "stuffed dough balls",
      "neapolitan pizza",
      "calzones",
      "cheese garlic bread"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DeRwgpDORqa/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "porvai",
    "name": "Porvai",
    "area": "kandivali",
    "locality": "16, Petrol Pump Lane, 158, MHB Colony Rd, Mahavir Nagar, Pragati Society, Siddhivinayak Nagar, Kandivali West (opposite Kandivali Metro Station)",
    "type": "eatery",
    "knownFor": [
      "amma's tomato chutney on toast",
      "yam cutlets",
      "podi fries",
      "sadya on banana leaf",
      "payasam",
      "garlic ghee roast dosa",
      "ghee podi thatte idli",
      "filter coffee",
      "filter coffee softy",
      "chettinad paneer",
      "benne dosa",
      "nannari sharbat",
      "coconut-milk vietnamese filter coffee",
      "chips and chutney platter",
      "malabar curry with steam rice",
      "parripu pradhavan"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DgVIW71osk2/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "radhe-krishna-fast-food",
    "name": "Radhe Krishna Fast Food",
    "area": "kandivali",
    "locality": "Khaugali, Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DFFwcC1yT6s/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "rahe-fruit-shot",
    "name": "Rahe Fruit Shot",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "chocolate burger",
      "guava shot"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DgEshu9o_yk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "rizz",
    "name": "Rizz",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "avocado toast",
      "mini cheese chilli kulcha",
      "pizza",
      "spinach and ricotta ravioli",
      "lavender lady mocktail"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DJYYOrBIusU/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "rolls-on-coals",
    "name": "Rolls On Coals",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "rolls",
      "sandwiches"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DgEshu9o_yk/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "s-mani-dosa-wala",
    "name": "S. Mani Dosa Wala",
    "area": "kandivali",
    "locality": "Mahavir Nagar, Kandivali West",
    "type": "stall",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DLmmnCgTMp7/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "saishas-kitchen",
    "name": "Saisha's Kitchen",
    "area": "kandivali",
    "locality": "Thakur Village, Kandivali East",
    "type": "eatery",
    "knownFor": [
      "fried fish",
      "prawn fry"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DGVeHrzIQ52/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "savoryy-kitchen",
    "name": "Savoryy Kitchen",
    "area": "kandivali",
    "locality": "Thakur Village, Kandivali East",
    "type": "eatery",
    "knownFor": [
      "crunchy dynamite prawns",
      "chicken manchurian"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DGVeHrzIQ52/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "sawant-vada-pav",
    "name": "Sawant Vada Pav",
    "area": "kandivali",
    "locality": "Thakur Village, Kandivali East",
    "type": "stall",
    "knownFor": [
      "vada pav"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DGVeHrzIQ52/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "slow-cafe",
    "name": "SLOW Cafe",
    "area": "kandivali",
    "locality": "4, Mahavir Nagar, Kandivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "broccoli & paneer patty burger",
      "loaded nachos",
      "gochujang noodle bowl",
      "mac n cheese",
      "tiramisu french toast",
      "soft-serve ice cream",
      "strawberry-topped toast",
      "chocolate chunk cookies",
      "croissants"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DXwQvxsoMWc/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "south-tiffin-house",
    "name": "South Tiffin House",
    "area": "kandivali",
    "locality": "Kandivali West Railway Station, Mumbai",
    "type": "eatery",
    "knownFor": [
      "ghee podi idli",
      "medu vada",
      "jini roll dosa",
      "misal pav",
      "filter coffee"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DaIixUcN78i/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "ss-wink-lounge-bar-kitchen",
    "name": "SS Wink Lounge Bar & Kitchen",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "paneer crispy",
      "veg crispy",
      "reshmi paneer",
      "singaporean pot rice"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DdcecPtokdw/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "sugar-n-sparkle",
    "name": "Sugar N Sparkle",
    "area": "kandivali",
    "locality": "Mahavir Nagar, opposite Croma, lane next to S. Mani Dosa Wala, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "tiramisu cheesecake",
      "jamun cheesecake",
      "milk cake",
      "chocolate bowl cake",
      "sizzling brownie",
      "kulhad hot brownie"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DLmmnCgTMp7/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "sure-maa",
    "name": "Sure Maa",
    "area": "kandivali",
    "locality": "Outside Croma store, Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "plant protein rolls",
      "plant protein bowls",
      "soya protein wrap"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DFEnkPES4cd/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "swaad-global-dining-bar",
    "name": "Swaad Global Dining & Bar",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "nachni nachos",
      "paneer makhani fondue",
      "cheese garlic naan",
      "paneer tikka masala",
      "pina colada",
      "paneer thecha",
      "veg shikampuri",
      "dorito tacos",
      "fried veg wonton",
      "sushi rolls",
      "crispy veg rice paper cups",
      "cheese fingers",
      "spicy thecha paneer tikka",
      "steamed veg dimsums",
      "fire cottage cheese",
      "sookhe masala ka paneer",
      "margi paratha",
      "butter tawa naan",
      "dragon fruit mojito",
      "creamy oreo mousse",
      "malaysian laksa soup",
      "saif special pinacolada",
      "bharwan aloo",
      "white sizzling brownie"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DY_iV-CsMtl/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "swagat-pav-patties",
    "name": "Swagat Pav Patties",
    "area": "kandivali",
    "locality": "Mahatma Gandhi Rd, Shankar Pada, Kandivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "pav patties"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DLmo6FfvWdz/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "tacolini-mexican-italian-fusion",
    "name": "Tacolini Mexican Italian Fusion",
    "area": "kandivali",
    "locality": "Shop no 6, Jai Shrinath Niwas, Shantilal Modi Road, Near TP Bhatia College, Kandivali West, Mumbai – 400067",
    "type": "eatery",
    "knownFor": [
      "burrito bowl",
      "margherita-style pizza",
      "penne pasta",
      "loaded nachos",
      "tacos"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DTCZmepjHUK/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "tales-tables",
    "name": "Tales & Tables",
    "area": "kandivali",
    "locality": "Irani Wadi, Kandivali",
    "type": "eatery",
    "knownFor": [
      "cheesy cigars",
      "cheese and dahi kebab",
      "blue pea rice",
      "bartender special mocktail",
      "temptation mocktail",
      "pull me up chocolate cake",
      "loaded nachos",
      "vegetable sizzler",
      "manchurian",
      "veg kolhapuri sabzi",
      "butter roti",
      "chocolate brownie",
      "nepali thukpa momos",
      "shaam savera sabzi",
      "mumbai m chaw rice"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DaiPmVlKKo0/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "tea-pea-cafe",
    "name": "Tea Pea Café",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "cajun teriyaki cottage cheese sandwich",
      "bubble gum bliss",
      "freak shake",
      "lebanese tacos",
      "mango and almond smoothie",
      "hakka noodles",
      "loaded nacho platter",
      "bun maska sandwich"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DKhT6dxIkXG/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "the-jungle-juice",
    "name": "The Jungle Juice",
    "area": "kandivali",
    "locality": "Mahavir Nagar, Kandivali West",
    "type": "stall",
    "knownFor": [
      "mango litchi jungle juice"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DKY3ndZs4IR/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "videsi-locha",
    "name": "Videsi Locha",
    "area": "kandivali",
    "locality": "Off Shankar Lane, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "bhungda bateta",
      "sev ussal pav",
      "garlic butter locha",
      "tandoori cheese locha"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DcvWkQMOxpj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "welcome-fast-food",
    "name": "Welcome Fast Food",
    "area": "kandivali",
    "locality": "Kandivali",
    "type": "eatery",
    "knownFor": [
      "pani puri"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DfKKXY7RSCM/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "aahara-by-south-tiffin-house",
    "name": "Aahara By South Tiffin House",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [
      "kulfi idli",
      "mysore masala nachos",
      "mysore pak rabdi triffle",
      "lotus biscoff french toast"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DNVohRIIV3X/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "aai-shree-khodiyar-kathiyawadi-dhaba",
    "name": "Aai Shree Khodiyar Kathiyawadi Dhaba",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [
      "kathiyawadi thali",
      "amras thali",
      "lassi",
      "tacos"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DZ0pMqXTGuY/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "aamchi-misal",
    "name": "Aamchi Misal",
    "area": "borivali",
    "locality": "Shop No.3, Bella Vista Building, Chandavarkar Road, Borivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "kolhapuri misal",
      "vada pav",
      "misal pav",
      "chutneys",
      "thecha"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DXO1aQBDUft/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "achija-veg-restaurant",
    "name": "Achija Veg Restaurant",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "authentic-kitchen-cafe",
    "name": "Authentic Kitchen Cafe",
    "area": "borivali",
    "locality": "Shop No 5/6 Gorai, Shanti Sagar Society, next to Maxus Mall, Borivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "cheesy grilled sandwich",
      "peri peri fries",
      "white sauce pasta",
      "paneer makhni pizza",
      "elaichi tea",
      "hot coffee",
      "chocolate cold coffee",
      "dark fantasy shake",
      "brownie bites"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DJJwAUZNjL0/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "balaji-99-variety-dosa",
    "name": "Balaji 99 Variety Dosa",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DUSibhogsHe/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "banana-leaf-restaurant",
    "name": "Banana Leaf Restaurant",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "barista-coffee",
    "name": "Barista Coffee",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "bhajiyawala-co",
    "name": "Bhajiyawala & Co.",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "blabber-all-day",
    "name": "Blabber All Day",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "bo-reverie",
    "name": "Bo Reverie",
    "area": "borivali",
    "locality": "Near Shimpoli Metro Station, Borivali, Mumbai",
    "type": "eatery",
    "knownFor": [
      "purple sushi roll",
      "kathiyawadi sushi",
      "spicy avocado sushi",
      "veg avocado sushi",
      "mexican shots",
      "pav bhaji fondue",
      "grilled paneer skewers",
      "methi bajra roti with peru shaak",
      "freaky nutella shake",
      "enchiladas",
      "lotus biscoff cheesecake",
      "dragon glen",
      "bo reverie champs",
      "corn & cheese dim sum",
      "pink sauce pasta",
      "peach iced tea",
      "paneer pasanda",
      "rabdi gulab jamun",
      "mocha frappe cold coffee",
      "cheese & corn dimsum",
      "nachos cheese balls",
      "chur chur naan with dal makhni",
      "chapati roti with gatte ka shaak",
      "jugalbandi",
      "paneer kofta with garlic naan",
      "paneer fondue",
      "paneer lifafa",
      "mexican pot rice",
      "tandoori paneer pizza",
      "rosemary twist mocktail",
      "bo reverie passion mocktail",
      "garlic naan"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dbsh8fMIm1U/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "bombay-sweet-shop",
    "name": "Bombay Sweet Shop",
    "area": "borivali",
    "locality": "Punjabi Lane, LT Road, Borivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "jalebi fafda waffle",
      "pav bhaji pull apart",
      "jhol momos",
      "avo papdi chaat",
      "choka thepla tacos",
      "veronica's cold coffee",
      "raspberry matcha falooda",
      "gulab jamun churros",
      "passion fruit tres leches"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DbAw7_7AsTV/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "borivali-choppati-vibes",
    "name": "Borivali Choppati Vibes",
    "area": "borivali",
    "locality": "Opposite Rajmahal, Target Mall, Chandavarkar Road, Borivali West, near BMC Bhaji Market skywalk exit, Mumbai",
    "type": "eatery",
    "knownFor": [
      "pav bhaji",
      "dosa",
      "godfather sandwich (36 pieces)",
      "jamun panipuri",
      "cadbury choco gola"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DNVvF3asg9u/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "burma-burma",
    "name": "Burma Burma",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "bustle-at-the-rooftop",
    "name": "Bustle - At the Rooftop",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "cafe-pibatie",
    "name": "Cafe Pibatie",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "celebration-365",
    "name": "Celebration 365",
    "area": "borivali",
    "locality": "Yogi Dwar, next to Union Bank of India, Yogi Nagar, Borivali West, Mumbai 400091",
    "type": "eatery",
    "knownFor": [
      "cheese corn roll",
      "mexican grill sandwich",
      "mexican sizzler",
      "veg angara",
      "veg afghani",
      "daal tadka",
      "jeera rice",
      "masala papad",
      "cream almond soup",
      "chocolate sizzling brownie",
      "almond soup",
      "cheese mexican sandwich",
      "chilli paneer",
      "cheese roll",
      "cheese toofani with garlic naan"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DOQLAvujIUG/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "cycle-dosa-wala-of-borivali",
    "name": "Cycle Dosa Wala of Borivali",
    "area": "borivali",
    "locality": "Old MHB Colony, Gorai Road, Borivali West, Mumbai",
    "type": "stall",
    "knownFor": [
      "dosa"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DUqelO2jYqj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "downtown-29",
    "name": "Downtown 29",
    "area": "borivali",
    "locality": "IC Colony, Borivali, Mumbai",
    "type": "eatery",
    "knownFor": [
      "pink sauce spaghetti pasta",
      "crunchy avocado roll",
      "burnt garlic noodles",
      "exotic veggie pot rice",
      "lotus biscoff cheesecake"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DZPJwLNBEn0/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "east-asia-multi-cuisine",
    "name": "East Asia Multi Cuisine",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DLSGm1MzvXK/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "estro",
    "name": "ESTRO",
    "area": "borivali",
    "locality": "Near Ekta Nagar Metro Station, Borivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "golden corn royale kebab",
      "paneer chilli sizzling",
      "farmhouse pizza",
      "royal punjabi bowl",
      "ocean spray",
      "kiwi delight",
      "pull me up dessert",
      "grilled thecha paneer",
      "yellow corn cheese dimsums",
      "cheesy lasagne",
      "peri peri sizzler",
      "chatpata benarsi tomato chaat",
      "exotic vegetable pizza",
      "mini tacos",
      "hummus platter",
      "makhani burrata risotto",
      "exotic vegetable sushi",
      "seekh kabab masala sizzler",
      "methi muthiya sliders",
      "dragon glen mocktail",
      "pistachio basque cheesecake",
      "avocado tacos",
      "banarasi tamatar chaat"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dc_L2C_xbGa/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "golden-delicacy-borivali",
    "name": "Golden Delicacy",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "hira-sandwich",
    "name": "Hira Sandwich",
    "area": "borivali",
    "locality": "Bhagvati Nivas, S.V. Road, Kora Kendra, Borivali West, Mumbai",
    "type": "stall",
    "knownFor": [
      "hira sandwich",
      "cheese chilli toast",
      "masala cheese toast",
      "vegetable cheese toast"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DFTOKdioToI/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "hopleaf-restrobar-and-lounge",
    "name": "Hopleaf RestroBar and Lounge",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "hops-kitchen-bar",
    "name": "HOPS Kitchen & Bar",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [
      "mutton biryani",
      "chicken hakka noodles",
      "bbq chicken pizza",
      "assorted papad basket",
      "murg kalimiri tikka",
      "loaded peri peri fries",
      "mutton ghee roast",
      "surmai tawa fry",
      "sizzling brownie with ice cream"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dd1gXZCtRtV/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "indya-tales",
    "name": "Indya Tales",
    "area": "borivali",
    "locality": "Sky City Mall, Borivali, Mumbai",
    "type": "eatery",
    "knownFor": [
      "benne podi masala dosa",
      "manik chowk special ghugra sandwich",
      "bajre pizza",
      "hummus with falafel",
      "mawa cake"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DbYSfI6vngU/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "k-bhagat-tarachand-borivali",
    "name": "K Bhagat Tarachand",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "ks-charcoal",
    "name": "K's Charcoal",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "kaffeine-cafe-kitchen",
    "name": "Kaffeine Cafe & Kitchen",
    "area": "borivali",
    "locality": "Shop No 1, Ground & First Floor, Sakshat, Navkar Paradise, Shimpoli Rd, opp. Mega Party Hall, Mini Zaveri Bazaar, Mhatre Wadi, Borivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "chatpata khichiya",
      "mushroom hara pyaz with laccha paratha",
      "sobo cheese chili maggi",
      "som tam salad",
      "passionfruit cold brew",
      "tres leches",
      "hot chocolate",
      "puppuccino",
      "subzi kadhai with cheese garlic naan",
      "carrot cake",
      "thai coconut curry",
      "jalapeño poppers",
      "tropical veg pizza",
      "green thai curry with edamame blue rice",
      "red velvet latte"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DEkm1OzyND4/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "kailash-parbat",
    "name": "Kailash Parbat",
    "area": "borivali",
    "locality": "Borivali Link Road, Mumbai",
    "type": "eatery",
    "knownFor": [
      "dahi puri chaat",
      "paneer chilli",
      "chole bhature",
      "gulab jamun with rabri",
      "rice with green vegetable curry"
    ],
    "sourceUrl": "https://www.instagram.com/p/DPHgdRqEoiH/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "khau-gully",
    "name": "Khau Gully",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [
      "pani puri",
      "loaded nachos",
      "paneer chopper rice",
      "grilled cheese sandwich",
      "lemon mojito"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DgukkCbtVRW/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "landmark-restaurant",
    "name": "Landmark Restaurant",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "maa-anjani-pav-bhaji",
    "name": "Maa Anjani Pav Bhaji",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "maharaja-bhog",
    "name": "Maharaja Bhog",
    "area": "borivali",
    "locality": "Sky City Mall, Borivali, Mumbai",
    "type": "eatery",
    "knownFor": [
      "royal thali",
      "ras malai",
      "moong dal halwa",
      "saffron rice",
      "rajasthani kachori",
      "pav bhaji",
      "rajasthani dal baati churma",
      "gujarati thali",
      "punjabi thali",
      "gold thali"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DPYZHeojCBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "malgudi-south-indian-resto-cafe",
    "name": "Malgudi South Indian Resto Cafe",
    "area": "borivali",
    "locality": "S.V. Road, Borivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "podi dosa",
      "thatte idli",
      "filter coffee",
      "chocolate panna cotta",
      "podi cheese balls",
      "ghee podi thatte idli",
      "mulbagal legacy dosa",
      "south khowsuey",
      "coorg idli",
      "masala benne dosa",
      "podi onion uttapam",
      "malgudi picante cocktail",
      "astra cocktail",
      "pineapple sheera"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DPvziVZiGnT/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "mangesh-vada-pav",
    "name": "Mangesh Vada Pav",
    "area": "borivali",
    "locality": "Borivali",
    "type": "stall",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/p/DUSibhogsHe/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "mastee",
    "name": "Mastee",
    "area": "borivali",
    "locality": "Shop 4, A-AHC Limited Homes, Link Road, Borivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "pizza",
      "sizzler",
      "chocolate dessert",
      "deep dish peri peri pizza",
      "desi masala sizzler",
      "broccoli aur paneer ki jugalbandi",
      "purple sushi rolls",
      "chocolate cake with ice cream",
      "pav bhaji pizza",
      "sriracha sushi rolls",
      "monster cheese garlic bread",
      "peri peri sizzler",
      "watermelon splash mocktail",
      "broccoli-paneer jugalbandi",
      "quinoa tikki",
      "moroccan tagine sizzler",
      "blue lagoon cocktail",
      "lemon iced tea",
      "creamy cheesy fusion lasagna",
      "african peri-peri cottage cheese sizzler",
      "burger k bacche mini burgers",
      "ferrero freak shake",
      "chocolate cocoon dessert",
      "nachos with dip",
      "sushi rolls",
      "berry cheesecake dessert",
      "loaded nachos"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DcWGVY8Ba3U/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "mayechibhakar",
    "name": "mayechibhakar",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [
      "kombadi vade",
      "chicken rassa",
      "chicken sukka with bhakri",
      "amboli",
      "ghavne",
      "solkadhi",
      "malvani chicken curry"
    ],
    "sourceUrl": "https://www.instagram.com/p/De7LACHmQNi/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "mh-12-pav-bhaji",
    "name": "MH 12 Pav Bhaji",
    "area": "borivali",
    "locality": "Bhattad Tower, Opp. Korakendra, Borivali (West), Mumbai",
    "type": "eatery",
    "knownFor": [
      "pav bhaji",
      "kolhapuri pav bhaji",
      "masala pav",
      "tawa pulav",
      "pav bhaji pizza"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DTSq1LbDBYW/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "mumbai-kebab-co",
    "name": "Mumbai Kebab Co",
    "area": "borivali",
    "locality": "Opposite Westside store, Chikoowadi, Borivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "chicken seekh kebab",
      "chicken tikka afghani roll",
      "chicken tikka"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DcD-GiGsN3c/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "nuvola-cafe",
    "name": "Nuvola Cafe",
    "area": "borivali",
    "locality": "Shop No. 8, Soni Paradise C.H.S. Ltd., Om Shivam Premises, Shimpoli Rd, Haridas Nagar, Borivali West, Mumbai, Maharashtra 400092",
    "type": "eatery",
    "knownFor": [
      "veggie delight sandwich",
      "korean bun",
      "dark chocolate croissant",
      "premium italian gelato",
      "matcha frappe",
      "cappuccino"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DLFRpHko0wW/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "olive-garden",
    "name": "Olive Garden",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "oota-thindi",
    "name": "Oota Thindi",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "oriv",
    "name": "ORIV",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [
      "ruby galouti kebab",
      "veg tempura roll",
      "sicilian pizza",
      "pesto cheese fondue",
      "love dream mocktail",
      "dim sum platter",
      "wok-tossed paneer bao",
      "soya chaap tikka",
      "oriv special",
      "blue pea rice with yellow thai curry",
      "coffee bean tiramisu"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dgour7GtL-B/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "panchayat",
    "name": "Panchayat",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "pushti-tushti",
    "name": "Pushti Tushti",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "rasraj-pure-veg",
    "name": "Rasraj Pure Veg",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "sagar-chinese",
    "name": "Sagar Chinese",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "sagar-dining-hall",
    "name": "Sagar Dining Hall",
    "area": "borivali",
    "locality": "Just outside Borivali Station, inside a building, Mumbai",
    "type": "eatery",
    "knownFor": [
      "gujarati thali"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DHixAVJNYAG/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "satvam-pure-veg-restaurant",
    "name": "Satvam Pure Veg Restaurant",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "shreeji-malai-gola",
    "name": "Shreeji Malai Gola",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DgukkCbtVRW/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "shreejis-fusion-kitchen",
    "name": "Shreeji's Fusion Kitchen",
    "area": "borivali",
    "locality": "Ganjwala Road, Borivali, Mumbai",
    "type": "eatery",
    "knownFor": [
      "fruit gola"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DUvW6kMCE20/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "shri-krishna-super-sandwich",
    "name": "Shri Krishna Super Sandwich",
    "area": "borivali",
    "locality": "Shop no.13, Raj Crescent, Royal Complex, Eksar Rd, near Daffodils 23 Restaurant, Borivali West, Mumbai",
    "type": "stall",
    "knownFor": [
      "open toast sandwich",
      "sada sandwich"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DbDMrrCtDtB/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "smoke-house-cafe",
    "name": "Smoke House Cafe",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "social",
    "name": "SOCIAL",
    "area": "borivali",
    "locality": "Rooftop, Sky City Mall, Borivali, Mumbai",
    "type": "eatery",
    "knownFor": [
      "banarasi patiyala",
      "toxic lliit",
      "kimchi momo dirty bowl",
      "sizzling smash burger",
      "dhaba style cooker meat"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DgPu7vmgxGJ/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "south-tiffin-house-borivali",
    "name": "South Tiffin House",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "sozo-izakaya-borivali",
    "name": "Sozo Izakaya",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DZUpKH-t0Xj/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "tea-pea-cafe-borivali",
    "name": "Tea Pea Cafe",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "the-chocolate-heaven",
    "name": "The Chocolate Heaven",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "the-villa-exotic",
    "name": "The Villa Exotic",
    "area": "borivali",
    "locality": "Borivali",
    "type": "eatery",
    "knownFor": [],
    "sourceUrl": "https://www.instagram.com/reel/DcdsP9tKbBL/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "wakenbite-momos",
    "name": "Wake'N'Bite Momos",
    "area": "borivali",
    "locality": "Gorai, Borivali West, Mumbai",
    "type": "eatery",
    "knownFor": [
      "chicken popcorn"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DSxMOQuDF4z/",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "low"
  },
  {
    "id": "malad-east-khau-galli",
    "name": "Malad East Khau Galli",
    "area": "malad",
    "locality": "Gaushala Lane, Primal Nagar, Malad East",
    "type": "food_lane",
    "knownFor": [
      "pav bhaji",
      "dosa",
      "tawa pulao",
      "sandwich",
      "bhurji pav",
      "falooda"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=9dHboXnKWu4",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "bansi-vada-pav",
    "name": "Bansi Vada Pav",
    "area": "malad",
    "locality": "Opp. BMC School, Chincholi Bunder Road, Malad West",
    "type": "stall",
    "knownFor": [
      "vada pav",
      "misal pav",
      "kanda bhajiya",
      "samosa pav",
      "jalebi"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4049087158011726581",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 7:30 AM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "vivek-snacks-corner",
    "name": "Vivek Snacks Corner",
    "area": "malad",
    "locality": "Road No. 3, Raheja Township, Malad East",
    "type": "stall",
    "knownFor": [
      "butter vada pav",
      "schezwan vada pav",
      "mysore masala dosa",
      "masala pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=5577550265707086840",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": false,
    "timings": "Sat–Thu 3:00 PM–11:00 PM, Fri 11:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "shiv-misalpav-vadapav",
    "name": "Shiv Misalpav / Vadapav",
    "area": "malad",
    "locality": "Opp. Oberoi Mall, Near Fire Station, Dindoshi, Malad East",
    "type": "stall",
    "knownFor": [
      "misal pav",
      "vada pav",
      "samosa pav",
      "batata bhaji pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2128531945966764904",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 8:00 AM–9:30 PM",
    "confidence": "high"
  },
  {
    "id": "prajapati-vadapav-corner",
    "name": "Prajapati Vadapav Corner",
    "area": "malad",
    "locality": "Ramchandra Lane, Kanchpada, Malad West",
    "type": "stall",
    "knownFor": [
      "vada pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=5518154955272841046",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 2:00 PM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "narmada-vada-pav-centre",
    "name": "Narmada Vada Pav Centre",
    "area": "malad",
    "locality": "Narmada 2, Chincholi Bunder, Malad West",
    "type": "stall",
    "knownFor": [
      "vada pav",
      "bhaji pav",
      "cutlet"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=16930839978342613117",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": "Daily 5:30 PM–9:00 PM",
    "confidence": "high"
  },
  {
    "id": "arvind-vadapav",
    "name": "Arvind Vadapav",
    "area": "malad",
    "locality": "Datta Mandir Road, Pushpa Park, Malad East",
    "type": "stall",
    "knownFor": [
      "vada pav",
      "samosa",
      "mirchi pakoda"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=8716623578369425546",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": "Mon–Sat 3:00 PM–9:00 PM, Sun Closed",
    "confidence": "high"
  },
  {
    "id": "sunny-vada-pav",
    "name": "Sunny Vada Pav",
    "area": "malad",
    "locality": "Gaikwad Nagar, Malvani, Malad West",
    "type": "stall",
    "knownFor": [
      "vada pav",
      "misal pav",
      "fry misal",
      "masala pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=6970044794709458144",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": "Daily 11:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "mr-d-misal-pav",
    "name": "Mr D Misal Pav",
    "area": "malad",
    "locality": "Haji Zakaria Road, Navy Colony, Mamledarwadi, Malad West",
    "type": "eatery",
    "knownFor": [
      "misal pav",
      "fry misal",
      "butter pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=16845077806378331373",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Mon–Sat 7:00 AM–8:00 PM, Sun 7:00 AM–3:00 PM",
    "confidence": "high"
  },
  {
    "id": "kolhapur-bhau-pav-bhaji-centre",
    "name": "Kolhapur Bhau Pav Bhaji Centre",
    "area": "malad",
    "locality": "Malad Shopping Center, SV Road, Vijaykar Wadi, Malad West",
    "type": "stall",
    "knownFor": [
      "pav bhaji",
      "masala pav",
      "tawa pulao",
      "grilled sandwich"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=16258019624639066622",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "ramchandra-gupta-pav-bhaji-wale",
    "name": "Ramchandra Gupta Pav Bhaji Wale",
    "area": "malad",
    "locality": "Ruia Marg, Rani Sati Road, Malad East",
    "type": "stall",
    "knownFor": [
      "pav bhaji",
      "masala pav",
      "tawa pulao"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=12623499291694309738",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 6:30 PM–12:00 AM",
    "confidence": "high"
  },
  {
    "id": "bala-ka-dhaba",
    "name": "Bala Ka Dhaba",
    "area": "malad",
    "locality": "B.J. Patel Road, Marve Road, Malad West",
    "type": "eatery",
    "knownFor": [
      "pav bhaji",
      "masala pav",
      "tawa pulao"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=13856109288134966873",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 12:00 PM–12:00 AM",
    "confidence": "high"
  },
  {
    "id": "aashvi-food-corner",
    "name": "Aashvi Food Corner",
    "area": "malad",
    "locality": "Goraswadi Corner, Near HP Petrol Pump, Malad West",
    "type": "stall",
    "knownFor": [
      "black pav bhaji",
      "pav bhaji",
      "tawa pulao"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=6761249619135370878",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 6:00 PM–2:00 AM",
    "confidence": "high"
  },
  {
    "id": "gupta-bhelpuri-house-liberty-garden",
    "name": "Gupta Bhelpuri House",
    "area": "malad",
    "locality": "Opp. SNDT College, Near Liberty Garden, B.J. Patel Road, Malad West",
    "type": "stall",
    "knownFor": [
      "pani puri",
      "bhel puri",
      "sev puri",
      "dahi puri",
      "toast sandwich"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2920275317702871960",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 4:30 PM–11:30 PM",
    "confidence": "high"
  },
  {
    "id": "jai-bajrang",
    "name": "Jai Bajrang",
    "area": "malad",
    "locality": "Mamlatdarwadi Road No. 1, Near Jan Seva Bank, Malad West",
    "type": "stall",
    "knownFor": [
      "pani puri",
      "dahi puri",
      "sev puri",
      "ragda pattice",
      "bhel puri",
      "sandwich"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=5548373542354922901",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 10:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "deepak-bhelpuri-house",
    "name": "Deepak Bhelpuri House",
    "area": "malad",
    "locality": "Dsouza Market, Orlem, Malad West",
    "type": "stall",
    "knownFor": [
      "pani puri",
      "ragda puri",
      "masala puri",
      "bhel puri"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=6018366569922796429",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": true,
    "timings": "Daily 9:00 AM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "jaiswal-pani-puri",
    "name": "Jaiswal Pani Puri",
    "area": "malad",
    "locality": "Opp. Lilavati School, Kurar Village, Malad East",
    "type": "stall",
    "knownFor": [
      "pani puri",
      "sev puri",
      "ragda puri",
      "chinese bhel"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=14757580314870904242",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": "Daily 9:30 AM–9:30 PM",
    "confidence": "high"
  },
  {
    "id": "balaji-dosa-centre",
    "name": "Balaji Dosa Centre",
    "area": "malad",
    "locality": "Dalmia College Road, Sunder Nagar, Malad West",
    "type": "stall",
    "knownFor": [
      "mysore masala dosa",
      "jini dosa",
      "schezwan masala dosa"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=8862557238071176731",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 5:00 PM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "kulal-udupi-corner",
    "name": "Kulal Udupi Corner",
    "area": "malad",
    "locality": "SV Road, Chincholi Phatak, Malad West",
    "type": "eatery",
    "knownFor": [
      "idli",
      "medu vada",
      "masala dosa",
      "neer dosa",
      "appe"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=9529667319012783179",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Mon–Sat 8:00 AM–3:00 PM, Sun Closed",
    "confidence": "high"
  },
  {
    "id": "saravana-dosa",
    "name": "Saravana Dosa",
    "area": "malad",
    "locality": "Datta Mandir Road, Subhash Lane, Malad East",
    "type": "eatery",
    "knownFor": [
      "sada dosa",
      "ghee podi dosa",
      "thatte idli",
      "medu vada"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=5479104213560131298",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Tue–Sun 7:00 AM–9:30 PM, Mon 4:00 PM–9:30 PM",
    "confidence": "high"
  },
  {
    "id": "famous-idli-centre",
    "name": "Famous Idli Centre",
    "area": "malad",
    "locality": "Old Collector Compound, Malvani, Malad West",
    "type": "eatery",
    "knownFor": [
      "idli",
      "medu vada",
      "dosa"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=13448245633955401928",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 5:30 AM–1:30 PM",
    "confidence": "high"
  },
  {
    "id": "shankar-sandwich",
    "name": "Shankar Sandwich",
    "area": "malad",
    "locality": "Sunder Nagar Road, Malad West",
    "type": "stall",
    "knownFor": [
      "masala toast sandwich",
      "cheese toast sandwich",
      "veg sandwich"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=10538691277035451590",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 4:00 PM–9:00 PM",
    "confidence": "high"
  },
  {
    "id": "satish-sandwich-and-pizza-corner",
    "name": "Satish Sandwich & Pizza Corner",
    "area": "malad",
    "locality": "Evershine Nagar, Malad West",
    "type": "eatery",
    "knownFor": [
      "masala grilled sandwich",
      "toast sandwich",
      "pizza"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=16646201706300665512",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": "Daily 11:30 AM–11:30 PM",
    "confidence": "high"
  },
  {
    "id": "gupta-sandwich-corner",
    "name": "Gupta Sandwich Corner",
    "area": "malad",
    "locality": "Raheja Township, Malad East",
    "type": "stall",
    "knownFor": [
      "masala grill sandwich",
      "veg sandwich",
      "chocolate toast"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=8349688247591972641",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Mon–Sat 11:30 AM–11:00 PM, Sun 3:00 PM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "jkg-famous-dabeli",
    "name": "JKG Famous Dabeli",
    "area": "malad",
    "locality": "Rani Sati Road, Matanpur Nagar, Malad East",
    "type": "stall",
    "knownFor": [
      "dabeli",
      "kutchi kadak misal"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2629883808661192732",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 2:30 PM–9:00 PM",
    "confidence": "high"
  },
  {
    "id": "food-hub-momo",
    "name": "Food Hub! Momo",
    "area": "malad",
    "locality": "New Bhoomi Park, Jankalyan Nagar, Malad West",
    "type": "stall",
    "knownFor": [
      "steamed momo",
      "kurkure momo",
      "tandoori momo"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=15204220948557810961",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": false,
    "timings": "Daily 11:00 AM–12:00 AM",
    "confidence": "high"
  },
  {
    "id": "keshav-momos",
    "name": "Keshav Momo's",
    "area": "malad",
    "locality": "Laxman Nagar Road No. 2, Kurar Village, Malad East",
    "type": "stall",
    "knownFor": [
      "steamed momo",
      "fried momo",
      "tandoori momo"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=6501903111824100650",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": "Daily 5:00 PM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "qutuz-irani-tea-hotel",
    "name": "Qutuz Irani Tea Hotel",
    "area": "malad",
    "locality": "Opp. Evershine Mall, Chincholi Bunder Road, Mindspace, Malad West",
    "type": "eatery",
    "knownFor": [
      "irani chai",
      "bun maska",
      "mutton kheema",
      "shawarma"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=11076079915780146817",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": false,
    "timings": "Open 24 hours",
    "confidence": "high"
  },
  {
    "id": "apna-taste-corner",
    "name": "Apna Taste Corner",
    "area": "malad",
    "locality": "Poddar Road, Malad East",
    "type": "eatery",
    "knownFor": [
      "samosa",
      "vada pav",
      "kachori",
      "sweets"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2588314509886800225",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": true,
    "timings": "Daily 7:00 AM–9:30 PM",
    "confidence": "high"
  },
  {
    "id": "tan-tan-falooda",
    "name": "Tan Tan Falooda",
    "area": "malad",
    "locality": "MHB Colony, Azad Nagar, Malvani, Malad West",
    "type": "eatery",
    "knownFor": [
      "malai falooda",
      "kesar kulfi",
      "mango mastani"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=17379004274378974095",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 1:00 PM–12:00 AM",
    "confidence": "high"
  },
  {
    "id": "kandivali-mahavir-nagar-khau-gali",
    "name": "Khau gali",
    "area": "kandivali",
    "locality": "53, Boraspada Rd, Siddhivinayak Nagar, Panchsheel Garden, Mahavir Nagar, Kandivali West",
    "type": "food_lane",
    "knownFor": [
      "chaat",
      "dosa",
      "momo",
      "dabeli",
      "sandwich",
      "frankie"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=63302063595712602",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": false,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "misal-pav-patil-kolhapuri-thakur-village",
    "name": "Misal Pav Patil Kolhapuri",
    "area": "kandivali",
    "locality": "Swapnpurti bldg corner, Raheja Circle, Thakur Village, Kandivali East",
    "type": "stall",
    "knownFor": [
      "misal pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=9743812336950885303",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": false,
    "timings": "Daily 7:30 AM–4:30 PM",
    "confidence": "high"
  },
  {
    "id": "patil-kolhapuri-missal-corner-thakur-complex",
    "name": "Patil Kolhapuri missal corner",
    "area": "kandivali",
    "locality": "Signal Junction, 90 Feet Rd, Thakur Complex, Kandivali East",
    "type": "stall",
    "knownFor": [
      "misal pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2941841822381250367",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": "Daily 8:00 AM–4:30 PM",
    "confidence": "high"
  },
  {
    "id": "bhaucha-vada-pav-charkop",
    "name": "BHAUCHA VADA PAV",
    "area": "kandivali",
    "locality": "Ganesh Chowk, Charkop Sector 6, Kandivali West",
    "type": "stall",
    "knownFor": [
      "vada pav",
      "misal pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=18284995637885229896",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 8:00 AM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "missal-bowl-branch-2-mahavir-nagar",
    "name": "Missal Bowl Branch 2",
    "area": "kandivali",
    "locality": "Nisarg Heaven, Pawan Dham Marg, opp. MCA Club, Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "misal pav",
      "cheese missal",
      "vada pav",
      "mirchi bhajiya"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4099983050716095645",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 9:00 AM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "kaka-vadapav-charkop",
    "name": "KAKA VADAPAV",
    "area": "kandivali",
    "locality": "Opp. Milan Sweets, Sector 8, Charkop, Kandivali West",
    "type": "stall",
    "knownFor": [
      "vada pav",
      "thecha vada pav",
      "bhaji pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4492899656804665858",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 1:00 PM–9:30 PM",
    "confidence": "high"
  },
  {
    "id": "shree-dutt-vada-pav-ekta-nagar",
    "name": "Shree Dutt Vada Pav",
    "area": "kandivali",
    "locality": "Ekta Nagar Cross Rd, Shravan Nagar, Kandivali West",
    "type": "stall",
    "knownFor": [
      "vada pav",
      "moong bhaji",
      "batata bhaji"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=1392419650890162425",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "jagtap-missal-thakur-village",
    "name": "Jagtap Missal",
    "area": "kandivali",
    "locality": "Evershine Rd, near Thakur Circle, Thakur Village, Kandivali East",
    "type": "eatery",
    "knownFor": [
      "misal pav",
      "vada pav",
      "vada usal"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=14194321431901881036",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 4:00 AM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "bhagat-vada-pav-center-jethava-nagar",
    "name": "Bhagat Vada Pav Center",
    "area": "kandivali",
    "locality": "Narayan Joshi Rd, Jethava Nagar, Kandivali West",
    "type": "stall",
    "knownFor": [
      "tomato vada pav",
      "vada pav",
      "samosa pav",
      "mirchi bhajiya"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=5393303576715984896",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": true,
    "timings": "Daily 5:00 PM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "navdurga-vadapav-bhagat-colony",
    "name": "Navdurga vadapav",
    "area": "kandivali",
    "locality": "Shantilal Modi Rd, Bhagat Colony, Kandivali West",
    "type": "stall",
    "knownFor": [
      "vada pav",
      "ulta vada pav",
      "cheese burst vada pav",
      "thecha vada pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4118759353643777468",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 9:30 AM–11:30 PM",
    "confidence": "high"
  },
  {
    "id": "bhagwati-pav-bhaji-iraniwadi",
    "name": "Bhagwati Pav Bhaji (iraniwadi Kandivali west)",
    "area": "kandivali",
    "locality": "Mathuradas Rd, Iraniwadi, Dahanukar Wadi, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "pav bhaji",
      "cheese pav bhaji",
      "khada pav bhaji",
      "tawa pulao"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=8601878781346865303",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 9:00 AM–3:00 AM",
    "confidence": "high"
  },
  {
    "id": "swagat-pav-patties-pav-bhaji-center",
    "name": "Swagat pav patties pav bhaji center",
    "area": "kandivali",
    "locality": "MG Rd, Dahanukar Wadi, Kandivali West",
    "type": "stall",
    "knownFor": [
      "pav pattice",
      "pav bhaji",
      "pani puri"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=8644462983657305421",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": "Daily 4:00 PM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "mum-mum-special-pav-bhaji-suresh",
    "name": "Mum Mum Special Pav Bhaji By Suresh",
    "area": "kandivali",
    "locality": "MG Rd, opp. Kamla Nagar, Amrut Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "pav bhaji",
      "khada pav bhaji",
      "masala pav",
      "tawa pulao"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=5779148690121594628",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 4:30 PM–12:30 AM",
    "confidence": "high"
  },
  {
    "id": "mum-mum-special-pav-bhaji-ramesh",
    "name": "Mum Mum Special Pav Bhaji Ramesh",
    "area": "kandivali",
    "locality": "MG Rd, Dahanukar Wadi, Shankar Pada, Kandivali West",
    "type": "stall",
    "knownFor": [
      "pav bhaji",
      "kolhapuri pav bhaji",
      "tawa pulao",
      "masala pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=6087932939830904519",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 5:00 PM–12:00 AM",
    "confidence": "high"
  },
  {
    "id": "pavbhaji-bistro-thakur-village",
    "name": "Pavbhaji Bistro",
    "area": "kandivali",
    "locality": "Rakhee Building, Vasant Utsav Phase 1, Thakur Village, Kandivali East",
    "type": "eatery",
    "knownFor": [
      "pav bhaji",
      "black pav bhaji",
      "tawa pulao",
      "bhaji tacos"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=8912596993930144779",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Mon–Fri 11:00 AM–11:00 PM, Sat–Sun 11:30 AM–11:30 PM",
    "confidence": "high"
  },
  {
    "id": "jain-sweet-and-bhelpuri-house-kandivali-west",
    "name": "Jain Sweet & Bhelpuri House",
    "area": "kandivali",
    "locality": "Opp. Kandivali Railway Station, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "pani puri",
      "bhel puri",
      "samosa",
      "kachori",
      "sweets"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=15265562158197145933",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": true,
    "timings": "Daily 7:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "sanghvis-chaat-parekh-nagar",
    "name": "Sanghvi's Chaat",
    "area": "kandivali",
    "locality": "MG Cross Road No. 1, Sai Nagar, Parekh Nagar, Kandivali West",
    "type": "stall",
    "knownFor": [
      "pani puri",
      "sev puri",
      "dahi puri",
      "monaco chaat"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4237814759598193983",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": null,
    "confidence": "medium"
  },
  {
    "id": "gupta-bhelpuri-and-snacks-mahavir-nagar",
    "name": "Gupta Bhelpuri and snacks",
    "area": "kandivali",
    "locality": "Raj Arcade, Mahavir Nagar, Kandivali West",
    "type": "stall",
    "knownFor": [
      "pani puri",
      "bhel puri",
      "sev puri",
      "dahi puri",
      "toast sandwich"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=6732349163008917388",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 400
    },
    "vegetarian": null,
    "timings": "Daily 12:00 PM–12:00 AM",
    "confidence": "high"
  },
  {
    "id": "ekta-chana-bhandar-charkop",
    "name": "Ekta Chana Bhandar",
    "area": "kandivali",
    "locality": "RDP 8, Charkop Sector 3, Kandivali West",
    "type": "stall",
    "knownFor": [
      "pani puri",
      "sev puri",
      "bhel puri",
      "dahi vada",
      "sandwich"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=6436022307554207868",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 11:00 AM–11:30 PM",
    "confidence": "high"
  },
  {
    "id": "vk-snacks-corner-ashok-nagar",
    "name": "V K Snacks Corner",
    "area": "kandivali",
    "locality": "Ashok Nagar, Kandivali East",
    "type": "eatery",
    "knownFor": [
      "sev puri",
      "pani puri",
      "bhel puri",
      "dahi papdi chaat",
      "pav bhaji"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=8522761660518359315",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 9:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "gupta-panipuri-center-ganesh-nagar",
    "name": "Gupta Panipuri Center",
    "area": "kandivali",
    "locality": "Ambedkar Rd, Ganesh Nagar, Kandivali West",
    "type": "stall",
    "knownFor": [
      "pani puri",
      "ragda puri",
      "sev puri",
      "dahi puri"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=11846960836529664856",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 2:00 PM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "rasam-podi-kandivali-west",
    "name": "Rasam Podi",
    "area": "kandivali",
    "locality": "Mahavir Majesty, MG Rd, Bhagat Colony, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "banana leaf idli",
      "thatte idli",
      "benne dosa",
      "rasam vada"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=10498382618317585050",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Tue–Fri 8:00 AM–10:30 PM, Sat–Sun 8:00 AM–11:30 PM, Mon Closed",
    "confidence": "high"
  },
  {
    "id": "ammas-benne-house-kandivali-west",
    "name": "Amma's Benne House",
    "area": "kandivali",
    "locality": "Gold Crest Business, Kasturba Rd, Jethava Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "benne dosa",
      "mysore masala dosa",
      "idli",
      "medu vada"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4677008235084655880",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 8:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "om-sai-dosa-center-thakur-village",
    "name": "Om Sai Dosa Center",
    "area": "kandivali",
    "locality": "Rangoli Building, Vasant Utsav Complex, Thakur Village, Kandivali East",
    "type": "eatery",
    "knownFor": [
      "jini dosa",
      "cheese mysore masala dosa",
      "pasta dosa",
      "sandwich"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=10310455557131050861",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 9:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "om-sai-dosa-centre-jethava-nagar",
    "name": "Om Sai Dosa Centre",
    "area": "kandivali",
    "locality": "Narayan Joshi Rd No. 2, Jethava Nagar, Kandivali West",
    "type": "stall",
    "knownFor": [
      "mysore masala dosa",
      "jini dosa",
      "matka dosa"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=10088571546225382827",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 11:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "nandu-dosa-dinner-mahavir-nagar",
    "name": "Nandu Dosa Dinner",
    "area": "kandivali",
    "locality": "Pancholia School Rd, Mahavir Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "jini dosa",
      "manchurian dosa",
      "cheese masala dosa",
      "dry chilli idli"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=757469563317606873",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 10:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "sanju-frankie-ashok-nagar",
    "name": "SANJU FRANKIE (SANJU FASTFOOD)",
    "area": "kandivali",
    "locality": "Near Children's Academy School, Ashok Nagar, Kandivali East",
    "type": "stall",
    "knownFor": [
      "cheese chilly frankie",
      "paneer schezwan frankie",
      "masala toast sandwich"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=3580192293867009647",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 4:00 PM–12:00 AM",
    "confidence": "high"
  },
  {
    "id": "rf-snacks-thakur-complex",
    "name": "R.F. Snacks",
    "area": "kandivali",
    "locality": "Saraf Chaudhary Nagar, Thakur Complex, Kandivali East",
    "type": "stall",
    "knownFor": [
      "noodles manchurian frankie",
      "paneer cheese frankie"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=5664296670545405721",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 10:00 AM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "the-paandaa-momos-mahavir-nagar",
    "name": "The Paandaa momo's",
    "area": "kandivali",
    "locality": "MHB Colony Rd, Mahavir Nagar, Kandivali West",
    "type": "stall",
    "knownFor": [
      "kurkure momo",
      "afghani momo",
      "pan fried momo"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=7078907086435662610",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 5:30 PM–12:00 AM",
    "confidence": "high"
  },
  {
    "id": "rajubhai-dhoklawala-kandivali-west",
    "name": "Rajubhai Dhoklawala",
    "area": "kandivali",
    "locality": "Ratna Rajul, MG Rd, opp. Kamla Nagar, Kandivali West",
    "type": "eatery",
    "knownFor": [
      "dhokla",
      "nylon khaman",
      "dabeli dhokla",
      "fafda",
      "jalebi",
      "samosa"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=17600732628838545478",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": true,
    "timings": "Tue–Sun 7:00 AM–10:00 PM, Mon 7:00 AM–3:00 PM",
    "confidence": "high"
  },
  {
    "id": "mangesh-vadapav-centre-borivali-west",
    "name": "Mangesh Vadapav Centre",
    "area": "borivali",
    "locality": "1 Mangeah, Vada Pav, opp. Madhur Society, Babhai Naka, Borivali West",
    "type": "stall",
    "knownFor": [
      "vada pav",
      "samosa pav",
      "patti samosa",
      "misal pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=17135512040098513252",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 3:45 PM–10:15 PM",
    "confidence": "high"
  },
  {
    "id": "bhoomi-kolhapuri-borivali-west",
    "name": "Bhoomi kolhapuri",
    "area": "borivali",
    "locality": "Sardar Vallabhbhai Patel Rd, opp. MTNL Office, Shanti Nagar, Borivali West",
    "type": "stall",
    "knownFor": [
      "kolhapuri misal pav",
      "bhaji misal pav",
      "vada misal"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=7655454940394969432",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 8:00 AM–8:30 PM",
    "confidence": "high"
  },
  {
    "id": "puneri-misal-1-borivali-east",
    "name": "Puneri Misal 1 (food Planet)",
    "area": "borivali",
    "locality": "Rane Lane, Dattapada Rd, opposite Bank Of Baroda, Borivali East",
    "type": "stall",
    "knownFor": [
      "misal pav",
      "vada pav",
      "samosa pav",
      "chinese bhel"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2102887073947104653",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Mon–Sat 8:00 AM–8:00 PM, Sun 9:00 AM–2:45 PM",
    "confidence": "high"
  },
  {
    "id": "sitaram-tea-stall-borivali-east",
    "name": "Sitaram Tea Stall",
    "area": "borivali",
    "locality": "Building 3-B, Shankheshwar Nagar, Borivali East",
    "type": "stall",
    "knownFor": [
      "samosa misal pav",
      "usal pav",
      "tea",
      "kesar ukala"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=14226476297785812925",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": "Mon–Sat 5:15 AM–8:00 PM, Sun 9:15 AM–8:00 PM",
    "confidence": "high"
  },
  {
    "id": "maitri-foods-eksar-borivali-west",
    "name": "Maitri Foods",
    "area": "borivali",
    "locality": "Opp. St. Lawrence High School, Eksar, Borivali West",
    "type": "stall",
    "knownFor": [
      "vada pav",
      "misal pav",
      "vada misal",
      "bhajia"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=15226833055846694890",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": "Mon–Sat 9:00 AM–9:00 PM, Sun Closed",
    "confidence": "high"
  },
  {
    "id": "nashik-misal-house-ic-colony",
    "name": "Nashik Misal house (by Rudved food’s)",
    "area": "borivali",
    "locality": "Audumbar Chaya CHSL, A-1, near Yes Bank, I C Colony, Borivali West",
    "type": "eatery",
    "knownFor": [
      "nashik misal pav",
      "tarri poha",
      "vada rassa",
      "dahi misal pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=8865427824768311200",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": "Tue–Wed 7:30 AM–11:00 PM, Thu–Sat 7:30 AM–10:30 PM, Sun 7:30 AM–11:30 PM, Mon 8:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "girgaon-katta-borivali-west",
    "name": "Girgaon Katta",
    "area": "borivali",
    "locality": "Shop No. 2, Sai Leela Building, SV Rd, opposite Moksh Plaza, Maharashtra Nagar, Borivali West",
    "type": "eatery",
    "knownFor": [
      "dahi misal pav",
      "sabudana vada",
      "vada pav",
      "kothimbir vadi",
      "thalipeeth"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4059765285412788236",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 8:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "godwa-borivali-west",
    "name": "Godwa",
    "area": "borivali",
    "locality": "Shop No. 9, Ramakrishna CHSL, LT Rd, Gautam Nagar, Borivali West",
    "type": "eatery",
    "knownFor": [
      "misal pav",
      "kothimbir vadi",
      "thalipeeth",
      "sabudana vada",
      "puran poli"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=8170184358399771668",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 8:00 AM–10:30 PM",
    "confidence": "high"
  },
  {
    "id": "sarjenas-bombay-snack-exchange-borivali",
    "name": "Sarjena's Bombay Snack Exchange",
    "area": "borivali",
    "locality": "Ground floor, Shroff Arcade, Shop No. 8/A, Sodawala Ln, Borivali West",
    "type": "eatery",
    "knownFor": [
      "vada pav",
      "cheese burst vada pav",
      "misal pav",
      "pav bhaji",
      "masala pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2926884237537629494",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 7:00 AM–12:00 AM",
    "confidence": "high"
  },
  {
    "id": "maa-anjani-pav-bhaji-center-borivali",
    "name": "Maa Anjani Pav Bhaji Center",
    "area": "borivali",
    "locality": "Shop no 1, Plot 711, RM Bhattad Rd, near Center Point Dhaba, Rayani Gram, Borivali West",
    "type": "eatery",
    "knownFor": [
      "black pav bhaji",
      "red pav bhaji",
      "thecha pav",
      "burnt garlic kothmir masala pav",
      "tawa pulao"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=1371421122165019853",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 12:30 PM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "subhash-food-corner-borivali-west",
    "name": "Subhash Food corner",
    "area": "borivali",
    "locality": "Front of Goyal Shopping Arcade, LT Rd, Sundar Nagar, Borivali West",
    "type": "stall",
    "knownFor": [
      "pav bhaji",
      "tawa pulao",
      "cham cham pav",
      "cheese masala pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4113198961161318782",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Mon–Fri 7:00 PM–3:00 AM, Sat–Sun 7:00 AM–3:00 AM",
    "confidence": "high"
  },
  {
    "id": "hari-om-subhash-pavbhaji-borivali",
    "name": "Hari Om Subhash Pavbhaji",
    "area": "borivali",
    "locality": "LT Rd, near Madhuram Sweets, Gyan Nagar, Mhatre Wadi, Borivali West",
    "type": "stall",
    "knownFor": [
      "black pav bhaji",
      "amul pav bhaji",
      "tawa pulao"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=17558468819664780372",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 7:00 PM–2:30 AM",
    "confidence": "high"
  },
  {
    "id": "gupta-bhelpuri-devki-nagar-borivali",
    "name": "Gupta Bhelpuri",
    "area": "borivali",
    "locality": "Shop No 8, Devki Ashriwad Complex, Devki Nagar, Borivali West",
    "type": "stall",
    "knownFor": [
      "sev puri",
      "dahi puri",
      "bhel puri",
      "pani puri",
      "cheese chilly toast"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2130816654551023616",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "bharat-chana-and-bhelpuri-shimpoli",
    "name": "Bharat Chana and Bhelpuri",
    "area": "borivali",
    "locality": "Plot no 4, Shimpoli Rd, near Dwarka Hotel, Vivekanand Nagar, Borivali West",
    "type": "stall",
    "knownFor": [
      "sindhi pani puri",
      "sev puri",
      "dahi papdi chaat",
      "ragda pattice"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2689177295052106255",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 10:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "janta-bhel-puri-corner-babhai-naka",
    "name": "Janta Bhel Puri Corner",
    "area": "borivali",
    "locality": "Emperor, LT Rd, opposite BMC School, Babhai Naka, Borivali West",
    "type": "stall",
    "knownFor": [
      "dahi puri",
      "pani puri",
      "bhel puri",
      "chaat"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=12013296846945315919",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": null,
    "timings": "Daily 10:00 AM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "shreeji-malai-gola-borivali-west",
    "name": "Shreeji Malai Gola (Borivali West Khaugalli)",
    "area": "borivali",
    "locality": "Sardar Vallabhbhai Patel Rd, Pai Nagar, Borivali West",
    "type": "stall",
    "knownFor": [
      "malai gola",
      "sev puri",
      "pani puri",
      "dahi puri"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=10739866191463950450",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": null,
    "timings": null,
    "confidence": "high"
  },
  {
    "id": "borivali-famous-dabeli-shanti-nagar",
    "name": "Borivali Famous Dabeli (BFD)",
    "area": "borivali",
    "locality": "Krishna Nagar, Shanti Nagar, Borivali West",
    "type": "stall",
    "knownFor": [
      "kutchi dabeli",
      "cheese dabeli",
      "sing pav"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2811047066796078036",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 1:30 PM–9:30 PM",
    "confidence": "high"
  },
  {
    "id": "dashrath-sandwiches-punjabi-lane",
    "name": "Dashrath Sandwiches",
    "area": "borivali",
    "locality": "217, Punjabi Ln, Manek Nagar, Maharashtra Nagar, Borivali West",
    "type": "stall",
    "knownFor": [
      "junglee cheese grill sandwich",
      "cheese chilly sandwich",
      "kachumber grill sandwich"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=7025508832377424905",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 12:30 PM–11:45 PM",
    "confidence": "high"
  },
  {
    "id": "rajendra-fast-food-punjabi-lane",
    "name": "Rajendra Fast Food",
    "area": "borivali",
    "locality": "Punjabi Ln, near Book Plaza, Maharashtra Nagar, Borivali West",
    "type": "eatery",
    "knownFor": [
      "mysore masala dosa",
      "jini dosa",
      "uttappa",
      "frankie",
      "pani puri"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=5609507600520822059",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 8:00 AM–11:30 PM",
    "confidence": "high"
  },
  {
    "id": "nandu-dosa-and-dinner-borivali-west",
    "name": "Nandu Dosa & Dinner",
    "area": "borivali",
    "locality": "Kent Garden, TPS Rd, Near M K School, Gautam Nagar, Borivali West",
    "type": "eatery",
    "knownFor": [
      "jini dosa",
      "paneer chilli dosa",
      "chopsuey dosa",
      "dilkush dosa",
      "idli sambar"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=14474004460534945710",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Daily 10:00 AM–3:00 PM, 4:00 PM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "namma-benne-house-borivali-west",
    "name": "Namma Benne House- Taste The Authenticity Of Bengaluru",
    "area": "borivali",
    "locality": "Shop no 5/6, Shroff Towers, Sodawala Ln, near Croma, Himmat Nagar, Borivali West",
    "type": "eatery",
    "knownFor": [
      "benne dosa",
      "thatte idli",
      "dal vada",
      "mangalore buns",
      "filter coffee"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4051747621507673911",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": true,
    "timings": "Tue–Sun 7:00 AM–2:00 PM & 5:00 PM–12:00 AM, Mon 5:00 PM–10:30 PM",
    "confidence": "high"
  },
  {
    "id": "natural-dosa-borivali-east",
    "name": "Natural Dosa",
    "area": "borivali",
    "locality": "Mahatma Gandhi Cross Rd, opp. Mannapuram Gold Loan, Chinchpada, Borivali East",
    "type": "stall",
    "knownFor": [
      "dosa",
      "idli",
      "medu vada"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=15878350893781486007",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": true,
    "timings": "Daily 5:00 AM–10:30 PM",
    "confidence": "high"
  },
  {
    "id": "vijay-dosa-and-sandwich-corner-kastur-park",
    "name": "Vijay dosa and sandwich corner",
    "area": "borivali",
    "locality": "Kastur Park, Borivali West",
    "type": "stall",
    "knownFor": [
      "mysore masala dosa",
      "kerala dosa",
      "pizza dosa",
      "grilled sandwich"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=6882958832873437552",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Mon–Sat 11:00 AM–11:00 PM, Sun 12:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "shashwath-frankie-2-shimpoli",
    "name": "Shashwath Frankie 2",
    "area": "borivali",
    "locality": "Shop no. 14, Yash Krupa, Chikuwadi Rd, Shimpoli, Borivali West",
    "type": "stall",
    "knownFor": [
      "noodles manchurian cheese frankie",
      "tandoori paneer frankie",
      "manchurian schezwan frankie"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=2147716543154919072",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 4:00 PM–10:00 PM",
    "confidence": "high"
  },
  {
    "id": "anil-frankie-and-sandwich-kastur-park",
    "name": "Anil Frankie And Sandwich",
    "area": "borivali",
    "locality": "1, off Shimpoli Rd, near Reliance Mall, Kastur Park, Borivali West",
    "type": "stall",
    "knownFor": [
      "veg noodle cheese frankie",
      "manchurian noodle cheese frankie",
      "open cheese chilly toast"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=12361525557950967883",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Mon–Fri 1:00 PM–10:30 PM, Sat–Sun 1:00 PM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "grab-some-momos-ic-colony",
    "name": "Grab Some Momos",
    "area": "borivali",
    "locality": "Shop no 5, Holy Cross Rd, opp. Veda Apartment, I C Colony, Borivali West",
    "type": "eatery",
    "knownFor": [
      "tandoori momos",
      "cheese burst veg momos",
      "crispy chicken cheese momos",
      "kurkure momos"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4223706207470143980",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": false,
    "timings": "Daily 9:00 AM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "shirkes-momos-chikuwadi",
    "name": "Shirke's Momos",
    "area": "borivali",
    "locality": "Opp. Garden Grove Mall, Zudio Westside, Chikuwadi, Borivali West",
    "type": "stall",
    "knownFor": [
      "kurkure momos",
      "tandoori gravy momos",
      "chingari momos",
      "steam momos"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=4752996579973303459",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 1,
      "max": 200
    },
    "vegetarian": true,
    "timings": "Daily 6:00 PM–11:00 PM",
    "confidence": "high"
  },
  {
    "id": "ando-ki-taazgi-ic-colony",
    "name": "Ando Ki Taazgi",
    "area": "borivali",
    "locality": "Gali No 14, Link Rd, Ganpat Patil Nagar, Borivali West",
    "type": "stall",
    "knownFor": [
      "egg ghotala",
      "egg bhurji",
      "boiled egg pav",
      "egg dosa"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=13526735481605653798",
    "lat": null,
    "lng": null,
    "priceForOne": {
      "min": 200,
      "max": 400
    },
    "vegetarian": false,
    "timings": "Daily 8:00 PM–2:00 AM",
    "confidence": "high"
  },
  {
    "id": "mumbadevi-jalebiwala-jambli-gali",
    "name": "Mumbadevi Jalebiwala : Borivali (west)",
    "area": "borivali",
    "locality": "Shop No. 3, Ipsit Anand Mangal, Jambli Gali, Jain Mandir Rd, near Moksh Plaza, Borivali West",
    "type": "eatery",
    "knownFor": [
      "desi ghee jalebi",
      "fafda",
      "papdi",
      "moong dal kachori"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=911402928658657538",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": true,
    "timings": "Daily 7:00 AM–9:30 PM",
    "confidence": "high"
  },
  {
    "id": "surbhi-sweets-and-snacks-borivali-east",
    "name": "Surbhi Sweets & Snacks",
    "area": "borivali",
    "locality": "Shop No. 1, 2, Kasturba Main Road, near Borivali Station, Borivali East",
    "type": "eatery",
    "knownFor": [
      "vada pav",
      "samosa pav",
      "bhajiya pav",
      "lassi",
      "sweets"
    ],
    "sourceUrl": "https://maps.google.com/maps?cid=13584737283844580685",
    "lat": null,
    "lng": null,
    "priceForOne": null,
    "vegetarian": true,
    "timings": "Daily 7:30 AM–10:30 PM",
    "confidence": "high"
  }
];
const _zoneCount = {malad: 0, kandivali: 0, borivali: 0};
const EXTRA_PLACES = RAW_PLACES.map(item => {
  const idx = _zoneCount[item.area]++;
  const col = idx % 5;
  const row = Math.floor(idx / 5);
  const parts = [];
  if (item.knownFor && item.knownFor.length) parts.push('Known for: ' + item.knownFor.join(', '));
  if (item.vegetarian === true) parts.push('Pure veg');
  if (item.priceForOne) parts.push('₹' + item.priceForOne.min + '–₹' + item.priceForOne.max);
  if (item.timings) parts.push(item.timings);
  return {
    id: item.id,
    z: item.area,
    n: item.name,
    ar: item.locality,
    x: 44 + col * 11 + (row % 2) * 3,
    y: 16 + row * 13,
    k: parts.join(' · '),
    type: item.type,
    knownFor: item.knownFor,
    sourceUrl: item.sourceUrl,
    priceForOne: item.priceForOne,
    vegetarian: item.vegetarian,
    timings: item.timings,
    confidence: item.confidence
  };
});
const PL=[{id:'ashok',n:'Ashok Vada Pav',ar:'Dadar',x:48,y:50},{id:'aaswad',n:'Aaswad Misal',ar:'Dadar',x:66,y:58},{id:'sardar',n:'Sardar Pav Bhaji',ar:'Tardeo',x:42,y:74},{id:'kyani',n:'Kyani & Co.',ar:'Marine Lines',x:36,y:88},{id:'cannon',n:'Cannon Pav Bhaji',ar:'CSMT',x:62,y:93},{id:'elco',n:'Elco Pani Puri',ar:'Bandra',x:52,y:22},
{id:'m1',z:'malad',n:'Malad Khau Galli',ar:'Marve Road, Malad West',x:46,y:35,k:'Known for chaat, rolls, Chinese and desserts. Busy after dark.'},
{id:'m2',z:'malad',n:'Aaron’s',ar:'Orlem Church, Malad',x:58,y:62,k:'Known for non-veg snacks.'},
{id:'k1',z:'kandivali',n:'Mahavir Nagar Khau Galli',ar:'Kandivali West',x:50,y:40,k:'Veg street food: momos, dosa, jhalmuri and chaap.'},
{id:'k2',z:'kandivali',n:'Avantika Chennai Cafe',ar:'Mahavir Nagar',x:62,y:58,k:'Known for the Mickey Mouse dosa.'},
{id:'k3',z:'kandivali',n:'Jungle Juice Centre',ar:'Mahavir Nagar',x:42,y:72,k:'Known for fresh juices.'},
{id:'b1',z:'borivali',n:'Borivali Khau Galli',ar:'Near Borivali station',x:48,y:36,k:'Traditional and modern street food. Open evenings.'},
{id:'b2',z:'borivali',n:'SV Patel Road Khau Galli',ar:'Borivali West',x:60,y:56,k:'Known for pizza sev puri and loaded sandwiches.'},
{id:'b3',z:'borivali',n:'Pipasa',ar:'Goyal Shopping Arcade, Borivali West',x:44,y:74,k:'Known for vada pav and samosa pav.'},
...EXTRA_PLACES];
let P=[{id:1,u:'a',p:'ashok',d:'vp',s:5,price:20,w:'Empty',tip:'Ask for extra garlic chutney',h:14,t:'2d'},
{id:2,u:'m',p:'ashok',d:'vp',s:4,price:25,w:'Long queue',tip:'Go before 9 AM, sells out by noon',h:9,t:'5d'},
{id:3,u:'r',p:'sardar',d:'pb',s:5,price:190,w:'Moderate',tip:'Extra butter pav is worth it',h:21,t:'1w'},
{id:4,u:'i',p:'aaswad',d:'ms',s:4,price:140,w:'Empty',tip:'Ask for the tarri on the side',h:7,t:'3d'},
{id:5,u:'a',p:'elco',d:'pp',s:5,price:70,w:'Long queue',tip:'The sev puri is the sleeper hit',h:11,t:'1d'},
{id:6,u:'y',p:'ashok',d:'vp',s:4,price:20,w:'Empty',tip:'Cash only',h:3,t:'4d'},
{id:7,u:'m',p:'kyani',d:'bm',s:5,price:60,w:'Moderate',tip:'Dip the bun in the chai',h:17,t:'6d'},
{id:8,u:'k',p:'cannon',d:'pb',s:4,price:160,w:'Moderate',tip:'Order less spicy if new to it',h:5,t:'2w'},
{id:9,u:'p',p:'aaswad',d:'ms',s:5,price:150,w:'Moderate',tip:'Order extra farsan on top',h:6,t:'1d'},
{id:10,u:'d',p:'elco',d:'pp',s:4,price:80,w:'Long queue',tip:'Line shortens after 7 PM',h:4,t:'3d'}];
let S={tab:'map',f:'all',sel:'m1',dish:null,liked:{},react:{},me:'friends',z:'malad',d:'',dr:{img:'',d:'',p:'',s:0,price:'',w:'Moderate',tip:'',ai:0}};
const $=s=>document.querySelector(s),pl=id=>PL.find(x=>x.id==id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ps=id=>P.filter(x=>x.p==id),avg=(a,k)=>a.reduce((n,x)=>n+x[k],0)/a.length;
const stars=n=>'<span class="st" aria-label="'+n.toFixed(1)+' stars">'+'★'.repeat(Math.round(n))+'<i>'+'★'.repeat(5-Math.round(n))+'</i></span>';
const av=u=>'<span class="av" style="background:'+U[u].c+'">'+U[u].n[0]+'</span>';
const BODY={
vp:'<path d="M46 84Q100 36 154 84Q100 76 46 84Z" fill="#F0BE63"/><rect x="48" y="84" width="104" height="22" rx="11" fill="#D9963A"/><circle cx="100" cy="80" r="21" fill="#C77A22"/><circle cx="91" cy="74" r="2.6" fill="#E9AA55"/><circle cx="108" cy="84" r="2.6" fill="#E9AA55"/><circle cx="101" cy="72" r="2" fill="#E9AA55"/><circle cx="94" cy="88" r="2" fill="#E9AA55"/><path d="M138 108q16-4 24 6q-14 2-24-6z" fill="#3E9B3A"/><circle cx="62" cy="110" r="5" fill="#C0392B"/><circle cx="72" cy="114" r="3.5" fill="#2E8B3E"/>',
pb:'<circle cx="100" cy="78" r="32" fill="#fff"/><circle cx="100" cy="78" r="27" fill="#D8431C"/><path d="M80 74q10-10 20 0t20 0" stroke="#EE7A3A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M82 86q9-8 18 0t18 0" stroke="#B5301A" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="92" y="62" width="16" height="12" rx="2" fill="#FFE27A"/><circle cx="84" cy="70" r="2" fill="#2E8B3E"/><circle cx="116" cy="84" r="2" fill="#2E8B3E"/><circle cx="104" cy="92" r="2" fill="#2E8B3E"/><rect x="34" y="96" width="42" height="24" rx="12" fill="#E7AE55"/><rect x="124" y="100" width="42" height="24" rx="12" fill="#D9963A"/>',
ms:'<circle cx="100" cy="80" r="34" fill="#fff"/><circle cx="100" cy="80" r="29" fill="#B3261E"/><path d="M76 74q8-10 16 0t16 0t16 0" stroke="#F2C230" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M78 84q8-10 16 0t16 0t16 0" stroke="#F2C230" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M82 94q8-8 14 0t14 0t14 0" stroke="#F6D55C" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="90" cy="70" r="3" fill="#7B3FA0"/><circle cx="112" cy="76" r="3" fill="#7B3FA0"/><circle cx="100" cy="64" r="2.5" fill="#2E8B3E"/><circle cx="104" cy="88" r="2.5" fill="#2E8B3E"/><path d="M140 108a14 14 0 0 1 28 0z" fill="#F7E04A"/><rect x="30" y="104" width="38" height="20" rx="10" fill="#E7AE55"/>',
pp:'<circle cx="64" cy="86" r="15" fill="#E3A93E"/><circle cx="64" cy="80" r="5" fill="#B8791F"/><circle cx="100" cy="100" r="15" fill="#EBB44A"/><circle cx="100" cy="94" r="5" fill="#B8791F"/><circle cx="96" cy="68" r="15" fill="#E3A93E"/><circle cx="96" cy="62" r="5" fill="#B8791F"/><circle cx="130" cy="84" r="15" fill="#EBB44A"/><circle cx="130" cy="78" r="5" fill="#B8791F"/><path d="M152 50h26l-3 46q0 4-4 4h-12q-4 0-4-4z" fill="#69C24E"/><path d="M152 50h26" stroke="#fff" stroke-width="3"/>',
bm:'<ellipse cx="92" cy="90" rx="42" ry="22" fill="#E2A24C"/><ellipse cx="92" cy="84" rx="40" ry="18" fill="#F0BE63"/><rect x="62" y="76" width="60" height="12" rx="4" fill="#FFE27A"/><path d="M64 70q28-14 56 0" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/><path d="M144 60h26l-3 38q0 4-4 4h-12q-4 0-4-4z" fill="#C9803A"/><rect x="144" y="60" width="26" height="7" fill="#F3D9A8"/><path d="M170 70q10 0 10 10t-10 10" stroke="#fff" stroke-width="3" fill="none"/>',
dosa:'<ellipse cx="96" cy="86" rx="70" ry="20" transform="rotate(-10 96 86)" fill="#E0A23C"/><ellipse cx="96" cy="82" rx="64" ry="14" transform="rotate(-10 96 82)" fill="#EDBB5A"/><path d="M50 92Q96 70 150 72" stroke="#C98A28" stroke-width="2" fill="none" stroke-dasharray="4 5"/><circle cx="162" cy="108" r="12" fill="#fff"/><circle cx="162" cy="108" r="9" fill="#F4F4EA"/><circle cx="36" cy="108" r="12" fill="#fff"/><circle cx="36" cy="108" r="9" fill="#C0541E"/>',
momo:'<ellipse cx="100" cy="94" rx="64" ry="30" fill="#B07A3A"/><ellipse cx="100" cy="90" rx="58" ry="25" fill="#C98F4B"/><path d="M58 88a16 12 0 0 1 32 0z" fill="#FFF6E5"/><path d="M110 82a16 12 0 0 1 32 0z" fill="#FFF6E5"/><path d="M80 104a16 12 0 0 1 32 0z" fill="#FFF6E5"/><path d="M66 84l2 4M72 82l1 5M78 82l-1 5M118 78l2 4M124 76l1 5M130 76l-1 5M88 100l2 4M94 98l1 5M100 98l-1 5" stroke="#E2D2B5" stroke-width="1.5"/><circle cx="164" cy="112" r="10" fill="#fff"/><circle cx="164" cy="112" r="7" fill="#D8431C"/>',
chaat:'<path d="M52 100Q60 52 100 50Q140 52 148 100Z" fill="#F1D9A0"/><path d="M66 86q10-8 20 0t20 0t20 0M62 96q12-8 24 0t24 0t24 0" stroke="#F2C230" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M72 76q16 8 30-4" stroke="#3E9B3A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M96 64q16 8 30 6" stroke="#C0392B" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="84" cy="70" r="3" fill="#7B3FA0"/><circle cx="116" cy="82" r="3" fill="#7B3FA0"/><circle cx="104" cy="92" r="2.5" fill="#C0392B"/><circle cx="82" cy="92" r="2.5" fill="#C0392B"/>'
};
const IMG={};
const imgs=k=>IMG[k]||(IMG[k]="url('images/"+k+".jpg'),url('data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+DD[k].a+'"/><stop offset="1" stop-color="'+DD[k].b+'"/></linearGradient></defs><rect width="200" height="150" fill="url(#g)"/><ellipse cx="100" cy="102" rx="80" ry="40" fill="#000" opacity=".14"/><ellipse cx="100" cy="92" rx="74" ry="38" fill="#fff"/><ellipse cx="100" cy="92" rx="60" ry="29" fill="#F4EFE4"/>'+BODY[k]+'</svg>')+"')");
const photo=(p,c)=>'<div class="ph '+c+'" role="img" aria-label="'+DD[p.d].n+'" style="background-image:'+(p.img?"url('"+p.img+"')":imgs(p.d))+'"></div>';
const np=n=>n+(n==1?' post':' posts');
const badge=n=>'<span class="badge" aria-label="'+n.toFixed(1)+' stars">'+n.toFixed(1)+' ★</span>';
const RX={yum:'😋',fire:'🔥',wow:'🤩'};
const rx=p=>'<span class="rx" data-p="'+p.id+'">'+Object.keys(RX).map((k,i)=>{const b=p.id>1e12?0:(p.id*7+i*5)%9,on=S.react[p.id]==k;return '<button class="rb" data-a="react" data-v="'+p.id+':'+k+'" aria-pressed="'+on+'" aria-label="React '+k+'">'+RX[k]+' '+(b+(on?1:0))+'</button>'}).join('')+'</span>';
const helpBtn=p=>'<div class="acts"><button class="help" data-a="like" data-v="'+p.id+'" aria-pressed="'+!!S.liked[p.id]+'">Helpful · '+(p.h+(S.liked[p.id]?1:0))+'</button>'+rx(p)+'</div>';
const ICON={map:'<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',feed:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',post:'<path d="M12 5v14M5 12h14"/>',dishes:'<path d="M3 12h18a9 9 0 0 1-18 0zM8 4c0 2 2 2 2 4M14 4c0 2 2 2 2 4"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'};
function tabs(){$('#tabs').innerHTML=[['map','Map'],['feed','Feed'],['post','Post'],['dishes','Dishes'],['me','You']].map(t=>'<button data-a="tab" data-v="'+t[0]+'"'+(t[0]=='post'?' class="plus"':'')+' aria-current="'+(S.tab==t[0])+'"><'+(t[0]=='post'?'span':'i style="display:contents"')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[t[0]]+'</svg></'+(t[0]=='post'?'span':'i')+'>'+t[1]+'</button>').join('')}
function mapView(){
 const F=[['friends','Friends'],['all','Everyone'],['u100','Under ₹100'],['top','Top rated']];
 const list=PL.filter(l=>zn(l)==S.z);
 $('#main').innerHTML='<div class="mapwrap"><div class="top"><h1 class="logo">Plate Trail</h1>'+zoneChips()+'<div class="chips">'+F.map(f=>'<button class="chip" data-a="f" data-v="'+f[0]+'" aria-pressed="'+(S.f==f[0])+'">'+f[1]+'</button>').join('')+'</div></div>'+
 '<div class="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="100" fill="var(--sea)"/><path d="M36 0C42 18 34 32 38 48C42 64 30 80 22 100L100 100L100 0Z" fill="var(--map)"/><g fill="none" stroke="var(--road)" stroke-width="3" vector-effect="non-scaling-stroke"><path d="M44 0C48 20 44 40 50 60S52 85 56 100" vector-effect="non-scaling-stroke"/><path d="M40 30L100 24M44 52L100 60M38 76L100 70" vector-effect="non-scaling-stroke"/></g></svg><span class="sea">Arabian Sea</span>'+
 list.map(l=>{const q=ps(l.id),fr=[...new Set(q.filter(x=>U[x.u].f).map(x=>x.u))].slice(0,2);return '<button class="pin'+(fr.length?' f':'')+(S.sel==l.id?' on':'')+(q.length?'':' new')+'" style="left:'+l.x+'%;top:'+l.y+'%" data-a="sel" data-v="'+l.id+'" aria-label="'+esc(l.n)+'">'+(fr.length?'<span class="avs">'+fr.map(av).join('')+'</span>':'<span class="np"></span>')+(q.length?'<span class="st1">★</span>'+avg(q,'s').toFixed(1):'New')+'</button>'}).join('')+
 '<p class="empty" id="none" style="display:none;position:absolute;top:50%;width:100%;text-align:center">No places match. Try Everyone.</p></div><div id="sheet"></div></div>';
 applyF();sheet()}
function sheet(){const el=$('#sheet');if(!el)return;if(!S.sel){el.innerHTML='';el.className='';return}
 const l=pl(S.sel),q=ps(l.id),fp=q.filter(x=>U[x.u].f),rest=q.filter(x=>!U[x.u].f),ord=[...fp,...rest];
 el.className='sheet';el.innerHTML='<button class="close" data-a="close" aria-label="Close">×</button><h2>'+esc(l.n)+'</h2><div class="meta">'+(q.length?badge(avg(q,'s'))+'<span class="sub">'+np(q.length)+' · '+l.ar+' · about ₹'+Math.round(avg(q,'price'))+'</span>':'<span class="sub">'+esc(l.ar)+' · No posts yet. '+esc(l.k||'')+'</span>')+'</div>'+
 (fp.length?'<p class="sub" style="margin:2px 0 0">'+[...new Set(fp.map(x=>U[x.u].n))].join(', ')+' ate here</p>':'')+(q.length?'<div class="gal">'+ord.map(p=>photo(p,'')).join('')+'</div>':'')+
 ord.map(p=>'<div class="row">'+photo(p,'')+'<div class="b"><b>'+DD[p.d].n+'</b> '+stars(p.s)+'<div class="sub">'+av(p.u)+' '+U[p.u].n+' · '+p.t+'</div><div class="meta"><span class="tag">₹'+p.price+'</span><span class="tag">'+p.w+'</span></div><p class="tip">'+esc(p.tip)+'</p>'+helpBtn(p)+'</div></div>').join('')+
 '<div class="row" style="align-items:center;flex-wrap:wrap"><span class="sub">Still true?</span><button class="ghost" data-a="still" data-v="Open">Open</button><button class="ghost" data-a="still" data-v="Price changed">Price changed</button><button class="ghost" data-a="still" data-v="Closed">Closed</button></div><button class="btn" data-a="postat" data-v="'+l.id+'">Post a dish here</button>'}
function feedView(){
 const dsc=S.d?'':discover(),L=[...P].filter(p=>zn(pl(p.p))==S.z&&(!S.d||p.d==S.d)).sort((a,b)=>(U[b.u].f?1:0)-(U[a.u].f?1:0)||b.id-a.id);
 $('#main').innerHTML='<div class="pad"><h1>Feed</h1><div class="sub">Friends first, then the most helpful posts</div>'+zoneChips()+dishRow()+'</div>'+dsc+
 (L.length?L.map(p=>{const l=pl(p.p);return '<article class="card"><div class="hd">'+av(p.u)+'<div><b>'+U[p.u].n+'</b><div class="sub">at '+esc(l.n)+' · '+p.t+'</div></div></div><div class="pw">'+photo(p,'')+'<span class="ov wt">'+p.w+'</span><span class="ov pr">₹'+p.price+' for one</span></div><div class="bd"><div class="nm"><b>'+DD[p.d].n+'</b>'+badge(p.s)+'</div><div class="sub">'+esc(l.n)+' · '+esc(l.ar)+'</div><p class="tip">'+esc(p.tip)+'</p>'+helpBtn(p)+'</div></article>'}).join(''):(dsc?'':'<p class="empty" style="padding:14px 16px">No posts for this selection yet.</p>'))}
function postView(){const d=S.dr;
 $('#main').innerHTML='<div class="pad"><h1>New post</h1><div class="sub">Details help the next person decide</div>'+
 '<label class="drop" for="file" style="'+(d.img?'background-image:url(\''+d.img+'\');border-style:solid':'')+'">'+(d.img?'':'Add a dish photo')+'</label><input id="file" type="file" accept="image/*" hidden>'+
 (d.ai==1?'<p class="ai">Identifying the dish…</p>':d.ai==2?'<p class="ai">Looks like <b>'+DD[d.d].n+'</b>. Change it if that is wrong.</p>':'')+
 '<label>Dish<select data-k="d"><option value="">Choose a dish</option>'+Object.keys(DD).map(k=>'<option value="'+k+'"'+(d.d==k?' selected':'')+'>'+DD[k].n+'</option>').join('')+'</select></label>'+
 '<label>Stall<select data-k="p"><option value="">Choose a stall</option>'+PL.map(l=>'<option value="'+l.id+'"'+(d.p==l.id?' selected':'')+'>'+esc(l.n)+' · '+l.ar+'</option>').join('')+'</select></label>'+(d.p?'<div class="ok">Location matches this stall</div>':'')+
 '<label>Rating</label><div class="starsel">'+[1,2,3,4,5].map(n=>'<button data-a="star" data-v="'+n+'" class="'+(d.s>=n?'on':'')+'" aria-label="'+n+' stars">★</button>').join('')+'</div>'+
 '<label>Price paid (₹)<input type="number" inputmode="numeric" data-k="price" value="'+esc(d.price)+'"></label>'+
 '<label>Crowd</label><div class="seg">'+['Empty','Moderate','Long queue'].map(w=>'<button data-a="wait" data-v="'+w+'" aria-pressed="'+(d.w==w)+'">'+w+'</button>').join('')+'</div>'+
 '<label>One-line tip<input type="text" data-k="tip" maxlength="80" value="'+esc(d.tip)+'" placeholder="Go early, cash only, ask for extra chutney"></label>'+
 '<div style="margin-top:18px"><button class="btn" id="share" data-a="share">Post</button></div></div>';chk()}
function chk(){const b=$('#share');if(b){const d=S.dr;b.disabled=!(d.img&&d.d&&d.p&&d.s&&d.price)}}
function dishesView(){
 if(S.dish){const k=S.dish,d=DD[k],ls=PL.filter(l=>ps(l.id).some(x=>x.d==k)).map(l=>({l,a:avg(ps(l.id).filter(x=>x.d==k),'s')})).sort((a,b)=>b.a-a.a);
  $('#main').innerHTML='<div class="pad"><button class="ghost" data-a="back">Back</button><div style="height:12px"></div><div class="ph big" role="img" aria-label="'+d.n+'" style="background-image:'+imgs(k)+'"></div><h1 style="margin-top:14px">'+d.n+'</h1><p>'+d.o+'</p><b>What is in it</b><p style="margin-top:2px">'+d.g+'</p><h2 style="margin:18px 0 6px">Best places to eat it</h2>'+(ls.length?ls.map(o=>'<button class="dcard" data-a="gomap" data-v="'+o.l.id+'"><div style="flex:1"><b>'+esc(o.l.n)+'</b><div class="sub">'+esc(o.l.ar)+'</div></div>'+badge(o.a)+'</button>').join(''):'<p class="empty">No posts yet. Be the first to post this dish.</p>')+'</div>';return}
 $('#main').innerHTML='<div class="pad"><h1>Dishes</h1><div class="sub" style="margin-bottom:14px">Origin, ingredients and the best stalls</div><div class="dgrid">'+Object.keys(DD).map(k=>'<button class="dtile" data-a="dish" data-v="'+k+'" style="background-image:'+imgs(k)+'"><span>'+DD[k].n+'</span><small>'+np(P.filter(x=>x.d==k).length)+'</small></button>').join('')+'</div></div>'}
function meView(){const mine=P.filter(x=>x.u=='y'),tried=new Set(mine.map(x=>x.d));
 $('#main').innerHTML='<div class="pad"><h1>You</h1><div class="stat"><div><b>'+mine.reduce((n,x)=>n+x.h+(S.liked[x.id]?1:0),0)+'</b><span class="sub">Helpful votes</span></div><div><b>'+tried.size+'</b><span class="sub">Dishes tried</span></div><div><b>'+fl().length+'</b><span class="sub">Friends</span></div></div><div class="seg">'+[['friends','Friends'],['passport','Passport']].map(t=>'<button data-a="mtab" data-v="'+t[0]+'" aria-pressed="'+(S.me==t[0])+'">'+t[1]+'</button>').join('')+'</div>'+(S.me=='friends'?friendsHTML():'<h2 style="margin-top:14px">Mumbai passport</h2><div class="grid">'+Object.keys(DD).map(k=>'<div class="stamp'+(tried.has(k)?' got':'')+'"><div><span aria-hidden="true">'+DD[k].e+'</span>'+DD[k].n+'</div></div>').join('')+'</div>')+'<p class="sub" style="margin-top:18px">Sample data. Posts live in memory only for this prototype.</p></div>'}
function render(){tabs();({map:mapView,feed:feedView,post:postView,dishes:dishesView,me:meView})[S.tab]()}
let tt;function toast(m){const t=$('#toast');t.innerHTML='<div class="toast" role="status">'+m+'</div>';clearTimeout(tt);tt=setTimeout(()=>t.innerHTML='',1800)}
const A={tab:v=>{S.tab=v;if(v=='dishes')S.dish=null;render()},f:v=>{S.f=v;applyF()},sel:v=>{S.sel=v;pinOn()},close:()=>{S.sel=null;pinOn()},
 like:v=>{S.liked[v]=!S.liked[v];save();const p=P.find(x=>x.id==v);document.querySelectorAll('[data-a=like][data-v="'+v+'"]').forEach(b=>{b.setAttribute('aria-pressed',!!S.liked[v]);b.textContent='Helpful · '+(p.h+(S.liked[v]?1:0))})},react:v=>{const[id,k]=v.split(':');S.react[id]=S.react[id]==k?null:k;save();const p=P.find(x=>x.id==id);document.querySelectorAll('.rx[data-p="'+id+'"]').forEach(el=>el.outerHTML=rx(p))},add:v=>{U[v].f=1;save();toast(U[v].n+' added');meView()},mtab:v=>{S.me=v;meView()},zone:v=>{S.z=v;S.sel=null;render()},dishf:v=>{S.d=v;feedView()},still:v=>toast('Thanks. Marked as '+v.toLowerCase()),
 postat:v=>{S.dr.p=v;S.tab='post';render()},dish:v=>{S.dish=v;render()},back:()=>{S.dish=null;render()},gomap:v=>{S.sel=v;S.tab='map';render()},
 star:v=>{S.dr.s=+v;postView()},wait:v=>{S.dr.w=v;postView()},
 share:()=>{const d=S.dr;P.push({id:Date.now(),u:'y',p:d.p,d:d.d,s:d.s,price:+d.price,w:d.w,tip:d.tip||'No tip yet',h:0,t:'now',img:d.img});S.dr={img:'',d:'',p:'',s:0,price:'',w:'Moderate',tip:'',ai:0};save();S.tab='feed';render();toast('Posted')}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.v)});
document.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;S.dr[k]=e.target.value;if(k=='price')S.dr.auto=0;if(k=='p'||k=='d'){fillPrice();postView()}else chk()});
document.addEventListener('change',e=>{if(e.target.id!='file'||!e.target.files[0])return;const f=e.target.files[0];S.dr.ai=1;shrink(f,u=>{S.dr.img=u;if(S.tab=='post')postView()});postView();
 setTimeout(()=>{const nm=f.name.toLowerCase().replace(/[^a-z]/g,'');const hit=Object.keys(DD).find(k=>nm.includes(DD[k].n.toLowerCase().replace(/ /g,'')));const ks=Object.keys(DD);S.dr.d=hit||ks[Math.floor(Math.random()*ks.length)];S.dr.ai=2;fillPrice();if(S.tab=='post')postView()},900)});
const K='plate-trail-v1';
function save(){const d={m:P.filter(x=>x.id>1e12),l:S.liked,r:S.react,f:Object.keys(U).filter(k=>U[k].f)};try{localStorage.setItem(K,JSON.stringify(d))}catch(e){try{d.m=d.m.map(x=>({...x,img:''}));localStorage.setItem(K,JSON.stringify(d))}catch(e2){}}}
function shrink(f,cb){createImageBitmap(f).then(b=>{const k=Math.min(1,960/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.78))}).catch(()=>cb(URL.createObjectURL(f)))}
function fillPrice(){const d=S.dr;if(!d.d||(d.price&&!d.auto))return;const q=P.filter(x=>x.d==d.d&&(!d.p||x.p==d.p)),r=q.length?q:P.filter(x=>x.d==d.d);if(r.length){d.price=String(Math.round(avg(r,'price')));d.auto=1}}
function shown(){return PL.filter(l=>{if(zn(l)!=S.z)return false;const q=ps(l.id);if(S.f=='all')return true;if(!q.length)return false;return (S.f=='friends'&&q.some(x=>U[x.u].f))||(S.f=='u100'&&avg(q,'price')<=100)||(S.f=='top'&&avg(q,'s')>=4.5)})}
function applyF(){const ok=new Set(shown().map(l=>l.id));document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.v==S.f));document.querySelectorAll('.pin').forEach(p=>p.style.display=ok.has(p.dataset.v)?'':'none');const n=$('#none');if(n)n.style.display=ok.size?'none':''}
const ZN=[['malad','Malad'],['kandivali','Kandivali'],['borivali','Borivali'],['south','South &amp; Central']];
const zn=l=>l.z||'south';
const dishRow=()=>'<div class="dishrow"><button class="dc" data-a="dishf" data-v="" aria-pressed="'+!S.d+'"><span class="dci">All</span><span>All</span></button>'+Object.keys(DD).map(k=>'<button class="dc" data-a="dishf" data-v="'+k+'" aria-pressed="'+(S.d==k)+'"><span class="dci" style="background-image:'+imgs(k)+'"></span><span>'+DD[k].n+'</span></button>').join('')+'</div>';
const zoneChips=()=>'<div class="chips zones">'+ZN.map(z=>'<button class="chip" data-a="zone" data-v="'+z[0]+'" aria-pressed="'+(S.z==z[0])+'">'+z[1]+'</button>').join('')+'</div>';
function discover(){const n=PL.filter(l=>zn(l)==S.z&&!ps(l.id).length);return n.length?'<div class="pad" style="padding-top:0"><h2>New on the trail</h2><div class="sub">From public food guides. Check before you go. Be the first to post.</div>'+n.map(l=>'<div class="row" style="align-items:center"><div class="b"><b>'+esc(l.n)+'</b><div class="sub">'+esc(l.ar)+'</div><div>'+esc(l.k||'')+'</div></div><button class="ghost" data-a="postat" data-v="'+l.id+'">Post here</button></div>').join('')+'</div>':''}
const fl=()=>Object.keys(U).filter(k=>U[k].f);
function friendsHTML(){const sug=Object.keys(U).filter(k=>k!='y'&&!U[k].f),fp=P.filter(x=>U[x.u].f).sort((a,b)=>b.id-a.id);
 return (sug.length?'<h2 style="margin-top:14px">People you may know</h2>'+sug.map(k=>'<div class="row" style="align-items:center">'+av(k)+'<div class="b"><b>'+U[k].n+'</b><div class="sub">'+np(P.filter(x=>x.u==k).length)+'</div></div><button class="ghost" data-a="add" data-v="'+k+'">Add friend</button></div>').join(''):'')+
 '<h2 style="margin-top:14px">Friends’ latest</h2>'+(fp.length?fp.map(p=>'<div class="row">'+photo(p,'')+'<div class="b"><div>'+av(p.u)+' <b>'+U[p.u].n+'</b> <span class="sub">at '+esc(pl(p.p).n)+' · '+p.t+'</span></div><div><b>'+DD[p.d].n+'</b> '+stars(p.s)+'</div><p class="tip">'+esc(p.tip)+'</p>'+helpBtn(p)+'</div></div>').join(''):'<p class="empty">No friend posts yet. Add someone above.</p>')}
function pinOn(){document.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',p.dataset.v==S.sel));sheet()}
try{const s=JSON.parse(localStorage.getItem(K)||'{}');P=P.concat(s.m||[]);S.liked=s.l||{};S.react=s.r||{};(s.f||[]).forEach(k=>{if(U[k])U[k].f=1})}catch(e){}

/* ===== PLACES PATCH =====
   Paste this whole block at the END of src/app.js, just ABOVE the last line:  render();
   Delete nothing. It cleans and places your Malad / Kandivali / Borivali data and adds:
   - tidy names, place type tags (Stall / Eatery / Food lane) and a link to the listing
   - dish matching, so the dish circles in the Feed also filter the new places
   - a short "New on the trail" list (6 places + Show all) with type filters
   - pins laid out in clear columns (West / East), not hidden under the header
   - a grouped place list in the Post form, and a fix for the zone chips on the map
   It does NOT show hours, price bands or veg flags (they came from Gemini and are unverified). */
(function placesPatch() {
  const ZONES = ['malad', 'kandivali', 'borivali'];
  const TY = { stall: 'Stall', food_lane: 'Food lane', eatery: 'Eatery' };
  const TYPES = [['', 'All'], ['stall', 'Stalls'], ['eatery', 'Eateries'], ['food_lane', 'Food lanes']];
  // the 8 hand-written sample places: their type and what they are known for
  const SAMPLE = {
    m1: ['food_lane', ['chaat', 'rolls', 'chinese', 'desserts']], m2: ['eatery', ['non-veg snacks']],
    k1: ['food_lane', []], k2: ['eatery', ['mickey mouse dosa']], k3: ['eatery', ['fresh juices']],
    b1: ['food_lane', ['traditional street food', 'modern fast food']],
    b2: ['food_lane', ['pizza sev puri', 'loaded sandwiches']], b3: ['eatery', ['vada pav', 'samosa pav']],
  };
  const DISH = [['vp', /vada ?pav|vadapav/i], ['pb', /pav ?bhaji|^bhaji pav$/i], ['ms', /misal/i], ['pp', /pani ?puri/i],
    ['bm', /bun maska/i], ['dosa', /dosa/i], ['momo', /momo/i], ['chaat', /bhel|sev puri|dahi puri|dahi papdi|ragda|masala puri|chaat/i]];
  const title = s => s.toLowerCase().replace(/(^|[\s(\/-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  const cleanName = (n, loc) => {
    let s = String(n || '').replace(/\s*\([^)]*\)/g, '').replace(/\s+:\s.*$/, '').replace(/\s*-\s+[A-Z].*$/, '').replace(/\s+/g, ' ').trim();
    const letters = s.replace(/[^A-Za-z]/g, '');
    if (letters.length > 3 && letters === letters.toUpperCase()) s = title(s);
    if (/^khau gall?i$/i.test(s)) { const p = String(loc || '').split(',').map(x => x.trim()); s = (p[p.length - 2] || 'Local') + ' Khau Galli'; }
    return s.replace(/'/g, '\u2019');
  };

  /* 1. clean every place in the three areas, merge duplicates */
  const seen = new Map(), out = [];
  for (const l of PL) {
    const z = l.z || l.area;
    if (!ZONES.includes(z)) { out.push(l); continue; }
    l.z = z; l.ar = l.ar || l.locality || ''; l.sourceUrl = l.sourceUrl || l.src;
    const sm = SAMPLE[l.id];
    l.n = cleanName(l.n || l.name, l.ar);
    l.t = (sm && sm[0]) || l.type || l.t || 'stall';
    const kn = (sm ? sm[1] : (Array.isArray(l.knownFor) ? l.knownFor : [])).filter(Boolean);
    l.d = [...new Set(kn.flatMap(x => DISH.filter(r => r[1].test(x)).map(r => r[0])))];
    l.k = kn.slice(0, 5).join(', ').replace(/^./, c => c.toUpperCase());
    const key = z + '|' + l.n.toLowerCase().replace(/[^a-z0-9]/g, ''), prev = seen.get(key);
    if (prev) { if (!prev.sourceUrl && l.sourceUrl) { out[out.indexOf(prev)] = l; seen.set(key, l); } continue; }
    seen.set(key, l); out.push(l);
  }
  PL.length = 0; PL.push(...out);

  /* 2. pin positions: West of the railway on the sea side, East on the right, in columns below the header */
  for (const z of ZONES) for (const side of ['west', 'east']) {
    const g = PL.filter(l => l.z == z && (/\beast\b/i.test(l.ar) ? 'east' : 'west') == side);
    if (!g.length) continue;
    const nc = Math.min(side == 'west' ? 3 : 2, Math.ceil(g.length / 9));
    const xs = (side == 'west' ? { 1: [50], 2: [42, 58], 3: [38, 51, 64] } : { 1: [84], 2: [78, 90] })[nc];
    const rows = Math.ceil(g.length / nc), step = Math.min(11, 58 / rows);
    g.forEach((l, i) => { const c = i % nc, r = Math.floor(i / nc); l.x = xs[c]; l.y = Math.round((36 + r * step + (c % 2 ? step / 2 : 0)) * 10) / 10; });
  }

  /* 3. feed: short "New on the trail" list with type filters */
  S.ty = ''; S.all = false;
  A.ty = v => { S.ty = v; S.all = false; feedView(); };
  A.all = () => { S.all = true; feedView(); };
  const zone0 = A.zone; A.zone = v => { S.ty = ''; S.all = false; zone0(v); };
  discover = function () {
    const base = PL.filter(l => zn(l) == S.z && !ps(l.id).length && (!S.d || (l.d || []).includes(S.d)));
    if (!base.length) return '';
    const n = base.filter(l => !S.ty || l.t == S.ty), sh = S.all ? n : n.slice(0, 6);
    return '<div class="pad" style="padding-top:0"><h2>New on the trail</h2><div class="sub">From public listings and food guides. Check before you go. Be the first to post.</div><div class="chips" style="margin-top:10px">' +
      TYPES.map(t => '<button class="chip" data-a="ty" data-v="' + t[0] + '" aria-pressed="' + (S.ty == t[0]) + '">' + t[1] + ' ' + (t[0] ? base.filter(l => l.t == t[0]).length : base.length) + '</button>').join('') + '</div>' +
      sh.map(l => '<div class="row" style="align-items:center"><div class="b"><b>' + esc(l.n) + '</b> <span class="tag">' + (TY[l.t] || 'Place') + '</span><div class="sub">' + esc(l.ar) + '</div><div>' + esc(l.k || '') + '</div></div><button class="ghost" data-a="postat" data-v="' + l.id + '">Post here</button></div>').join('') +
      (n.length > sh.length ? '<button class="ghost" data-a="all" style="margin-top:10px">Show all ' + n.length + '</button>' : '') +
      (n.length ? '' : '<p class="empty">None of this type yet.</p>') + '</div>';
  };
  feedView = function () {
    const dsc = discover(), L = [...P].filter(p => zn(pl(p.p)) == S.z && (!S.d || p.d == S.d)).sort((a, b) => (U[b.u].f ? 1 : 0) - (U[a.u].f ? 1 : 0) || b.id - a.id);
    $('#main').innerHTML = '<div class="pad"><h1>Feed</h1><div class="sub">Friends first, then the most helpful posts</div>' + zoneChips() + dishRow() + '</div>' + dsc +
      (L.length ? L.map(p => { const l = pl(p.p); return '<article class="card"><div class="hd">' + av(p.u) + '<div><b>' + U[p.u].n + '</b><div class="sub">at ' + esc(l.n) + ' \u00b7 ' + p.t + '</div></div></div><div class="pw">' + photo(p, '') + '<span class="ov wt">' + p.w + '</span><span class="ov pr">\u20b9' + p.price + ' for one</span></div><div class="bd"><div class="nm"><b>' + DD[p.d].n + '</b>' + badge(p.s) + '</div><div class="sub">' + esc(l.n) + ' \u00b7 ' + esc(l.ar) + '</div><p class="tip">' + esc(p.tip) + '</p>' + helpBtn(p) + '</div></article>'; }).join('')
        : (dsc ? '' : '<p class="empty" style="padding:14px 16px">No posts for this selection yet.</p>'));
  };

  /* 4. map: zone chips stay highlighted, sheet shows the type tag and the listing link */
  applyF = function () {
    const ok = new Set(shown().map(l => l.id));
    document.querySelectorAll('.chip[data-a=f]').forEach(c => c.setAttribute('aria-pressed', c.dataset.v == S.f));
    document.querySelectorAll('.pin').forEach(p => p.style.display = ok.has(p.dataset.v) ? '' : 'none');
    const n = $('#none'); if (n) n.style.display = ok.size ? 'none' : '';
  };
  const sheet0 = sheet;
  sheet = function () {
    sheet0();
    const el = $('#sheet'); if (!S.sel || !el) return;
    const l = pl(S.sel), m = el.querySelector('.meta'); if (!l || !m) return;
    if (l.t) m.insertAdjacentHTML('afterbegin', '<span class="tag">' + (TY[l.t] || 'Place') + '</span>');
    const u = l.sourceUrl || l.src;
    if (/^https?:\/\//.test(u || '')) m.insertAdjacentHTML('afterend', '<a class="lnk" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + (/google\.[a-z.]+\/maps/.test(u) ? 'View on Google Maps' : 'See source') + '</a>');
  };

  /* 5. post form: places grouped by area */
  const post0 = postView;
  postView = function () {
    post0();
    const s = document.querySelector('select[data-k=p]'); if (!s) return;
    const cur = S.dr.p;
    s.innerHTML = '<option value="">Choose a stall</option>' + ZN.map(z => '<optgroup label="' + z[1].replace('&amp;', '&') + '">' +
      PL.filter(l => zn(l) == z[0]).sort((a, b) => a.n.localeCompare(b.n)).map(l => '<option value="' + l.id + '"' + (cur == l.id ? ' selected' : '') + '>' + esc(l.n) + ' \u00b7 ' + esc(l.ar) + '</option>').join('') + '</optgroup>').join('');
  };

  document.head.insertAdjacentHTML('beforeend', '<style>.lnk{display:inline-block;margin:4px 0 2px;font-weight:700;color:var(--ink);text-decoration:underline}</style>');
})();

/* ===== REAL MAP PATCH =====
   1. In the terminal (inner plate-trail folder):   npm install mapbox-gl
   2. Create a file named  .env  next to package.json with one line:   VITE_MAPBOX_TOKEN=pk.your_token_here
      (then stop and restart  npm run dev)
   3. Put coords.json inside the src folder (an empty {} is fine until you run the geocode script).
   4. Paste this whole block at the END of src/app.js, after places-patch and just ABOVE the last line:  render();
   No token = the app keeps the drawn map, so nothing breaks. */
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import COORDS from './coords.json';

(function mapPatch() {
  const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;
  const CENTER = { malad: [72.848, 19.186], kandivali: [72.852, 19.205], borivali: [72.857, 19.231], south: [72.843, 19.018] }; // rough fallback centres [lng, lat]
  let map = null, markers = [];

  for (const l of PL) { const c = COORDS[l.id]; if (c) { l.lat = c.lat; l.lng = c.lng; } }

  const mapView0 = mapView;
  mapView = function () {
    if (!TOKEN) return mapView0();
    const F = [['friends', 'Friends'], ['all', 'Everyone'], ['u100', 'Under \u20b9100'], ['top', 'Top rated']];
    if (map) { map.remove(); map = null; }
    markers = [];
    $('#main').innerHTML = '<div class="mapwrap"><div class="top"><h1 class="logo">Plate Trail</h1>' + zoneChips() + '<div class="chips">' +
      F.map(f => '<button class="chip" data-a="f" data-v="' + f[0] + '" aria-pressed="' + (S.f == f[0]) + '">' + f[1] + '</button>').join('') +
      '</div></div><div class="map" id="gmap"></div><div id="sheet"></div></div>';
    try {
      mapboxgl.accessToken = TOKEN;
      const dark = matchMedia('(prefers-color-scheme: dark)').matches;
      map = new mapboxgl.Map({ container: 'gmap', style: 'mapbox://styles/mapbox/' + (dark ? 'dark-v11' : 'streets-v12'), center: CENTER[S.z] || CENTER.malad, zoom: 13 });
    } catch (e) { console.warn('Real map could not start, using the drawn map:', e); map = null; return mapView0(); }
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'bottom-right');
    map.on('style.load', () => { if (map.getLayer('poi-label')) map.setLayoutProperty('poi-label', 'visibility', 'none'); }); // our pins only
    drawPins();
    applyF(); sheet();
  };

  function drawPins() {
    const pts = [];
    for (const l of PL) {
      if (zn(l) != S.z || l.lat == null) continue;
      const q = ps(l.id), fr = [...new Set(q.filter(x => U[x.u].f).map(x => x.u))].slice(0, 2);
      const el = document.createElement('button');
      el.className = 'pin' + (fr.length ? ' f' : '') + (S.sel == l.id ? ' on' : '') + (q.length ? '' : ' new');
      el.dataset.a = 'sel'; el.dataset.v = l.id; el.setAttribute('aria-label', l.n);
      el.innerHTML = (fr.length ? '<span class="avs">' + fr.map(av).join('') + '</span>' : '<span class="np"></span>') + (q.length ? '<span class="st1">\u2605</span>' + avg(q, 's').toFixed(1) : 'New');
      markers.push(new mapboxgl.Marker({ element: el, anchor: 'bottom' }).setLngLat([l.lng, l.lat]).addTo(map));
      pts.push([l.lng, l.lat]);
    }
    if (pts.length) {
      const b = pts.reduce((bb, p) => bb.extend(p), new mapboxgl.LngLatBounds(pts[0], pts[0]));
      map.fitBounds(b, { padding: { top: 200, bottom: 90, left: 30, right: 30 }, maxZoom: 16, duration: 0 });
    } else {
      document.getElementById('gmap').insertAdjacentHTML('beforeend', '<p class="empty" style="position:absolute;z-index:2;top:46%;left:0;right:0;text-align:center;padding:0 24px">No map positions for this area yet. Run the geocode script, then restart.</p>');
    }
  }

  const pinOn0 = pinOn;
  pinOn = function () {
    pinOn0();
    if (!map) return;
    const l = S.sel && pl(S.sel);
    if (l && l.lat != null) map.easeTo({ center: [l.lng, l.lat], padding: { top: 190, bottom: Math.round(innerHeight * 0.42) }, duration: 450 });
    else if (!S.sel) map.easeTo({ padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 300 });
  };

  // Mapbox moves the pins itself, so switch off the drawn map's pin animation
  document.head.insertAdjacentHTML('beforeend', '<style>.map{min-height:0}.mapboxgl-marker.pin{transition:none;animation:none;z-index:1}.mapboxgl-marker.pin.on{z-index:3}</style>');
})();

/* CLEAN MAP PATCH */
(function patch() {
  const css = [
    '',
    '#nlist{position:absolute;left:0;right:0;bottom:0;z-index:5;max-height:42%;overflow-y:auto;padding:0 16px 28px;background:var(--map);border-top:2px solid var(--road);border-radius:18px 18px 0 0}',
    '#nlist h2{position:sticky;top:0;margin:0;padding:14px 0 8px;font-size:16px;background:var(--map)}',
    '#nlist button{display:block;width:100%;padding:10px 0;text-align:left;font:inherit;color:inherit;background:none;border:0;border-top:1px solid var(--road);cursor:pointer}',
    '#nlist small{display:block;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.mapboxgl-marker.pin.new{width:14px;height:14px;min-width:0;min-height:0;padding:0;font-size:0;border-radius:50%}',
    '.mapboxgl-marker.pin.new .np{display:none}'
  ].join('');
  document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');

  const toggle = () => {
    const el = $('#nlist');
    if (el) el.style.display = !S.sel && el.querySelector('button') ? '' : 'none';
  };
  const draw = () => {
    const wrap = $('.mapwrap');
    if (!wrap) return;
    // drawn map only: these positions are made up, so hide unrated pins
    if (!$('#gmap')) wrap.querySelectorAll('.pin.new').forEach(p => p.style.display = 'none');
    if (!$('#nlist')) wrap.insertAdjacentHTML('beforeend', '<div id="nlist"></div>');
    const items = S.f == 'all' ? PL.filter(l => zn(l) == S.z && !ps(l.id).length) : [];
    $('#nlist').innerHTML = '<h2>' + items.length + ' new places</h2>' + items.map(l =>
      '<button data-a="sel" data-v="' + esc(l.id) + '"><b>' + esc(l.n) + '</b><small>' + esc(l.ar) +
      '</small><small>' + esc(l.k || '') + '</small></button>').join('');
    toggle();
  };

  const applyF0 = applyF;
  applyF = function () { applyF0(); draw(); };
  const pinOn0 = pinOn;
  pinOn = function () { pinOn0(); toggle(); };
})();

render();
