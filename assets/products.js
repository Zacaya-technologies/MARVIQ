/* ============================================================
   CATEGORY STRUCTURE
   ============================================================ */
const CATEGORIES = {
  Women: {
    label:'Women',
    subcats:["Kurti","Sarees","Jumpsuit","Top","Tracksuit","Women's Dresses","Women's Shirts","Women's T-Shirts","Women's Jeans","Women's Pants","Women's Skirts","Women's Co-ord Sets","Women's Ethnic Wear","Women's Accessories"]
  },
  Men: {
    label:'Men',
    subcats:["T-Shirt","Shirt","Shoes","Watches","Men's Jeans","Men's Trousers","Men's Shorts","Men's Jackets","Men's Hoodies","Men's Sweatshirts","Men's Ethnic Wear","Men's Accessories"]
  },
  Watches: {
    label:'Watches',
    subcats:["Men's Watches","Women's Watches","Couple Watches","Analog Watches","Digital Watches","Smart Watches","Casual Watches","Luxury Watches"]
  },
  Handbags: {
    label:'Handbags',
    subcats:["Women's Handbags","Shoulder Bags","Sling Bags","Tote Bags","Crossbody Bags","Clutches","Wallets","Mini Bags","Travel Bags","Backpacks"]
  },
  Accessories: {
    label:'Accessories',
    subcats:["Belts","Wallets","Caps","Hats","Sunglasses","Jewellery","Earrings","Necklaces","Bracelets","Rings","Hair Accessories","Scarves","Socks"]
  },
  Baby: {
    label:'Baby Clothing',
    subcats:["Baby Boys","Baby Girls","Newborn","Baby T-Shirts","Baby Shirts","Baby Dresses","Baby Sets","Baby Rompers","Baby Bodysuits","Baby Pants","Baby Shorts","Baby Sleepwear","Baby Ethnic Wear"]
  }
};
const CAT_ORDER = ['Men','Women','Watches','Handbags','Accessories','Baby'];
function genderForCategory(catKey, sub){
  if(catKey === 'Men') return 'Men';
  if(catKey === 'Women') return 'Women';
  if(catKey === 'Baby') return 'Baby';
  if(sub && /women/i.test(sub)) return 'Women';
  if(sub && /men's/i.test(sub) && !/women/i.test(sub)) return 'Men';
  return 'Unisex';
}

/* ============================================================
   PRODUCT DATA GENERATION
   ============================================================ */
const IMG = {
  navyLaceup:      'assets/men/product-navy-laceup.jpg',      // lace-up shirt, product shot
  portofinoBrown:  'assets/men/product-portofino-brown.jpg',  // textured shirt, hanging product shot
  victoriesGreen:  'assets/men/product-victories-green.jpg',  // graphic tee, flat lay
  bostonOlive:     'assets/men/lifestyle-boston-olive.jpg',    // model, oversized graphic tee, streetwear
  bostonBeige:     'assets/men/lifestyle-boston-beige.jpg',    // model, graphic tee, visible wristwatch
  coffeeCreamPolo: 'assets/men/product-coffee-cream-polo.jpg', // polo, flat lay, leather-toned palette
  sandStripePolo:  'assets/men/product-sand-stripe-polo.jpg',  // polo, product shot, rings visible on hand
  ribbedPolo:      'assets/men/lifestyle-ribbed-polo.jpg',     // model, polo, visible wristwatch + bracelet
  mintShirt:       'assets/men/lifestyle-mint-shirt.jpg',      // model, shirt, soft pastel tone
  beigeStripeClose:'assets/men/lifestyle-beige-stripe-close.jpg', // model close-up, striped shirt
  heroBeach:       'assets/men/hero-beach-stripe.jpg',         // model, resort shirt

  // Women's photography
  wAnarkaliPink:      'assets/women/women-anarkali-pink.jpg',
  wFlatlayFloral:     'assets/women/women-flatlay-floral-cream.jpg',
  wFloralSunset:      'assets/women/women-floral-dress-sunset.jpg',
  wFloralMidiWalk:    'assets/women/women-floral-midi-walk.jpg',
  wLehengaZardosi:    'assets/women/women-lehenga-pink-zardosi.jpg',
  wSareeWhiteGold:    'assets/women/women-saree-white-gold.jpg',
  wLinenMidi:         'assets/women/women-linen-midi-dress.jpg',
  wLehengaIvoryPink:  'assets/women/women-lehenga-ivory-pink-dupatta.jpg',
  wShararaMaroon:     'assets/women/women-sharara-maroon-floral.jpg',
  wFloralGownWindow:  'assets/women/women-floral-gown-window.jpg',
  wOrganzaPinkFloral: 'assets/women/women-organza-gown-pink-floral.jpg',
  wFloralDressStreet: 'assets/women/women-floral-dress-street.jpg',
  wMidiMerlot:        'assets/women/women-midi-dress-merlot.jpg',
  wMaxiPinkFloral:    'assets/women/women-maxi-dress-pink-floral.jpg',
  wGinghamBlue:       'assets/women/women-gingham-dress-blue.jpg',
  wOrganzaCourtyard:  'assets/women/women-organza-gown-courtyard.jpg',
  wAnarkaliIvoryMaroon:'assets/women/women-anarkali-ivory-maroon-dupatta.jpg',

  // Baby photography
  bBaby1: 'assets/baby/3799980931657109.jpg',
  bBaby2: 'assets/baby/52706258135033830.jpg',
  bBaby3: 'assets/baby/68750063413.jpg',
  bBaby4: 'assets/baby/7810999350389766.jpg',
  bBaby5: 'assets/baby/Carter%27s%20Women%27s%20Dress.jpg',
  bBaby6: 'assets/baby/dress.jpg',
  bBaby7: 'assets/baby/Full%20length%20Majestic%20Mikado%20Gown-%20Luxury%20Flower%E2%80%A6.jpg',
  bBaby8: 'assets/baby/If%20you%20want%20to%20learn%20Baby%20Frock%20Design%20you%20can%E2%80%A6.jpg',
  bBaby9: 'assets/baby/little%20baby%20frock.jpg',
  bBaby10: 'assets/baby/Vestido%20Infantil%20Branco%20Florido%20de%20Rosas%20C%E2%80%A6.jpg',
  bBaby11: 'assets/baby/%E2%9C%A8%20O%20vestido%20dos%20sonhos%20para%20as%20pequenas%20que%20amam%E2%80%A6.jpg',

  // Watches photography
  w1: 'assets/watches/%E2%9C%A8%20CITIZEN%20EXCEED%20TANK%20QUARTZ%20WATCH%20_%20BASE%20METAL%E2%80%A6.jpg',
  w2: 'assets/watches/1900024838971147.jpg',
  w3: 'assets/watches/22025485673805700.jpg',
  w4: 'assets/watches/274790014761591807.jpg',
  w5: 'assets/watches/39758409205537159.jpg',
  w6: 'assets/watches/613615518029439543.jpg',
  w7: 'assets/watches/71142869301660365.jpg',
  w8: 'assets/watches/76913106137342055.jpg',
  w9: 'assets/watches/9429480465886688.jpg',
  w10: 'assets/watches/BEN%20NEVIS%20Watch%2C%20Mens%20Watch%2C%20Minimalist%20Fashion%20Simple%20Wrist%20Watch%20Analog%20Date%20with%20Leather%20Strap_.jpg',
  w11: 'assets/watches/Classic%20Sports%20Watch%20-%20Gold%20black.jpg',
  w12: 'assets/watches/CLAUDE%20-%2038.jpg',
  w13: 'assets/watches/CRRJU%20Brand%20Men%27s%20Business%20Casual%20Chronograph%20Quartz%20Waterproof%20Wristwatch%20Black%20Stainless%20Steel%20Strap.jpg',
  w14: 'assets/watches/Ig%2054_oscarr.jpg',
  w15: 'assets/watches/Luxury%20Automatic%20Men%27s%20Watch%20_%20Anthracite%20Dial%20Rose%20Gold%20%26%20Grey%20Steel.jpg',
  w16: 'assets/watches/Luxury%20Black%20%26%20Gold%20Men%27s%20Watch%20%E2%8C%9A%20_%20Premium%20Dress%20Watch%20for%20Old%20Money%20Style%202026.jpg',
  w17: 'assets/watches/Luxury%20Men%E2%80%99s%20Watch%20Style%20_%20Elegant%20Brown%20Leather%20Watch%20Outfit%20Inspiration.jpg',
  w18: 'assets/watches/Luxury%20Men%27s%20Watch%20Collection%20_%20Stylish%20Wrist%20Watch%20Ideas%20for%20Men.jpg',
  w19: 'assets/watches/Men%E2%80%99s%20Luxury%20Quartz%20Watch%20%E2%80%93%20Waterproof%2C%20Glow-in-the-Dark%2C%20Stainle.jpg',
  w20: 'assets/watches/Omega%20Speedmaster%20Gold%20Black%20iPhone%20Wallpaper%204K.jpg',
  w21: 'assets/watches/The%20Jewellery%20Editor.jpg',
  w22: 'assets/watches/Timeless%20wristwatches%20for%20men.jpg',
  w23: 'assets/watches/Watch%20Passion%20_%20Curators%20of%20Horological%20Excellence%20Watch%20Passion_%20Timeless%20Craftsmanship%20for%20the%20Mod.jpg',
  w24: 'assets/watches/Watches%20and%20Things_%20Photo.jpg',
  w25: 'assets/watches/What%27s%20On%20Your%20Wrist_%20%E2%80%94%20OMEGA%20Speedmaster%20Professional%20_%20%20Caliber%20861_____.jpg',
  w26: 'assets/watches/%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A9%20%D8%A7%D9%84%D9%84%D9%8A%20%D8%AA%D8%B9%D8%B7%D9%8A%20%D9%81%D8%AE%D8%A7%D9%85%D8%A9%20%D9%87%D8%A7%D8%AF%D8%A6%D8%A9%20%D8%A8%D8%AF%D9%88%D9%86%20%D9%85%D8%A8%D8%A7%D9%84%D8%BA%D8%A9%20%E2%8C%9A%F0%9F%A4%8E.jpg',

  // Handbags photography
  hb1: 'assets/handbag/%E2%99%A1.jpg',
  hb2: 'assets/handbag/1829656093651071.jpg',
  hb3: 'assets/handbag/2024%20New%20Vintage%20Simple%20Stylish%20Commuter%20Handbag%E2%80%A6.jpg',
  hb4: 'assets/handbag/2533343538289302.jpg',
  hb5: 'assets/handbag/30962316181471494.jpg',
  hb6: 'assets/handbag/331577591341177056.jpg',
  hb7: 'assets/handbag/41658365298794760.jpg',
  hb8: 'assets/handbag/42291683995916410.jpg',
  hb9: 'assets/handbag/5840674511976146.jpg',
  hb10: 'assets/handbag/5840674512409039.jpg',
  hb11: 'assets/handbag/603200943886387716.jpg',
  hb12: 'assets/handbag/8373949304363551.jpg',
  hb13: 'assets/handbag/Aesthetic%20Quilted%20Sling%20Bag%20_%20Trendy%20Everyday%20Handbag%20%E2%9C%A8.jpg',
  hb14: 'assets/handbag/Avielle%20-%20Schlanke%20Mini%20Box%20Handtasche%20-%20Kaffee.jpg',
  hb15: 'assets/handbag/Bag%20For%20Love%20-%20Butterfly%20Decor%20Textured%20Flap%20Square%20Bag%20%20-%20Women%20Satchels%20-%20Khaki.jpg',
  hb16: 'assets/handbag/BagForLove%20-%20Statement%20Piece%20Joker%20Embroidery%20Thread%20Design%20Handbag%20-%20Brown%20_%20one-size.jpg',
  hb17: 'assets/handbag/Bolsos%20con%20cadenas%20chunky%20que%20te%20obsesionar%C3%A1n.jpg',
  hb18: 'assets/handbag/Medicea%20_%20Cuoiofficine.jpg',
  hb19: 'assets/handbag/The%20Best%20Designer%20Bags%20to%20Invest%20in%202025%20-%20FROM%20LUXE%20WITH%20LOVE.jpg',
  hb20: 'assets/handbag/The%20ONLY%20Bag%20You%20Need%20This%20Season!%20%E2%9C%A8.jpg',
  hb21: 'assets/handbag/vintage%20handbag.jpg',
  hb22: 'assets/handbag/%F0%9F%8E%80%E2%9C%A8%F0%9F%A9%B6.jpg',

  // Men's photography
  mBeigeShirtWatch:    'assets/men/men-beige-shirt-watch-closeup.jpg',
  mGreyShirtChain:     'assets/men/men-grey-shirt-street-chain.jpg',
  mWhiteShirtSunset:   'assets/men/men-white-shirt-sunset-dock.jpg',
  mKnitPoloBeige:      'assets/men/men-knit-polo-beige-pants.jpg',
  mMaroonBlackShirt:   'assets/men/men-maroon-black-shirt-selfie.jpg',
  mWhiteShirtBeach:    'assets/men/men-white-shirt-beach.jpg',
  mWhiteShirtSweater:  'assets/men/men-white-shirt-sweater-tied.jpg',
  mWhiteShirtBlackPants:'assets/men/men-white-shirt-black-pants-watch.jpg',
  mWhiteShirtMuseum:   'assets/men/men-white-shirt-museum-khaki.jpg',
  mSuitOffice:         'assets/men/men-suit-white-shirt-office.jpg',
  mKnitPoloBlack:      'assets/men/men-knit-polo-black-pants.jpg',
  mBlackTeeCurly:      'assets/men/men-black-tee-curly-hair.jpg',
  mNavyShirtCream:     'assets/men/men-navy-shirt-cream-trousers.jpg',
  mNavyShirtBrownBeach:'assets/men/men-navy-shirt-brown-pants-beach.jpg',
  mSkyBlueShirt:       'assets/men/men-sky-blue-shirt-white-pants.jpg',
  mTanJacketTee:       'assets/men/men-tan-jacket-white-tee.jpg'
};

const IMG_GROUPS = {
  shirts:  [IMG.mWhiteShirtSunset, IMG.mWhiteShirtBeach, IMG.mWhiteShirtSweater, IMG.mWhiteShirtMuseum, IMG.mGreyShirtChain,
            IMG.mNavyShirtCream, IMG.mNavyShirtBrownBeach, IMG.mSkyBlueShirt, IMG.mMaroonBlackShirt, IMG.mBeigeShirtWatch,
            IMG.mWhiteShirtBlackPants],
  tshirts: [IMG.mBlackTeeCurly, IMG.mKnitPoloBeige, IMG.mKnitPoloBlack],
  polos:   [IMG.mKnitPoloBeige, IMG.mKnitPoloBlack],
  watchAccent: [IMG.mBeigeShirtWatch, IMG.mWhiteShirtBlackPants, IMG.mSuitOffice, IMG.mNavyShirtCream],
  watchShots: [IMG.w1, IMG.w2, IMG.w3, IMG.w4, IMG.w5, IMG.w6, IMG.w7, IMG.w8, IMG.w9, IMG.w10,
               IMG.w11, IMG.w12, IMG.w13, IMG.w14, IMG.w15, IMG.w16, IMG.w17, IMG.w18, IMG.w19, IMG.w20,
               IMG.w21, IMG.w22, IMG.w23, IMG.w24, IMG.w25, IMG.w26],
  jewelAccent: [IMG.mGreyShirtChain, IMG.mBlackTeeCurly],
  flatlay: [IMG.coffeeCreamPolo, IMG.portofinoBrown, IMG.sandStripePolo],
  handbagShots: [IMG.hb1, IMG.hb2, IMG.hb3, IMG.hb4, IMG.hb5, IMG.hb6, IMG.hb7, IMG.hb8, IMG.hb9, IMG.hb10,
                 IMG.hb11, IMG.hb12, IMG.hb13, IMG.hb14, IMG.hb15, IMG.hb16, IMG.hb17, IMG.hb18, IMG.hb19, IMG.hb20,
                 IMG.hb21, IMG.hb22],

  womenEthnic: [IMG.wAnarkaliPink, IMG.wShararaMaroon, IMG.wAnarkaliIvoryMaroon, IMG.wLehengaZardosi, IMG.wLehengaIvoryPink],
  womenSaree:  [IMG.wSareeWhiteGold, IMG.wLehengaZardosi, IMG.wLehengaIvoryPink],
  womenDress:  [IMG.wFloralSunset, IMG.wFloralMidiWalk, IMG.wLinenMidi, IMG.wFloralGownWindow, IMG.wOrganzaPinkFloral,
                IMG.wFloralDressStreet, IMG.wMidiMerlot, IMG.wMaxiPinkFloral, IMG.wGinghamBlue, IMG.wOrganzaCourtyard],
  womenFlatlay:[IMG.wFlatlayFloral],

  babyDress: [IMG.bBaby1, IMG.bBaby2, IMG.bBaby3, IMG.bBaby4, IMG.bBaby5, IMG.bBaby6,
              IMG.bBaby7, IMG.bBaby8, IMG.bBaby9, IMG.bBaby10, IMG.bBaby11],

  menOuter: [IMG.mTanJacketTee, IMG.mSuitOffice, IMG.mWhiteShirtSweater],
  menEthnic:[IMG.mWhiteShirtMuseum, IMG.mBeigeShirtWatch]
};
function pickImage(pool, seed){ return pool[seed % pool.length]; }
function imageFor(catKey, sub, seed){
  const s = sub.toLowerCase();
  if(catKey === 'Men'){
    if(s === 'shirt') return pickImage(IMG_GROUPS.shirts, seed);
    if(s === 't-shirt') return pickImage(IMG_GROUPS.tshirts, seed);
    if(s === 'watches') return pickImage(IMG_GROUPS.watchShots, seed);
    if(/accessor/.test(s)) return pickImage(IMG_GROUPS.watchAccent, seed);
    if(/ethnic/.test(s)) return pickImage(IMG_GROUPS.menEthnic, seed);
    if(s === "men's jackets" || s === "men's hoodies" || s === "men's sweatshirts") return pickImage(IMG_GROUPS.menOuter, seed);
    return pickImage(IMG_GROUPS.shirts.concat(IMG_GROUPS.polos), seed);
  }
  if(catKey === 'Watches') return pickImage(IMG_GROUPS.watchShots, seed);
  if(catKey === 'Handbags') return pickImage(IMG_GROUPS.handbagShots, seed);
  if(catKey === 'Accessories'){
    if(/jewel|ring|earring|necklace|bracelet/.test(s)) return pickImage(IMG_GROUPS.jewelAccent, seed);
    return pickImage(IMG_GROUPS.flatlay, seed);
  }
  if(catKey === 'Women'){
    if(s === 'sarees') return pickImage(IMG_GROUPS.womenSaree, seed);
    if(s === 'kurti' || /ethnic/.test(s)) return pickImage(IMG_GROUPS.womenEthnic, seed);
    if(s === "women's accessories") return pickImage(IMG_GROUPS.womenFlatlay.concat(IMG_GROUPS.womenDress), seed);
    if(s === "women's co-ord sets" || s === 'jumpsuit' || s === 'tracksuit') return pickImage(IMG_GROUPS.womenDress.concat(IMG_GROUPS.womenFlatlay), seed);
    return pickImage(IMG_GROUPS.womenDress, seed);
  }
  if(catKey === 'Baby'){
    if(/ethnic/.test(s)) return pickImage(IMG_GROUPS.babyDress.slice(4), seed);
    return pickImage(IMG_GROUPS.babyDress, seed);
  }
}
const COLORS = ['Black','White','Navy','Beige','Olive','Maroon','Mustard','Grey','Pink','Blue','Brown','Green','Wine','Ivory'];
const FABRICS = ['Cotton','Cotton Silk','Linen','Denim','Polyester','Rayon','Wool Blend','Georgette','Leather','Canvas','Silk','Chiffon'];
const PATTERNS = ['Solid','Printed','Striped','Embroidered','Textured','Checked','Floral'];
const NO_SIZE_CATS = new Set(['Watches','Handbags','Accessories']);

const PRODUCTS = (function generate(){
  const list = [];
  let n = 1;
  CAT_ORDER.forEach(catKey => {
    const cat = CATEGORIES[catKey];
    cat.subcats.forEach(sub => {
      const perSub = 3;
      for(let i=0;i<perSub;i++){
        const image = imageFor(catKey, sub, n + i);
        const color = COLORS[(n + i) % COLORS.length];
        const fabric = FABRICS[(n + i*3) % FABRICS.length];
        const pattern = PATTERNS[(n + i*2) % PATTERNS.length];
        const price = 399 + ((n * 173) % 4200);
        const roundedPrice = Math.round(price/10)*10;
        const hasDiscount = (n % 3 !== 0);
        const originalPrice = hasDiscount ? Math.round((roundedPrice*1.32)/10)*10 : null;
        const discount = hasDiscount ? Math.round((1 - roundedPrice/originalPrice)*100) : 0;
        const gender = genderForCategory(catKey, sub);
        const sizes = NO_SIZE_CATS.has(catKey) ? ['One Size'] : (catKey==='Baby' ? ['0-3M','3-6M','6-12M','1-2Y','2-3Y'] : ['S','M','L','XL','XXL']);
        list.push({
          id: 'mv-' + n,
          name: `${color} ${sub}`,
          category: catKey,
          subcategory: sub,
          gender: gender,
          price: roundedPrice,
          originalPrice: originalPrice,
          discount: discount,
          brand: 'MARVIQ',
          description: `${sub} crafted in premium ${fabric.toLowerCase()} with a ${pattern.toLowerCase()} finish, designed for everyday comfort in MARVIQ's signature fit.`,
          fabric: fabric,
          color: color,
          pattern: pattern,
          sizes: sizes,
          rating: +(3.8 + ((n*7)%12)/10).toFixed(1),
          reviews: 15 + ((n*11) % 480),
          image: image,
          stock: 4 + (n % 46),
          featured: (n % 5 === 0),
          bestSeller: (n % 4 === 0),
          newArrival: (n % 6 === 0)
        });
        n++;
      }
    });
  });
  return list;
})();

function findProductById(id){
  return PRODUCTS.find(p => p.id === id);
}
function getRelated(p, limit){
  const sameSub = PRODUCTS.filter(x => x.category === p.category && x.subcategory === p.subcategory && x.id !== p.id);
  const sameCat = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id);
  return sameSub.concat(sameCat)
    .filter((x, i, arr) => arr.findIndex(y => y.id === x.id) === i)
    .slice(0, limit || 4);
}
