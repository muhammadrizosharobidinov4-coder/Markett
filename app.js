const CATEGORIES = [
  { id: "fruits", name: "Fruits", uzName: "Mevalar", icon: "fa-apple-whole", img: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80" },
  { id: "vegetables", name: "Vegetables", uzName: "Sabzavotlar", icon: "fa-carrot", img: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=600&q=80" },
  { id: "dairy", name: "Dairy Products", uzName: "Sut mahsulotlari", icon: "fa-cheese", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80" },
  { id: "meat", name: "Meat & Chicken", uzName: "Go‘sht va tovuq", icon: "fa-drumstick-bite", img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=600&q=80" },
  { id: "bakery", name: "Bakery", uzName: "Non va pishiriqlar", icon: "fa-bread-slice", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80" },
  { id: "drinks", name: "Drinks", uzName: "Ichimliklar", icon: "fa-bottle-water", img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80" },
  { id: "snacks", name: "Snacks", uzName: "Yeguliklar", icon: "fa-cookie-bite", img: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=600&q=80" },
  { id: "sweets", name: "Sweets", uzName: "Shirinliklar", icon: "fa-ice-cream", img: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=600&q=80" },
  { id: "seafood", name: "Seafood", uzName: "Dengiz mahsulotlari", icon: "fa-fish", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80" },
  { id: "organic", name: "Organic Food", uzName: "Tabiiy mahsulotlar", icon: "fa-seedling", img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80" }
];

const IMG = {
  apple: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80",
  banana: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80",
  orange: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=80",
  mandarin: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80",
  grapes: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80",
  strawberry: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80",
  watermelon: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=600&q=80",
  pomegranate: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80",
  mango: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80",
  pineapple: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80",
  kiwi: "https://images.unsplash.com/photo-1585059895524-72359e06133a?auto=format&fit=crop&w=600&q=80",
  lemon: "https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=600&q=80",
  peach: "https://images.unsplash.com/photo-1629828874514-c1e5103f2150?auto=format&fit=crop&w=600&q=80",
  cherry: "https://images.unsplash.com/photo-1528821128474-27f963b062bf?auto=format&fit=crop&w=600&q=80",
  potato: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80",
 
  carrot: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80",
  tomato: "https://images.unsplash.com/photo-15929243572 28-91a4daadcfea?auto=format&fit=crop&w=600&q=80",
  cucumber: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=600&q=80",
  cabbage: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=600&q=80",
  pepper: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80",
  eggplant: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=600&q=80",
  broccoli: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=600&q=80",
  cauliflower: "https://images.unsplash.com/photo-1568584711271-6c92927bfb9e?auto=format&fit=crop&w=600&q=80",
  garlic: "https://images.unsplash.com/photo-1501420103729-6f2f674761a2?auto=format&fit=crop&w=600&q=80",
  beetroot: "https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?auto=format&fit=crop&w=600&q=80",
  radish: "https://images.unsplash.com/photo-1590868309235-ea34bed7bd7f?auto=format&fit=crop&w=600&q=80",
  herbs: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=600&q=80",
  milk: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80",
  yogurt: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
  cheese: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=600&q=80",
  butter: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80",
  eggs: "https://images.unsplash.com/photo-1506976785307-8732e854ad1a?auto=format&fit=crop&w=600&q=80",
  beef: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=600&q=80",
  chicken: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=600&q=80",
  fish: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
  bread: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
  bun: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
  juice: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80",
  water: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80",
  cola: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=600&q=80",
  chocolate: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
  cookies: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
  chips: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=600&q=80",
  icecream: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=600&q=80",
  honey: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80",
  rice: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
  pasta: "https://images.unsplash.com/photo-1551462147-ff2905363cbd?auto=format&fit=crop&w=600&q=80",
  sugar: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&w=600&q=80",
  flour: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&w=600&q=80",
  tea: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80",
  coffee: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80"
};

const PRODUCTS = [
  { id: 1, name: "Olma", category: "fruits", price: 17000, oldPrice: 17000, discount: 15, unit: "1 kg", rating: 4.9, bestSeller: true, isNew: false, img: IMG.apple },
  { id: 2, name: "Banan", category: "fruits", price: 25000, oldPrice: 29000, discount: 25, unit: "1 kg", rating: 4.8, bestSeller: true, isNew: false, img: IMG.banana },
  { id: 3, name: "Apelsin", category: "fruits", price: 35000, oldPrice: 38000, discount: 14, unit: "1 kg", rating: 4.7, bestSeller: true, isNew: false, img: IMG.orange },
  { id: 4, name: "Mandarin", category: "fruits", price: 25000, oldPrice: 27000, discount: 16, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: true, img: IMG.mandarin },
  { id: 5, name: "Uzum (Husayni)", category: "fruits", price: 15000, oldPrice: 25000, discount: 0, unit: "1 kg", rating: 4.9, bestSeller: true, isNew: false, img: IMG.grapes },
  { id: 6, name: "Qulupnay", category: "fruits", price: 36000, oldPrice: 42000, discount: 14, unit: "500 g", rating: 4.9, bestSeller: true, isNew: true, img: IMG.strawberry },
  { id: 7, name: "Tarvuz", category: "fruits", price: 6500, oldPrice: 8000, discount: 18, unit: "1 kg", rating: 4.6, bestSeller: false, isNew: false, img: IMG.watermelon },
  { id: 8, name: "Qovun (Mirzacho‘l)", category: "fruits", price: 11000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: false, img: IMG.melon },
  { id: 9, name: "Anor", category: "fruits", price: 25000, oldPrice: 30000, discount: 17, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: true, img: IMG.pomegranate },
  { id: 10, name: "Mango", category: "fruits", price: 38000, oldPrice: 44000, discount: 14, unit: "1 dona", rating: 4.7, bestSeller: false, isNew: true, img: IMG.mango },
  { id: 11, name: "Ananas", category: "fruits", price: 42000, oldPrice: 0, discount: 0, unit: "1 dona", rating: 4.6, bestSeller: false, isNew: true, img: IMG.pineapple },
  { id: 12, name: "Kivi", category: "fruits", price: 29000, oldPrice: 34000, discount: 15, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: false, img: IMG.kiwi },
  { id: 13, name: "Limon", category: "fruits", price: 19000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: false, img: IMG.lemon },
  { id: 14, name: "Shaftoli", category: "fruits", price: 23000, oldPrice: 27000, discount: 15, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: false, img: IMG.peach },
  { id: 15, name: "Gilos", category: "fruits", price: 32000, oldPrice: 38000, discount: 16, unit: "1 kg", rating: 4.9, bestSeller: true, isNew: false, img: IMG.cherry },

  { id: 16, name: "Kartoshka", category: "vegetables", price: 7000, oldPrice: 8500, discount: 18, unit: "1 kg", rating: 4.8, bestSeller: true, isNew: false, img: IMG.potato },
  { id: 17, name: "Piyoz", category: "vegetables", price: 6000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: true, isNew: false, img: IMG.onion },
  { id: 18, name: "Sabzi", category: "vegetables", price: 6500, oldPrice: 7800, discount: 17, unit: "1 kg", rating: 4.8, bestSeller: true, isNew: false, img: IMG.carrot },
  { id: 19, name: "Pomidor", category: "vegetables", price: 18000, oldPrice: 22000, discount: 18, unit: "1 kg", rating: 4.9, bestSeller: true, isNew: false, img: IMG.tomato },
  { id: 20, name: "Bodring", category: "vegetables", price: 16000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.8, bestSeller: true, isNew: false, img: IMG.cucumber },
  { id: 21, name: "Karam", category: "vegetables", price: 5500, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.6, bestSeller: false, isNew: false, img: IMG.cabbage },
  { id: 22, name: "Bulg‘or qalampiri", category: "vegetables", price: 24000, oldPrice: 28000, discount: 14, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: true, img: IMG.pepper },
  { id: 23, name: "Baqlajon", category: "vegetables", price: 14000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: false, img: IMG.eggplant },
  { id: 24, name: "Brokkoli", category: "vegetables", price: 25000, oldPrice: 29000, discount: 14, unit: "500 g", rating: 4.8, bestSeller: false, isNew: true, img: IMG.broccoli },
  { id: 25, name: "Gulkaram", category: "vegetables", price: 13000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: false, img: IMG.cauliflower },
  { id: 26, name: "Sarimsoq", category: "vegetables", price: 32000, oldPrice: 0, discount: 0, unit: "500 g", rating: 4.8, bestSeller: false, isNew: false, img: IMG.garlic },
  { id: 27, name: "Lavlagi", category: "vegetables", price: 7500, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.6, bestSeller: false, isNew: false, img: IMG.beetroot },
  { id: 28, name: "Rediska", category: "vegetables", price: 9000, oldPrice: 11000, discount: 18, unit: "bog‘lam", rating: 4.7, bestSeller: false, isNew: true, img: IMG.radish },
  { id: 29, name: "Ko‘katlar (Kashnich, Ukrop)", category: "vegetables", price: 4500, oldPrice: 0, discount: 0, unit: "bog‘lam", rating: 4.9, bestSeller: true, isNew: false, img: IMG.herbs },

  { id: 30, name: "Sut", category: "dairy", price: 12000, oldPrice: 13300, discount: 10, unit: "1 litr", rating: 4.9, bestSeller: true, isNew: false, img: IMG.milk },
  { id: 31, name: "Qatiq", category: "dairy", price: 11000, oldPrice: 0, discount: 0, unit: "1 litr", rating: 4.8, bestSeller: true, isNew: false, img: IMG.yogurt },
  { id: 32, name: "Pishloq (Golland)", category: "dairy", price: 68000, oldPrice: 78000, discount: 13, unit: "500 g", rating: 4.8, bestSeller: false, isNew: false, img: IMG.cheese },
  { id: 33, name: "Sariyog‘", category: "dairy", price: 46000, oldPrice: 52000, discount: 12, unit: "400 g", rating: 4.9, bestSeller: true, isNew: false, img: IMG.butter },
  { id: 34, name: "Tuxum", category: "dairy", price: 18000, oldPrice: 20000, discount: 10, unit: "10 dona", rating: 4.9, bestSeller: true, isNew: false, img: IMG.eggs },
  { id: 35, name: "Go‘sht (Mol go‘shti)", category: "meat", price: 92000, oldPrice: 102000, discount: 10, unit: "1 kg", rating: 4.9, bestSeller: true, isNew: false, img: IMG.beef },
  { id: 36, name: "Tovuq (Butun tovuq)", category: "meat", price: 34000, oldPrice: 39000, discount: 13, unit: "1 kg", rating: 4.8, bestSeller: true, isNew: false, img: IMG.chicken },
  { id: 37, name: "Baliq (Sazan)", category: "seafood", price: 45000, oldPrice: 52000, discount: 13, unit: "1 kg", rating: 4.8, bestSeller: true, isNew: false, img: IMG.fish },
  { id: 38, name: "Non (Patir / Buxanka)", category: "bakery", price: 4500, oldPrice: 0, discount: 0, unit: "1 dona", rating: 4.9, bestSeller: true, isNew: false, img: IMG.bread },
  { id: 39, name: "Bulochka (Sariyog‘li)", category: "bakery", price: 6500, oldPrice: 8000, discount: 19, unit: "1 dona", rating: 4.8, bestSeller: false, isNew: true, img: IMG.bun },
  { id: 40, name: "Sharbat (Tabiiy mevali)", category: "drinks", price: 14000, oldPrice: 20000, discount: 30, unit: "1 litr", rating: 4.8, bestSeller: true, isNew: false, img: IMG.juice },
  { id: 41, name: "Mineral suv", category: "drinks", price: 5000, oldPrice: 0, discount: 0, unit: "1.5 litr", rating: 4.8, bestSeller: true, isNew: false, img: IMG.water },
  { id: 42, name: "Cola", category: "drinks", price: 13000, oldPrice: 15000, discount: 13, unit: "1.5 litr", rating: 4.7, bestSeller: true, isNew: false, img: IMG.cola },
  { id: 43, name: "Shokolad", category: "sweets", price: 16000, oldPrice: 20000, discount: 20, unit: "100 g", rating: 4.9, bestSeller: true, isNew: false, img: IMG.chocolate },
  { id: 44, name: "Pechenye", category: "snacks", price: 15000, oldPrice: 18000, discount: 17, unit: "300 g", rating: 4.7, bestSeller: false, isNew: false, img: IMG.cookies },
  { id: 45, name: "Chips", category: "snacks", price: 14000, oldPrice: 17000, discount: 18, unit: "150 g", rating: 4.6, bestSeller: true, isNew: true, img: IMG.chips },
  { id: 46, name: "Muzqaymoq", category: "sweets", price: 12000, oldPrice: 0, discount: 0, unit: "1 dona", rating: 4.9, bestSeller: true, isNew: true, img: IMG.icecream },
  { id: 47, name: "Asal (Tog‘ asali)", category: "organic", price: 65000, oldPrice: 75000, discount: 13, unit: "500 g", rating: 5.0, bestSeller: true, isNew: false, img: IMG.honey },
  { id: 48, name: "Guruch (Lazer)", category: "organic", price: 28000, oldPrice: 32000, discount: 13, unit: "1 kg", rating: 4.9, bestSeller: true, isNew: false, img: IMG.rice },
  { id: 49, name: "Makaron", category: "bakery", price: 13500, oldPrice: 0, discount: 0, unit: "500 g", rating: 4.7, bestSeller: false, isNew: false, img: IMG.pasta },
  { id: 50, name: "Shakar", category: "organic", price: 13000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: false, img: IMG.sugar },
  { id: 51, name: "Un (Oliy nav)", category: "bakery", price: 8500, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: false, img: IMG.flour },
  { id: 52, name: "Choy (Ko‘k / Qora)", category: "drinks", price: 24000, oldPrice: 28000, discount: 14, unit: "200 g", rating: 4.9, bestSeller: true, isNew: false, img: IMG.tea },
  { id: 53, name: "Qahva", category: "drinks", price: 48000, oldPrice: 55000, discount: 13, unit: "250 g", rating: 4.8, bestSeller: false, isNew: true, img: IMG.coffee }
];

const EXTRA_TEMPLATES = [
  { base: "Qizil Olma", cat: "fruits", price: 16500, oldPrice: 19500, discount: 15, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: true, img: IMG.apple },
  { base: "Yashil Olma", cat: "fruits", price: 17000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: false, img: IMG.apple },
  { base: "Ekvador Banani", cat: "fruits", price: 23500, oldPrice: 27500, discount: 15, unit: "1 kg", rating: 4.9, bestSeller: true, isNew: false, img: IMG.banana },
  { base: "Qizil Apelsin", cat: "fruits", price: 26500, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: true, img: IMG.orange },
  { base: "Qora Uzum", cat: "fruits", price: 28000, oldPrice: 33000, discount: 15, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: false, img: IMG.grapes },
  { base: "Bog‘ Qulupnayi", cat: "fruits", price: 39000, oldPrice: 0, discount: 0, unit: "500 g", rating: 4.9, bestSeller: false, isNew: true, img: IMG.strawberry },
  { base: "Yangi Limon", cat: "fruits", price: 20500, oldPrice: 24000, discount: 15, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: false, img: IMG.lemon },
  { base: "Qizil Kartoshka", cat: "vegetables", price: 7800, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: false, img: IMG.potato },
  { base: "Qizil Piyoz", cat: "vegetables", price: 8200, oldPrice: 9800, discount: 16, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: true, img: IMG.onion },
  { base: "Pushti Pomidor", cat: "vegetables", price: 21000, oldPrice: 25000, discount: 16, unit: "1 kg", rating: 4.9, bestSeller: true, isNew: true, img: IMG.tomato },
  { base: "Issiqxona Bodringi", cat: "vegetables", price: 17500, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: false, img: IMG.cucumber },
  { base: "Sariq Bulg‘or Qalampiri", cat: "vegetables", price: 26000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: true, img: IMG.pepper },
  { base: "Yangi Ko‘katlar To‘plami", cat: "vegetables", price: 6000, oldPrice: 7500, discount: 20, unit: "to‘plam", rating: 4.9, bestSeller: false, isNew: false, img: IMG.herbs },
  { base: "Tabiiy Sut (2.5%)", cat: "dairy", price: 13500, oldPrice: 0, discount: 0, unit: "1 litr", rating: 4.8, bestSeller: false, isNew: false, img: IMG.milk },
  { base: "Suzma Qatiq", cat: "dairy", price: 15500, oldPrice: 18000, discount: 14, unit: "500 g", rating: 4.9, bestSeller: true, isNew: false, img: IMG.yogurt },
  { base: "Motsarella Pishloqi", cat: "dairy", price: 54000, oldPrice: 62000, discount: 13, unit: "400 g", rating: 4.8, bestSeller: false, isNew: true, img: IMG.cheese },
  { base: "Fermer Sariyog‘i", cat: "dairy", price: 49000, oldPrice: 0, discount: 0, unit: "400 g", rating: 4.9, bestSeller: false, isNew: false, img: IMG.butter },
  { base: "Bodomli Tuxum", cat: "dairy", price: 21000, oldPrice: 24000, discount: 13, unit: "10 dona", rating: 4.9, bestSeller: false, isNew: true, img: IMG.eggs },
  { base: "Lavlagi Go‘shti (Mol)", cat: "meat", price: 96000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.9, bestSeller: false, isNew: false, img: IMG.beef },
  { base: "Tovuq Filesi", cat: "meat", price: 44000, oldPrice: 50000, discount: 12, unit: "1 kg", rating: 4.8, bestSeller: true, isNew: false, img: IMG.chicken },
  { base: "Tovuq Qanotchalari", cat: "meat", price: 36000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: true, img: IMG.chicken },
  { base: "Losos Balig‘i", cat: "seafood", price: 118000, oldPrice: 135000, discount: 13, unit: "500 g", rating: 4.9, bestSeller: true, isNew: true, img: IMG.fish },
  { base: "Forel Balig‘i", cat: "seafood", price: 74000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: false, img: IMG.fish },
  { base: "Tandir Non", cat: "bakery", price: 6000, oldPrice: 0, discount: 0, unit: "1 dona", rating: 4.9, bestSeller: true, isNew: false, img: IMG.bread },
  { base: "Kruassan", cat: "bakery", price: 12000, oldPrice: 15000, discount: 20, unit: "1 dona", rating: 4.8, bestSeller: false, isNew: true, img: IMG.bun },
  { base: "Apelsin Sharbati", cat: "drinks", price: 16000, oldPrice: 20000, discount: 20, unit: "1 litr", rating: 4.8, bestSeller: false, isNew: false, img: IMG.juice },
  { base: "Gazsiz Suv", cat: "drinks", price: 4500, oldPrice: 0, discount: 0, unit: "1.5 litr", rating: 4.7, bestSeller: false, isNew: false, img: IMG.water },
  { base: "Yashil Choy Bargi", cat: "drinks", price: 27000, oldPrice: 32000, discount: 16, unit: "200 g", rating: 4.9, bestSeller: false, isNew: true, img: IMG.tea },
  { base: "Donli Qahva", cat: "drinks", price: 56000, oldPrice: 0, discount: 0, unit: "250 g", rating: 4.8, bestSeller: false, isNew: false, img: IMG.coffee },
  { base: "Qora Shokolad (72%)", cat: "sweets", price: 19000, oldPrice: 23000, discount: 17, unit: "100 g", rating: 4.9, bestSeller: false, isNew: true, img: IMG.chocolate },
  { base: "Sutli Shokolad", cat: "sweets", price: 17500, oldPrice: 0, discount: 0, unit: "100 g", rating: 4.8, bestSeller: false, isNew: false, img: IMG.chocolate },
  { base: "Plombir Muzqaymoq", cat: "sweets", price: 14500, oldPrice: 17000, discount: 15, unit: "1 dona", rating: 4.9, bestSeller: false, isNew: false, img: IMG.icecream },
  { base: "Yeryong‘oqli Pechenye", cat: "snacks", price: 17000, oldPrice: 0, discount: 0, unit: "300 g", rating: 4.8, bestSeller: false, isNew: true, img: IMG.cookies },
  { base: "Qarsildoq Chips", cat: "snacks", price: 15500, oldPrice: 18500, discount: 16, unit: "150 g", rating: 4.7, bestSeller: false, isNew: false, img: IMG.chips },
  { base: "Devzira Guruchi", cat: "organic", price: 34000, oldPrice: 39000, discount: 13, unit: "1 kg", rating: 5.0, bestSeller: true, isNew: false, img: IMG.rice },
  { base: "Jo‘xori Un", cat: "organic", price: 11500, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: true, img: IMG.flour },
  { base: "Tabiiy Qamish Shakari", cat: "organic", price: 19500, oldPrice: 23000, discount: 15, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: true, img: IMG.sugar },
  { base: "Gulli Asal", cat: "organic", price: 58000, oldPrice: 0, discount: 0, unit: "500 g", rating: 4.9, bestSeller: false, isNew: false, img: IMG.honey },
  { base: "Spagetti Makaron", cat: "bakery", price: 14500, oldPrice: 17000, discount: 15, unit: "500 g", rating: 4.8, bestSeller: false, isNew: false, img: IMG.pasta },
  { base: "Bodomli Kruassan", cat: "bakery", price: 14000, oldPrice: 0, discount: 0, unit: "1 dona", rating: 4.9, bestSeller: false, isNew: true, img: IMG.bun },
  { base: "Shaftoli Sharbati", cat: "drinks", price: 15000, oldPrice: 18000, discount: 17, unit: "1 litr", rating: 4.8, bestSeller: false, isNew: false, img: IMG.juice },
  { base: "Kivi Yangi", cat: "fruits", price: 31000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.7, bestSeller: false, isNew: true, img: IMG.kiwi },
  { base: "Anor Sharbati (Tabiiy)", cat: "organic", price: 24000, oldPrice: 28000, discount: 14, unit: "1 litr", rating: 4.9, bestSeller: false, isNew: true, img: IMG.pomegranate },
  { base: "Qovun (Obi novvot)", cat: "fruits", price: 12500, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: false, img: IMG.melon },
  { base: "Brokkoli Yangi", cat: "vegetables", price: 26500, oldPrice: 0, discount: 0, unit: "500 g", rating: 4.8, bestSeller: false, isNew: false, img: IMG.broccoli },
  { base: "Sarimsoqpiyoz Sarasi", cat: "vegetables", price: 34500, oldPrice: 39000, discount: 12, unit: "500 g", rating: 4.8, bestSeller: false, isNew: true, img: IMG.garlic },
  { base: "Kefir Tabiiy", cat: "dairy", price: 12500, oldPrice: 0, discount: 0, unit: "1 litr", rating: 4.8, bestSeller: false, isNew: false, img: IMG.milk },
  { base: "Qaymoq Fermer", cat: "dairy", price: 32000, oldPrice: 37000, discount: 14, unit: "300 g", rating: 4.9, bestSeller: false, isNew: true, img: IMG.butter },
  { base: "Tovuq Son Go‘shti", cat: "meat", price: 38000, oldPrice: 0, discount: 0, unit: "1 kg", rating: 4.8, bestSeller: false, isNew: false, img: IMG.chicken },
  { base: "Qizil Baliq File", cat: "seafood", price: 98000, oldPrice: 112000, discount: 13, unit: "500 g", rating: 4.9, bestSeller: false, isNew: true, img: IMG.fish },
  { base: "Shokoladli Pechenye", cat: "snacks", price: 16500, oldPrice: 0, discount: 0, unit: "250 g", rating: 4.8, bestSeller: false, isNew: false, img: IMG.cookies }
];

const ALL_PRODUCTS = [
  ...PRODUCTS,
  ...EXTRA_TEMPLATES.map((item, idx) => ({
    id: PRODUCTS.length + idx + 1,
    name: item.base,
    category: item.cat,
    price: item.price,
    oldPrice: item.oldPrice,
    discount: item.discount,
    unit: item.unit,
    rating: item.rating,
    bestSeller: item.bestSeller,
    isNew: item.isNew,
    img: item.img
  }))
];

const STORAGE_KEYS = {
  cart: "freshmart_cart_v1",
  wishlist: "freshmart_wishlist_v1",
  orders: "freshmart_orders_v1"
};

let state = {
  cart: loadStorage(STORAGE_KEYS.cart, []),
  wishlist: loadStorage(STORAGE_KEYS.wishlist, []),
  orders: loadStorage(STORAGE_KEYS.orders, []),
  selectedCategory: "all",
  activeFilter: "all",
  searchQuery: "",
  sortBy: "default"
};

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function formatUZS(amount) {
  return `${Number(amount || 0).toLocaleString("ru-RU").replace(/,/g, " ")} so‘m`;
}

function showToast(message, icon = "fa-circle-check") {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map((cat) => {
    const count = ALL_PRODUCTS.filter((p) => p.category === cat.id).length;
    const isActive = state.selectedCategory === cat.id ? "active" : "";
    return `
      <button type="button" class="category-card ${isActive}" data-category="${cat.id}">
        <div class="category-img-wrap">
          <img src="${cat.img}" alt="${cat.uzName}" loading="lazy" />
        </div>
        <div class="category-body">
          <div class="category-icon"><i class="fa-solid ${cat.icon}"></i></div>
          <div>
            <span class="category-name">${cat.uzName}</span>
            <span class="category-sub">${cat.name} • ${count} ta</span>
          </div>
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      const catId = card.dataset.category;
      state.selectedCategory = state.selectedCategory === catId ? "all" : catId;
      renderCategories();
      renderShopProducts();
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function createProductCard(product, badgeOverride = null) {
  const isWished = state.wishlist.includes(product.id);
  const badges = [];
  if (product.discount > 0) {
    badges.push(`<span class="p-badge discount">-${product.discount}%</span>`);
  }
  if (badgeOverride === "new" || (badgeOverride === null && product.isNew)) {
    badges.push(`<span class="p-badge new">NEW</span>`);
  }
  if (badgeOverride === "hot") {
    badges.push(`<span class="p-badge hot">TOP</span>`);
  }

  const oldPriceHtml = product.oldPrice > 0
    ? `<span class="old-price">${formatUZS(product.oldPrice)}</span>`
    : "";

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-img-box">
        <div class="product-badges">${badges.join("")}</div>
        <button type="button" class="wishlist-heart-btn ${isWished ? "active" : ""}" data-wish-id="${product.id}" aria-label="Sevimlilarga qo‘shish">
          <i class="${isWished ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
        <img src="${product.img}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-content">
        <div class="product-meta-top">
          <span class="product-unit">${product.unit}</span>
          <span class="product-rating"><i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)} <span>(${120 + product.id * 7})</span></span>
        </div>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-price-row">
          <span class="current-price">${formatUZS(product.price)}</span>
          ${oldPriceHtml}
        </div>
        <button type="button" class="add-to-cart-btn" data-add-id="${product.id}">
          <i class="fa-solid fa-cart-plus"></i>
          <span>Savatchaga qo‘shish</span>
        </button>
      </div>
    </article>
  `;
}

function bindCardEvents(container) {
  if (!container) return;
  container.querySelectorAll("[data-add-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.addId);
      addToCart(id, btn);
    });
  });

  container.querySelectorAll("[data-wish-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.wishId);
      toggleWishlist(id);
    });
  });
}

function renderOffers() {
  const grid = document.getElementById("offersGrid");
  if (!grid) return;
  const offerProducts = ALL_PRODUCTS.filter((p) => p.discount > 0).slice(0, 8);
  grid.innerHTML = offerProducts.map((p) => createProductCard(p)).join("");
  bindCardEvents(grid);
}

function renderNewArrivals() {
  const grid = document.getElementById("newArrivalsGrid");
  if (!grid) return;
  const newProducts = ALL_PRODUCTS.filter((p) => p.isNew).slice(0, 8);
  grid.innerHTML = newProducts.map((p) => createProductCard(p, "new")).join("");
  bindCardEvents(grid);
}

function renderBestSellers() {
  const grid = document.getElementById("bestSellersGrid");
  if (!grid) return;
  const bestProducts = ALL_PRODUCTS.filter((p) => p.bestSeller).slice(0, 8);
  grid.innerHTML = bestProducts.map((p) => createProductCard(p, "hot")).join("");
  bindCardEvents(grid);
}

function getFilteredProducts() {
  let list = [...ALL_PRODUCTS];

  if (state.selectedCategory !== "all") {
    list = list.filter((p) => p.category === state.selectedCategory);
  }

  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.trim().toLowerCase();
    list = list.filter((p) => {
      const catObj = CATEGORIES.find((c) => c.id === p.category);
      return (
        p.name.toLowerCase().includes(q) ||
        (catObj && (catObj.uzName.toLowerCase().includes(q) || catObj.name.toLowerCase().includes(q)))
      );
    });
  }

  switch (state.activeFilter) {
    case "cheapest":
      list.sort((a, b) => a.price - b.price);
      break;
    case "expensive":
      list.sort((a, b) => b.price - a.price);
      break;
    case "bestsellers":
      list = list.filter((p) => p.bestSeller);
      break;
    case "discounted":
      list = list.filter((p) => p.discount > 0);
      break;
    case "new":
      list = list.filter((p) => p.isNew);
      break;
    default:
      break;
  }

  if (state.sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
  if (state.sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
  if (state.sortBy === "rating-desc") list.sort((a, b) => b.rating - a.rating);
  if (state.sortBy === "discount-desc") list.sort((a, b) => b.discount - a.discount);

  return list;
}

function renderShopProducts() {
  const grid = document.getElementById("shopGrid");
  const empty = document.getElementById("emptyState");
  const titleEl = document.getElementById("shopSectionTitle");
  const countEl = document.getElementById("shopResultCount");
  if (!grid) return;

  const list = getFilteredProducts();

  if (titleEl) {
    if (state.selectedCategory !== "all") {
      const cat = CATEGORIES.find((c) => c.id === state.selectedCategory);
      titleEl.textContent = cat ? `${cat.uzName} (${cat.name})` : "Mahsulotlar";
    } else {
      titleEl.textContent = "Barcha Mahsulotlar";
    }
  }

  if (countEl) {
    countEl.textContent = `Topilgan mahsulotlar: ${list.length} ta (Jami katalog: ${ALL_PRODUCTS.length} ta)`;
  }

  if (list.length === 0) {
    grid.innerHTML = "";
    empty?.classList.remove("hidden");
    return;
  }

  empty?.classList.add("hidden");
  grid.innerHTML = list.map((p) => createProductCard(p)).join("");
  bindCardEvents(grid);
}

function addToCart(productId, btnEl = null) {
  const product = ALL_PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      unit: product.unit,
      img: product.img,
      qty: 1
    });
  }

  saveStorage(STORAGE_KEYS.cart, state.cart);
  updateCartUI();

  const countBadge = document.getElementById("cartCount");
  if (countBadge) {
    countBadge.classList.remove("bump");
    void countBadge.offsetWidth;
    countBadge.classList.add("bump");
  }

  if (btnEl) {
    const orig = btnEl.innerHTML;
    btnEl.classList.add("added");
    btnEl.innerHTML = `<i class="fa-solid fa-check"></i><span>Qo‘shildi</span>`;
    setTimeout(() => {
      btnEl.classList.remove("added");
      btnEl.innerHTML = orig;
    }, 900);
  }

  showToast(`${product.name} savatchaga qo‘shildi`, "fa-cart-plus");
}

function changeCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }
  saveStorage(STORAGE_KEYS.cart, state.cart);
  updateCartUI();
}

function removeCartItem(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveStorage(STORAGE_KEYS.cart, state.cart);
  updateCartUI();
  showToast("Mahsulot savatchadan o‘chirildi", "fa-trash");
}

function clearCart() {
  state.cart = [];
  saveStorage(STORAGE_KEYS.cart, state.cart);
  updateCartUI();
  showToast("Savatcha tozalandi", "fa-broom");
}

function updateCartUI() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("cartCount") && (document.getElementById("cartCount").textContent = totalQty);
  document.getElementById("drawerItemCount") && (document.getElementById("drawerItemCount").textContent = totalQty);
  document.getElementById("cartTotalQty") && (document.getElementById("cartTotalQty").textContent = `${totalQty} dona`);
  document.getElementById("cartTotalPrice") && (document.getElementById("cartTotalPrice").textContent = formatUZS(totalPrice));

  const container = document.getElementById("cartItemsContainer");
  if (!container) return;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-basket-shopping"></i>
        <h4>Savatchangiz bo‘sh</h4>
        <p>Katalogdan yoqtirgan mahsulotlaringizni savatchaga qo‘shing.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">${formatUZS(item.price)} • ${item.unit}</div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Kamaytirish">−</button>
          <span class="qty-value">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Ko‘paytirish">+</button>
        </div>
      </div>
      <button type="button" class="remove-cart-btn" data-remove-id="${item.id}" aria-label="O‘chirish">
        <i class="fa-regular fa-trash-can"></i>
      </button>
    </div>
  `).join("");

  container.querySelectorAll("[data-qty-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      changeCartQty(Number(btn.dataset.qtyId), Number(btn.dataset.delta));
    });
  });

  container.querySelectorAll("[data-remove-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeCartItem(Number(btn.dataset.removeId));
    });
  });
}

function toggleWishlist(productId) {
  const prod = ALL_PRODUCTS.find((p) => p.id === productId);
  const idx = state.wishlist.indexOf(productId);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast(`${prod ? prod.name : "Mahsulot"} sevimlilardan olib tashlandi`, "fa-heart-crack");
  } else {
    state.wishlist.push(productId);
    showToast(`${prod ? prod.name : "Mahsulot"} sevimlilarga qo‘shildi`, "fa-heart");
  }
  saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
  updateWishlistBadge();
  renderOffers();
  renderShopProducts();
  renderNewArrivals();
  renderBestSellers();
}

function updateWishlistBadge() {
  const el = document.getElementById("wishlistCount");
  if (el) el.textContent = state.wishlist.length;
}

function openCart() {
  document.getElementById("cartDrawer")?.classList.add("open");
  document.getElementById("cartBackdrop")?.classList.add("open");
}

function closeCart() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("cartBackdrop")?.classList.remove("open");
}

function openCheckout() {
  if (state.cart.length === 0) {
    showToast("Avval savatchaga mahsulot qo‘shing!", "fa-circle-exclamation");
    return;
  }
  closeCart();
  const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const summaryBox = document.getElementById("checkoutSummaryBox");
  if (summaryBox) {
    summaryBox.innerHTML = `
      <div class="checkout-summary-line"><span>Mahsulotlar soni:</span><strong>${totalQty} dona</strong></div>
      <div class="checkout-summary-line"><span>Yetkazib berish:</span><strong>Bepul (Free Delivery)</strong></div>
      <div class="checkout-summary-line total"><span>Jami to‘lov:</span><span>${formatUZS(totalPrice)}</span></div>
    `;
  }
  document.getElementById("checkoutModal")?.classList.add("open");
  document.getElementById("checkoutBackdrop")?.classList.add("open");
}

function closeCheckout() {
  document.getElementById("checkoutModal")?.classList.remove("open");
  document.getElementById("checkoutBackdrop")?.classList.remove("open");
}

function openInfoModal(mode) {
  const titleEl = document.getElementById("infoModalTitle");
  const bodyEl = document.getElementById("infoModalBody");
  if (!titleEl || !bodyEl) return;

  if (mode === "wishlist") {
    titleEl.textContent = `Sevimli mahsulotlar (${state.wishlist.length})`;
    const wishedItems = ALL_PRODUCTS.filter((p) => state.wishlist.includes(p.id));
    if (wishedItems.length === 0) {
      bodyEl.innerHTML = `<p style="color:#64748b;">Hozircha sevimli mahsulotlar yo‘q. Kartadagi yurakcha tugmasini bosing.</p>`;
    } else {
      bodyEl.innerHTML = wishedItems.map((p) => `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.name}" />
          <div class="cart-item-info">
            <div class="cart-item-title">${p.name}</div>
            <div class="cart-item-price">${formatUZS(p.price)} • ${p.unit}</div>
          </div>
          <button type="button" class="btn btn-outline-green" data-wish-add="${p.id}">Savatchaga</button>
        </div>
      `).join("");
      bodyEl.querySelectorAll("[data-wish-add]").forEach((b) => {
        b.addEventListener("click", () => {
          addToCart(Number(b.dataset.wishAdd), b);
          document.getElementById("infoModal")?.classList.remove("open");
          document.getElementById("infoModalBackdrop")?.classList.remove("open");
          openCart();
        });
      });
    }
  } else {
    titleEl.textContent = `Buyurtmalar tarixi (${state.orders.length})`;
    if (state.orders.length === 0) {
      bodyEl.innerHTML = `<p style="color:#64748b;">Sizda hali rasmiylashtirilgan buyurtmalar mavjud emas.</p>`;
    } else {
      bodyEl.innerHTML = state.orders.slice().reverse().map((ord) => `
        <div class="checkout-summary-box" style="margin-bottom:12px;">
          <div><strong>Buyurtma #${ord.orderCode}</strong> — <span style="color:#15803d;font-weight:700;">${ord.status}</span></div>
          <div>Xaridor: ${ord.fullName} (${ord.phone})</div>
          <div>Manzil: ${ord.region}, ${ord.district}, ${ord.address}</div>
          <div>To‘lov turi: <strong>${ord.paymentMethod}</strong></div>
          <div>Jami: <strong>${formatUZS(ord.total)}</strong> (${ord.createdAt})</div>
        </div>
      `).join("");
    }
  }

  document.getElementById("infoModal")?.classList.add("open");
  document.getElementById("infoModalBackdrop")?.classList.add("open");
}

function setupEventListeners() {
  document.getElementById("hamburgerBtn")?.addEventListener("click", (e) => {
    e.currentTarget.classList.toggle("open");
    document.getElementById("navLinks")?.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("hamburgerBtn")?.classList.remove("open");
      document.getElementById("navLinks")?.classList.remove("open");
    });
  });

  const searchDrawer = document.getElementById("searchDrawer");
  const searchInput = document.getElementById("searchInput");
  const catalogSearch = document.getElementById("catalogSearchInput");

  document.getElementById("searchToggleBtn")?.addEventListener("click", () => {
    searchDrawer?.classList.toggle("open");
    if (searchDrawer?.classList.contains("open")) {
      setTimeout(() => searchInput?.focus(), 120);
    }
  });

  const syncSearch = (val) => {
    state.searchQuery = val;
    if (searchInput && searchInput.value !== val) searchInput.value = val;
    if (catalogSearch && catalogSearch.value !== val) catalogSearch.value = val;
    renderShopProducts();
  };

  searchInput?.addEventListener("input", (e) => syncSearch(e.target.value));
  catalogSearch?.addEventListener("input", (e) => syncSearch(e.target.value));

  document.getElementById("clearSearchBtn")?.addEventListener("click", () => syncSearch(""));
  document.querySelectorAll(".quick-tag").forEach((tag) => {
    tag.addEventListener("click", () => {
      syncSearch(tag.dataset.query || "");
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.activeFilter = pill.dataset.filter || "all";
      renderShopProducts();
    });
  });

  document.getElementById("sortSelect")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderShopProducts();
  });

  document.getElementById("resetCategoryBtn")?.addEventListener("click", () => {
    state.selectedCategory = "all";
    renderCategories();
    renderShopProducts();
  });

  document.getElementById("clearFiltersBtn")?.addEventListener("click", () => {
    state.selectedCategory = "all";
    state.activeFilter = "all";
    state.searchQuery = "";
    state.sortBy = "default";
    if (searchInput) searchInput.value = "";
    if (catalogSearch) catalogSearch.value = "";
    if (document.getElementById("sortSelect")) document.getElementById("sortSelect").value = "default";
    document.querySelectorAll(".filter-pill").forEach((p, idx) => p.classList.toggle("active", idx === 0));
    renderCategories();
    renderShopProducts();
  });

  document.getElementById("viewAllOffersLink")?.addEventListener("click", (e) => {
    e.preventDefault();
    state.activeFilter = "discounted";
    document.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.filter === "discounted");
    });
    renderShopProducts();
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("cartBtn")?.addEventListener("click", openCart);
  document.getElementById("closeCartBtn")?.addEventListener("click", closeCart);
  document.getElementById("cartBackdrop")?.addEventListener("click", closeCart);
  document.getElementById("clearCartBtn")?.addEventListener("click", clearCart);
  document.getElementById("openCheckoutBtn")?.addEventListener("click", openCheckout);

  document.getElementById("closeCheckoutBtn")?.addEventListener("click", closeCheckout);
  document.getElementById("checkoutBackdrop")?.addEventListener("click", closeCheckout);
  document.getElementById("footerCheckoutLink")?.addEventListener("click", (e) => {
    e.preventDefault();
    openCheckout();
  });

  document.querySelectorAll(".payment-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".payment-card").forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      const radio = card.querySelector("input[type='radio']");
      if (radio) radio.checked = true;
    });
  });

  document.getElementById("checkoutForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.cart.length === 0) return;

    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phoneNumber").value.trim();
    const region = document.getElementById("region").value;
    const district = document.getElementById("district").value.trim();
    const address = document.getElementById("fullAddress").value.trim();
    const note = document.getElementById("orderNote").value.trim();
    const paymentMethod = document.querySelector("input[name='paymentMethod']:checked")?.value || "Naqd pul";
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const orderCode = `FM-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder = {
      orderCode,
      fullName,
      phone,
      region,
      district,
      address,
      note,
      paymentMethod,
      items: [...state.cart],
      total,
      status: "Qabul qilindi",
      createdAt: new Date().toLocaleString("uz-UZ")
    };

    state.orders.push(newOrder);
    saveStorage(STORAGE_KEYS.orders, state.orders);

    state.cart = [];
    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateCartUI();
    closeCheckout();
    e.target.reset();

    const detailsEl = document.getElementById("successOrderDetails");
    if (detailsEl) {
      detailsEl.innerHTML = `
        <div><strong>Buyurtma raqami:</strong> #${orderCode}</div>
        <div><strong>Xaridor:</strong> ${fullName}</div>
        <div><strong>Telefon:</strong> ${phone}</div>
        <div><strong>Manzil:</strong> ${region}, ${district}, ${address}</div>
        <div><strong>To‘lov turi:</strong> ${paymentMethod}</div>
        <div><strong>Umumiy summa:</strong> ${formatUZS(total)}</div>
      `;
    }

    document.getElementById("successModal")?.classList.add("open");
    document.getElementById("successBackdrop")?.classList.add("open");
  });

  document.getElementById("closeSuccessBtn")?.addEventListener("click", () => {
    document.getElementById("successModal")?.classList.remove("open");
    document.getElementById("successBackdrop")?.classList.remove("open");
  });

  document.getElementById("wishlistBtn")?.addEventListener("click", () => openInfoModal("wishlist"));
  document.getElementById("profileBtn")?.addEventListener("click", () => openInfoModal("orders"));
  document.getElementById("closeInfoModalBtn")?.addEventListener("click", () => {
    document.getElementById("infoModal")?.classList.remove("open");
    document.getElementById("infoModalBackdrop")?.classList.remove("open");
  });
  document.getElementById("infoModalBackdrop")?.addEventListener("click", () => {
    document.getElementById("infoModal")?.classList.remove("open");
    document.getElementById("infoModalBackdrop")?.classList.remove("open");
  });

  document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const feedback = document.getElementById("contactFeedback");
    if (feedback) {
      feedback.textContent = "Xabaringiz yuborildi! Tez orada siz bilan bog‘lanamiz.";
    }
    showToast("Xabaringiz muvaffaqiyatli yuborildi", "fa-paper-plane");
    e.target.reset();
  });

  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 15);
  });
}

function setupScrollReveal() {
  const items = document.querySelectorAll(".reveal-up");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  items.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  renderCategories();
  renderOffers();
  renderShopProducts();
  renderNewArrivals();
  renderBestSellers();
  updateCartUI();
  updateWishlistBadge();
  setupEventListeners();
  setupScrollReveal();

  setTimeout(() => {
    document.getElementById("preloader")?.classList.add("fade-out");
  }, 420);
});