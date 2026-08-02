const WEEKS_PER_YEAR = 52;
const MAX_PETS = 6;

const careers = [
  { title: "Babysitter", salary: 2200, education: "None", minAge: 13, copy: "Small neighborhood job for your first cash.", teen: true },
  { title: "Paper Boy", salary: 2400, education: "None", minAge: 13, copy: "Early-morning paper route with small but steady pay.", teen: true },
  { title: "Dog Walker", salary: 2600, education: "None", minAge: 13, copy: "Walk local pets for a bit of weekly money.", teen: true },
  { title: "Grocery Clerk", salary: 4800, education: "None", minAge: 14, copy: "Shelf stocking and register shifts after school.", teen: true },
  { title: "Car Wash Helper", salary: 5200, education: "None", minAge: 14, copy: "Wet, tiring work that still pays better than pocket money.", teen: true },
  { title: "Cafe Server", salary: 6500, education: "None", minAge: 15, copy: "Busy weekend shifts with small tips.", teen: true },
  { title: "Delivery Runner", salary: 7600, education: "None", minAge: 16, copy: "Fast local delivery work with longer hours.", teen: true },
  { title: "Movie Theater Crew", salary: 7200, education: "None", minAge: 16, copy: "Late-night cinema shifts with modest pay.", teen: true },
  { title: "Retail Worker", salary: 28000, education: "None", minAge: 18, copy: "Steady entry-level retail income." },
  { title: "Warehouse Picker", salary: 34000, education: "None", minAge: 18, copy: "Physical shift work with better pay than store jobs." },
  { title: "Call Center Agent", salary: 36000, education: "None", minAge: 18, copy: "Repetitive customer service job with stable hours." },
  { title: "Sales Rep", salary: 42000, education: "None", minAge: 18, copy: "Commission upside with inconsistent pressure." },
  { title: "Real Estate Agent", salary: 58000, education: "None", minAge: 20, copy: "Commission-based sales role with uneven but scalable income." },
  { title: "Operations Coordinator", salary: 62000, education: "College", requiredTrack: "business", minAge: 21, copy: "Business operations role for organized graduates." },
  { title: "Marketing Manager", salary: 76000, education: "College", requiredTrack: "business", minAge: 22, copy: "Campaign and brand role for completed business graduates." },
  { title: "Product Manager", salary: 112000, education: "College", requiredTrack: "business", minAge: 24, copy: "High-responsibility product leadership path for strong business graduates." },
  { title: "Junior Developer", salary: 62000, education: "College", requiredTrack: "software", minAge: 21, copy: "Entry software role after finishing your degree." },
  { title: "Software Engineer", salary: 78000, education: "College", requiredTrack: "software", minAge: 21, copy: "Higher-paying technical role unlocked by a completed software degree." },
  { title: "AI Engineer", salary: 138000, education: "College", requiredTrack: "software", minAge: 25, copy: "High-demand software role for advanced builders." },
  { title: "Quant Developer", salary: 172000, education: "College", requiredTrack: "software", minAge: 26, copy: "Elite finance-tech role for strong software graduates." },
  { title: "Accountant", salary: 68000, education: "College", requiredTrack: "finance", minAge: 21, copy: "Reliable numbers-heavy role for finance graduates." },
  { title: "Investment Analyst", salary: 92000, education: "College", requiredTrack: "finance", minAge: 21, copy: "Finance-heavy role with strong upside if your finance studies are done." },
  { title: "Portfolio Manager", salary: 148000, education: "College", requiredTrack: "finance", minAge: 26, copy: "High-paying capital allocation role for proven finance talent." },
  { title: "Hedge Fund Manager", salary: 240000, education: "College", requiredTrack: "finance", minAge: 30, copy: "Extreme upside finance role for late-game wealth builders." },
  { title: "Policy Analyst", salary: 74000, education: "College", requiredTrack: "economics", minAge: 21, copy: "Research-heavy work for economics graduates." },
  { title: "Economist", salary: 98000, education: "College", requiredTrack: "economics", minAge: 21, copy: "Research and market-analysis work for strong economics graduates." },
  { title: "Central Bank Researcher", salary: 136000, education: "College", requiredTrack: "economics", minAge: 27, copy: "Prestige macroeconomic role for advanced economics careers." },
  { title: "Associate Lawyer", salary: 122000, education: "Graduate", requiredTrack: "law", minAge: 24, copy: "First serious legal role after finishing law school." },
  { title: "Corporate Lawyer", salary: 165000, education: "Graduate", requiredTrack: "law", minAge: 24, copy: "High-paying legal role that requires a finished law degree." },
  { title: "Trial Lawyer", salary: 182000, education: "Graduate", requiredTrack: "law", minAge: 25, copy: "Courtroom-heavy legal path for completed law graduates." },
  { title: "Judge", salary: 230000, education: "Graduate", requiredTrack: "law", minAge: 32, copy: "Late-career legal position with high status and income." },
  { title: "General Practitioner", salary: 132000, education: "Graduate", requiredTrack: "medicine", minAge: 24, copy: "Front-line medical role after finishing medical school." },
  { title: "Doctor", salary: 140000, education: "Graduate", requiredTrack: "medicine", minAge: 24, copy: "Medical career requiring a finished medical degree." },
  { title: "Anesthesiologist", salary: 228000, education: "Graduate", requiredTrack: "medicine", minAge: 28, copy: "Specialist medical role with excellent pay." },
  { title: "Surgeon", salary: 255000, education: "Graduate", requiredTrack: "medicine", minAge: 27, copy: "Very high-paying specialist role requiring completed medical training." },
  { title: "Founder", salary: 50000, education: "None", minAge: 18, copy: "Risky self-made route with unstable income." }
];

const educationTracks = [
  { key: "finance", name: "Finance Degree", level: "College", requiredSmarts: 56, durationYears: 4, tuition: 18000, salaryBoost: 12000, copy: "Strong fit for markets, analyst roles, and capital-heavy careers." },
  { key: "software", name: "Software Engineering Degree", level: "College", requiredSmarts: 66, durationYears: 4, tuition: 20000, salaryBoost: 15000, copy: "Harder path with bigger upside for product and tech careers." },
  { key: "business", name: "Business Degree", level: "College", requiredSmarts: 52, durationYears: 3, tuition: 16000, salaryBoost: 10000, copy: "General management route with broad career flexibility." },
  { key: "economics", name: "Economics Degree", level: "College", requiredSmarts: 61, durationYears: 4, tuition: 19000, salaryBoost: 13000, copy: "Macro-heavy degree for data, policy, and market work." },
  { key: "medicine", name: "Medical Degree", level: "Graduate", requiredSmarts: 82, durationYears: 6, tuition: 54000, salaryBoost: 28000, copy: "Long and expensive, but it unlocks the top medical path." },
  { key: "law", name: "Law Degree", level: "Graduate", requiredSmarts: 76, durationYears: 5, tuition: 42000, salaryBoost: 22000, copy: "High reading load, expensive tuition, and strong long-term earnings." }
];

const educationRanks = {
  "None": 0,
  "High School": 1,
  College: 2,
  Graduate: 3
};

const markets = [
  { key: "sp500", name: "S&P 500 ETF", baseReturn: 0.08, volatility: 0.12, startingPrice: 120 },
  { key: "mcdonalds", name: "Burger Barn", baseReturn: 0.09, volatility: 0.13, startingPrice: 96 },
  { key: "kfc", name: "Crispy Coop", baseReturn: 0.085, volatility: 0.14, startingPrice: 88 },
  { key: "cocacola", name: "Bubbla", baseReturn: 0.07, volatility: 0.09, startingPrice: 82 },
  { key: "apple", name: "Pear Systems", baseReturn: 0.12, volatility: 0.2, startingPrice: 110 },
  { key: "microsoft", name: "Macrohard", baseReturn: 0.11, volatility: 0.18, startingPrice: 118 },
  { key: "nvidia", name: "NovaChip", baseReturn: 0.18, volatility: 0.34, startingPrice: 74 },
  { key: "amazon", name: "ParcelPeak", baseReturn: 0.13, volatility: 0.24, startingPrice: 102 },
  { key: "tesla", name: "Volt Velocity", baseReturn: 0.16, volatility: 0.36, startingPrice: 68 },
  { key: "netflix", name: "StreamForge", baseReturn: 0.12, volatility: 0.26, startingPrice: 84 },
  { key: "disney", name: "WonderWorld", baseReturn: 0.09, volatility: 0.18, startingPrice: 79 },
  { key: "costco", name: "Bulk Beacon", baseReturn: 0.1, volatility: 0.14, startingPrice: 108 },
  { key: "walmart", name: "ValueHub", baseReturn: 0.075, volatility: 0.1, startingPrice: 92 },
  { key: "bitcoin", name: "Bitcoin", baseReturn: 0.2, volatility: 0.52, startingPrice: 44 },
  { key: "ethereum", name: "Ethereum", baseReturn: 0.19, volatility: 0.5, startingPrice: 36 },
  { key: "gold", name: "Gold ETF", baseReturn: 0.06, volatility: 0.08, startingPrice: 86 },
  { key: "bonds", name: "Treasury Bonds", baseReturn: 0.04, volatility: 0.04, startingPrice: 60 },
  { key: "reit", name: "REIT Basket", baseReturn: 0.09, volatility: 0.1, startingPrice: 150 },
  { key: "emergingMarkets", name: "Emerging Markets ETF", baseReturn: 0.11, volatility: 0.2, startingPrice: 77 }
];

const mallItems = [
  { key: "toiletPaper", name: "Toilet Paper", category: "Toiletries", price: 1.25, essential: true, unit: "roll", stockMin: 40, stockMax: 120 },
  { key: "paperTowels", name: "Paper Towels", category: "Household", price: 2.75, essential: false, unit: "roll", stockMin: 24, stockMax: 80 },
  { key: "soap", name: "Soap", category: "Toiletries", price: 2.8, essential: true, unit: "bar", stockMin: 20, stockMax: 80 },
  { key: "toothpaste", name: "Toothpaste", category: "Toiletries", price: 3.5, essential: true, unit: "tube", stockMin: 10, stockMax: 30 },
  { key: "shampoo", name: "Shampoo", category: "Toiletries", price: 6.5, essential: true, unit: "bottle", stockMin: 10, stockMax: 24 },
  { key: "coldMedicine", name: "Cold Medicine", category: "Health", price: 8.5, essential: false, unit: "box", stockMin: 10, stockMax: 24 },
  { key: "deodorant", name: "Deodorant", category: "Toiletries", price: 5.5, essential: false, unit: "stick", stockMin: 12, stockMax: 30 },
  { key: "laundryDetergent", name: "Laundry Detergent", category: "Household", price: 9.5, essential: true, unit: "bottle", stockMin: 12, stockMax: 24 },
  { key: "dishSoap", name: "Dish Soap", category: "Household", price: 4.2, essential: false, unit: "bottle", stockMin: 12, stockMax: 28 },
  { key: "trashBags", name: "Trash Bags", category: "Household", price: 8, essential: false, unit: "box", stockMin: 10, stockMax: 24 },
  { key: "cleaningSpray", name: "Cleaning Spray", category: "Household", price: 5.75, essential: false, unit: "bottle", stockMin: 10, stockMax: 24 },
  { key: "bread", name: "Loaf of Bread", category: "Food", price: 3.5, essential: true, unit: "loaf", stockMin: 18, stockMax: 42 },
  { key: "beans", name: "Can of Beans", category: "Food", price: 1.8, essential: true, unit: "can", stockMin: 40, stockMax: 120 },
  { key: "milk", name: "Bottle of Milk", category: "Food", price: 4.2, essential: true, unit: "bottle", stockMin: 18, stockMax: 44 },
  { key: "eggs", name: "Carton of Eggs", category: "Food", price: 5.8, essential: true, unit: "carton", stockMin: 18, stockMax: 40 },
  { key: "rice", name: "Bag of Rice", category: "Food", price: 6.5, essential: false, unit: "bag", stockMin: 14, stockMax: 32 },
  { key: "pasta", name: "Pasta Pack", category: "Food", price: 2.2, essential: false, unit: "pack", stockMin: 20, stockMax: 60 },
  { key: "chicken", name: "Chicken Breast Pack", category: "Food", price: 11.5, essential: false, unit: "pack", stockMin: 12, stockMax: 26 },
  { key: "apples", name: "Bag of Apples", category: "Food", price: 5.5, essential: false, unit: "bag", stockMin: 14, stockMax: 30 },
  { key: "cheese", name: "Block of Cheese", category: "Food", price: 6.8, essential: false, unit: "block", stockMin: 12, stockMax: 28 },
  { key: "frozenPizza", name: "Frozen Pizza", category: "Food", price: 8.5, essential: false, unit: "pizza", stockMin: 10, stockMax: 28 },
  { key: "snacks", name: "Snacks", category: "Food", price: 3.25, essential: false, unit: "pack", stockMin: 20, stockMax: 90 },
  { key: "iceCream", name: "Ice Cream Tub", category: "Food", price: 7.5, essential: false, unit: "tub", stockMin: 8, stockMax: 20 },
  { key: "soda", name: "Soda", category: "Drinks", price: 2.2, essential: false, unit: "bottle", stockMin: 30, stockMax: 100 },
  { key: "coffee", name: "Coffee Beans", category: "Drinks", price: 12, essential: false, unit: "bag", stockMin: 10, stockMax: 30 },
  { key: "bottledWater", name: "Bottled Water Pack", category: "Drinks", price: 6, essential: false, unit: "pack", stockMin: 12, stockMax: 28 },
  { key: "wine", name: "Wine", category: "Drinks", price: 16, essential: false, unit: "bottle", stockMin: 8, stockMax: 20, adultOnly: true },
  { key: "catFood", name: "Cat Food", category: "Pet Care", price: 9, essential: false, unit: "bag", stockMin: 8, stockMax: 18 },
  { key: "dogFood", name: "Dog Food", category: "Pet Care", price: 18, essential: false, unit: "bag", stockMin: 8, stockMax: 18 },
  { key: "reptileFood", name: "Reptile Food", category: "Pet Care", price: 7, essential: false, unit: "pack", stockMin: 8, stockMax: 20 },
  { key: "smallPetFood", name: "Small Pet Food", category: "Pet Care", price: 11, essential: false, unit: "bag", stockMin: 8, stockMax: 18 },
  { key: "candles", name: "Candles", category: "Home", price: 7, essential: false, unit: "candle", stockMin: 8, stockMax: 20 },
  { key: "batteries", name: "Batteries", category: "Home", price: 9.5, essential: false, unit: "pack", stockMin: 8, stockMax: 20 },
  { key: "socks", name: "Socks", category: "Clothing", price: 10, essential: false, unit: "pair", stockMin: 8, stockMax: 20 },
  { key: "videoGames", name: "Video Games", category: "Entertainment", price: 60, essential: false, unit: "game", stockMin: 4, stockMax: 12 }
];

const lifestyleProfiles = [
  {
    key: "frugal",
    label: "Frugal",
    weeklyNeeds: {
      toiletPaper: 1.5,
      bread: 1,
      beans: 3,
      milk: 1,
      eggs: 0.5,
      soap: 0.18,
      toothpaste: 0.1,
      laundryDetergent: 0.08,
      shampoo: 0.1
    }
  },
  {
    key: "standard",
    label: "Standard",
    weeklyNeeds: {
      toiletPaper: 2,
      bread: 1.5,
      beans: 4,
      milk: 1.5,
      eggs: 1,
      soap: 0.22,
      toothpaste: 0.12,
      laundryDetergent: 0.1,
      shampoo: 0.12
    }
  },
  {
    key: "comfort",
    label: "Comfort",
    weeklyNeeds: {
      toiletPaper: 2.5,
      bread: 2,
      beans: 5,
      milk: 2,
      eggs: 1.2,
      soap: 0.28,
      toothpaste: 0.14,
      laundryDetergent: 0.12,
      shampoo: 0.14
    }
  }
];

const petCatalog = [
  { key: "persian", name: "Persian", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 260, annualCost: 980, weeklyFood: 0.45, healthBonus: 0.05, trait: "Calm indoor cat" },
  { key: "siamese", name: "Siamese", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 240, annualCost: 940, weeklyFood: 0.48, healthBonus: 0.05, trait: "Social and loud" },
  { key: "maineCoon", name: "Maine Coon", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 320, annualCost: 1080, weeklyFood: 0.6, healthBonus: 0.06, trait: "Large and friendly" },
  { key: "ragdoll", name: "Ragdoll", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 300, annualCost: 1040, weeklyFood: 0.56, healthBonus: 0.06, trait: "Laid-back lap cat" },
  { key: "bengal", name: "Bengal", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 360, annualCost: 1120, weeklyFood: 0.62, healthBonus: 0.06, trait: "Athletic and curious" },
  { key: "scottishFold", name: "Scottish Fold", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 310, annualCost: 1010, weeklyFood: 0.52, healthBonus: 0.05, trait: "Sweet and quiet" },
  { key: "sphynx", name: "Sphynx", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 340, annualCost: 1090, weeklyFood: 0.55, healthBonus: 0.05, trait: "Hairless and clingy" },
  { key: "britishShorthair", name: "British Shorthair", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 295, annualCost: 990, weeklyFood: 0.5, healthBonus: 0.05, trait: "Dense coat, easygoing" },
  { key: "labrador", name: "Labrador", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 520, annualCost: 1760, weeklyFood: 0.9, healthBonus: 0.08, trait: "Easygoing family dog" },
  { key: "shiba", name: "Shiba Inu", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 610, annualCost: 1640, weeklyFood: 0.78, healthBonus: 0.08, trait: "Independent and alert" },
  { key: "borderCollie", name: "Border Collie", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 560, annualCost: 1820, weeklyFood: 0.95, healthBonus: 0.09, trait: "Very smart, high energy" },
  { key: "goldenRetriever", name: "Golden Retriever", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 590, annualCost: 1840, weeklyFood: 0.96, healthBonus: 0.09, trait: "Friendly and patient" },
  { key: "corgi", name: "Corgi", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 580, annualCost: 1660, weeklyFood: 0.74, healthBonus: 0.08, trait: "Short, bold, and playful" },
  { key: "samoyed", name: "Samoyed", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 670, annualCost: 1920, weeklyFood: 1, healthBonus: 0.09, trait: "Fluffy and energetic" },
  { key: "dachshund", name: "Dachshund", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 500, annualCost: 1540, weeklyFood: 0.68, healthBonus: 0.07, trait: "Small but stubborn" },
  { key: "poodle", name: "Poodle", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 620, annualCost: 1710, weeklyFood: 0.82, healthBonus: 0.08, trait: "Smart and trainable" },
  { key: "gecko", name: "Leopard Gecko", species: "Lizard", source: "rescueCenter", foodKey: "reptileFood", adoptionCost: 90, annualCost: 420, weeklyFood: 0.18, healthBonus: 0.03, trait: "Quiet and low space" },
  { key: "turtle", name: "Red-Eared Slider", species: "Turtle", source: "rescueCenter", foodKey: "reptileFood", adoptionCost: 110, annualCost: 460, weeklyFood: 0.2, healthBonus: 0.03, trait: "Slow and low maintenance" },
  { key: "rabbit", name: "Mini Lop", species: "Rabbit", source: "rescueCenter", foodKey: "smallPetFood", adoptionCost: 140, annualCost: 620, weeklyFood: 0.35, healthBonus: 0.04, trait: "Gentle but messy" },
  { key: "iguana", name: "Green Iguana", species: "Lizard", source: "rescueCenter", foodKey: "reptileFood", adoptionCost: 120, annualCost: 520, weeklyFood: 0.24, healthBonus: 0.03, trait: "Needs warmth and calm" },
  { key: "beardedDragon", name: "Bearded Dragon", species: "Lizard", source: "rescueCenter", foodKey: "reptileFood", adoptionCost: 135, annualCost: 540, weeklyFood: 0.25, healthBonus: 0.03, trait: "Popular and docile" },
  { key: "cornSnake", name: "Corn Snake", species: "Snake", source: "rescueCenter", foodKey: "reptileFood", adoptionCost: 95, annualCost: 410, weeklyFood: 0.12, healthBonus: 0.02, trait: "Low-noise enclosure pet" },
  { key: "hamster", name: "Syrian Hamster", species: "Hamster", source: "rescueCenter", foodKey: "smallPetFood", adoptionCost: 55, annualCost: 260, weeklyFood: 0.14, healthBonus: 0.02, trait: "Tiny and nocturnal" },
  { key: "guineaPig", name: "Guinea Pig", species: "Guinea Pig", source: "rescueCenter", foodKey: "smallPetFood", adoptionCost: 85, annualCost: 340, weeklyFood: 0.22, healthBonus: 0.03, trait: "Social and vocal" },
  { key: "ferret", name: "Ferret", species: "Ferret", source: "rescueCenter", foodKey: "smallPetFood", adoptionCost: 150, annualCost: 690, weeklyFood: 0.3, healthBonus: 0.04, trait: "Curious and mischievous" },
  { key: "parakeet", name: "Parakeet", species: "Bird", source: "rescueCenter", foodKey: "smallPetFood", adoptionCost: 70, annualCost: 290, weeklyFood: 0.12, healthBonus: 0.02, trait: "Bright and chirpy" },
  { key: "cockatiel", name: "Cockatiel", species: "Bird", source: "rescueCenter", foodKey: "smallPetFood", adoptionCost: 115, annualCost: 430, weeklyFood: 0.16, healthBonus: 0.03, trait: "Friendly small parrot" }
  ,
  { key: "norwegianForest", name: "Norwegian Forest", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 345, annualCost: 1100, weeklyFood: 0.58, healthBonus: 0.06, trait: "Cold-weather climber" },
  { key: "abyssinian", name: "Abyssinian", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 285, annualCost: 970, weeklyFood: 0.49, healthBonus: 0.05, trait: "Agile and curious" },
  { key: "orientalShorthair", name: "Oriental Shorthair", species: "Cat", source: "catBreeder", foodKey: "catFood", adoptionCost: 305, annualCost: 1020, weeklyFood: 0.51, healthBonus: 0.05, trait: "Talkative and sleek" },
  { key: "akita", name: "Akita", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 690, annualCost: 1980, weeklyFood: 1.02, healthBonus: 0.09, trait: "Loyal and imposing" },
  { key: "whippet", name: "Whippet", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 540, annualCost: 1590, weeklyFood: 0.72, healthBonus: 0.07, trait: "Fast and quiet" },
  { key: "bernese", name: "Bernese Mountain Dog", species: "Dog", source: "dogBreeder", foodKey: "dogFood", adoptionCost: 720, annualCost: 2140, weeklyFood: 1.08, healthBonus: 0.09, trait: "Huge and affectionate" },
  { key: "chinchilla", name: "Chinchilla", species: "Chinchilla", source: "rescueCenter", foodKey: "smallPetFood", adoptionCost: 125, annualCost: 410, weeklyFood: 0.18, healthBonus: 0.03, trait: "Soft, quiet jumper" },
  { key: "hedgehog", name: "Hedgehog", species: "Hedgehog", source: "rescueCenter", foodKey: "smallPetFood", adoptionCost: 95, annualCost: 330, weeklyFood: 0.13, healthBonus: 0.02, trait: "Small and shy" },
  { key: "axolotl", name: "Axolotl", species: "Axolotl", source: "rescueCenter", foodKey: "reptileFood", adoptionCost: 105, annualCost: 360, weeklyFood: 0.11, healthBonus: 0.02, trait: "Aquatic and unusual" },
  { key: "canary", name: "Canary", species: "Bird", source: "rescueCenter", foodKey: "smallPetFood", adoptionCost: 65, annualCost: 240, weeklyFood: 0.09, healthBonus: 0.02, trait: "Bright songbird" }
];

const el = {
  name: document.querySelector("#name"),
  age: document.querySelector("#age"),
  career: document.querySelector("#career"),
  careerModal: document.querySelector("#career-modal"),
  careerModalClose: document.querySelector("#career-modal-close"),
  careerModalSummary: document.querySelector("#career-modal-summary"),
  careerOptions: document.querySelector("#career-options"),
  education: document.querySelector("#education"),
  health: document.querySelector("#health"),
  healthFill: document.querySelector("#health-fill"),
  smarts: document.querySelector("#smarts"),
  smartsFill: document.querySelector("#smarts-fill"),
  risk: document.querySelector("#risk"),
  pets: document.querySelector("#pets"),
  netWorth: document.querySelector("#net-worth"),
  cash: document.querySelector("#cash"),
  investments: document.querySelector("#investments"),
  property: document.querySelector("#property"),
  debt: document.querySelector("#debt"),
  salary: document.querySelector("#salary"),
  expenses: document.querySelector("#expenses"),
  passiveIncome: document.querySelector("#passive-income"),
  returns: document.querySelector("#returns"),
  yearlySummary: document.querySelector("#yearly-summary"),
  netWorthTrend: document.querySelector("#net-worth-trend"),
  marketBadge: document.querySelector("#market-badge"),
  decisionEmpty: document.querySelector("#decision-empty"),
  decisionCard: document.querySelector("#decision-card"),
  decisionTitle: document.querySelector("#decision-title"),
  decisionBody: document.querySelector("#decision-body"),
  decisionOptions: document.querySelector("#decision-options"),
  petStatus: document.querySelector("#pet-status"),
  petActions: document.querySelector("#pet-actions"),
  shoppingWidget: document.querySelector("#shopping-widget"),
  shoppingToggle: document.querySelector("#shopping-toggle"),
  shoppingDrawer: document.querySelector("#shopping-drawer"),
  shoppingBadge: document.querySelector("#shopping-badge"),
  educationModal: document.querySelector("#education-modal"),
  educationModalClose: document.querySelector("#education-modal-close"),
  educationModalSummary: document.querySelector("#education-modal-summary"),
  educationHistory: document.querySelector("#education-history"),
  educationOptions: document.querySelector("#education-options"),
  needsStatus: document.querySelector("#needs-status"),
  needsList: document.querySelector("#needs-list"),
  inventoryList: document.querySelector("#inventory-list"),
  marketSellAll: document.querySelector("#market-sell-all"),
  marketList: document.querySelector("#market-list"),
  tradeList: document.querySelector("#trade-list"),
  mallBuyAll: document.querySelector("#mall-buy-all"),
  mallList: document.querySelector("#mall-list"),
  gamblingStake: document.querySelector("#gambling-stake"),
  coinFlip: document.querySelector("#coin-flip"),
  slotsSpin: document.querySelector("#slots-spin"),
  highRoller: document.querySelector("#high-roller"),
  coinflipModal: document.querySelector("#coinflip-modal"),
  coinflipModalClose: document.querySelector("#coinflip-modal-close"),
  coinflipStatus: document.querySelector("#coinflip-status"),
  coinflipCard: document.querySelector(".coinflip-modal-card"),
  coinflipCoin: document.querySelector("#coinflip-coin"),
  coinflipHeads: document.querySelector("#coinflip-heads"),
  coinflipTails: document.querySelector("#coinflip-tails"),
  libraryStatus: document.querySelector("#library-status"),
  libraryActions: document.querySelector("#library-actions"),
  bankStatus: document.querySelector("#bank-status"),
  bankOffers: document.querySelector("#bank-offers"),
  gamblingResult: document.querySelector("#gambling-result"),
  gamblingProfit: document.querySelector("#gambling-profit"),
  log: document.querySelector("#log"),
  advanceWeek: document.querySelector("#advance-week"),
  advanceTwoWeeks: document.querySelector("#advance-two-weeks"),
  advanceMonth: document.querySelector("#advance-month"),
  advanceYear: document.querySelector("#advance-year"),
  newLife: document.querySelector("#new-life")
};

const accordionPanels = Array.from(document.querySelectorAll("[data-accordion-panel]"));

let state;
let careerModalOpen = false;
let educationModalOpen = false;
let coinflipModalOpen = false;
let coinflipInFlight = false;

function setCoinflipButtonsDisabled(disabled) {
  el.coinflipHeads.disabled = disabled;
  el.coinflipTails.disabled = disabled;
}

function openCoinflipModal() {
  coinflipModalOpen = true;
  coinflipInFlight = false;
  el.coinflipStatus.textContent = "Choose heads or tails.";
  el.coinflipCoin.classList.remove("flipping");
  el.coinflipCoin.dataset.face = "heads";
  el.coinflipCard.classList.remove("coinflip-pop");
  setCoinflipButtonsDisabled(false);
  renderCoinflipModal();
  window.requestAnimationFrame(() => {
    el.coinflipCard.classList.add("coinflip-pop");
  });
}

function closeCoinflipModal() {
  if (coinflipInFlight) {
    return;
  }
  coinflipModalOpen = false;
  el.coinflipCard.classList.remove("coinflip-pop");
  renderCoinflipModal();
}

function renderCoinflipModal() {
  el.coinflipModal.classList.toggle("hidden", !coinflipModalOpen);
  el.coinflipModal.setAttribute("aria-hidden", coinflipModalOpen ? "false" : "true");
}

function gamblingBlockedReason(stake) {
  if (state.age < 18) {
    return "You must be 18 or older to gamble.";
  }
  if (state.pendingDecision) {
    return "Resolve the active life decision before gambling.";
  }
  if (!Number.isFinite(stake) || stake <= 0) {
    return "Enter a valid gambling amount above $0.";
  }
  if (state.cash < stake) {
    return `You do not have enough cash to risk ${money(stake)}.`;
  }
  return null;
}

function applyGambleNet(net) {
  const message = net >= 0
    ? `You made ${money(net)} gambling.`
    : `You lost ${money(Math.abs(net))} gambling.`;

  state.cash += net;
  state.gamblingProfit += net;
  state.lastGambleResult = message;
  state.health = clamp(state.health + (net > 0 ? 1 : -2), 0, 100);
  addLog("Gambling", message);
  render();
  persist();
}

function resolveCoinflipChoice(choice) {
  const stake = Math.floor(Number.parseFloat(el.gamblingStake.value));
  const blockedReason = gamblingBlockedReason(stake);
  if (blockedReason) {
    addLog("Gambling Blocked", blockedReason);
    closeCoinflipModal();
    render();
    return;
  }

  coinflipInFlight = true;
  setCoinflipButtonsDisabled(true);
  el.coinflipStatus.textContent = `Flipping for ${capitalize(choice)}...`;
  const result = Math.random() < 0.48 ? "heads" : "tails";
  el.coinflipCoin.dataset.face = result;
  void el.coinflipCoin.offsetWidth;
  el.coinflipCoin.classList.add("flipping");

  window.setTimeout(() => {
    el.coinflipCoin.classList.remove("flipping");
    const won = choice === result;
    el.coinflipStatus.textContent = `${capitalize(result)}. ${won ? "You won." : "You lost."}`;
    coinflipInFlight = false;
    window.setTimeout(() => {
      coinflipModalOpen = false;
      el.coinflipCard.classList.remove("coinflip-pop");
      applyGambleNet(won ? stake : -stake);
      renderCoinflipModal();
    }, 2400);
  }, 1450);
}

function setAccordionOpen(panelToOpen) {
  for (const panel of accordionPanels) {
    const body = panel.querySelector(".accordion-body");
    const hint = panel.querySelector("[data-accordion-toggle] .mono");
    const isOpen = panel === panelToOpen;
    panel.dataset.open = isOpen ? "true" : "false";
    body.classList.toggle("hidden", !isOpen);
    if (hint) {
      hint.textContent = isOpen ? "Tap to close" : "Tap to expand";
    }
  }
}

function toggleAccordion(panel) {
  const isOpen = panel.dataset.open === "true";
  setAccordionOpen(isOpen ? null : panel);
}

function createEducationHistoryEntry(label, level, startAge) {
  return { label, level, startAge, endAge: null };
}

function inferEducationLevel(label) {
  if (label === "Graduate") {
    return "Graduate";
  }
  if (label === "College" || /degree/i.test(label)) {
    return /medical|law/i.test(label) ? "Graduate" : "College";
  }
  if (label === "High School" || label === "High School Graduate") {
    return "High School";
  }
  return "None";
}

function setEducationStage(state, label, level = inferEducationLevel(label), startAge = state.age) {
  if (state.education === label && state.educationLevel === level) {
    return;
  }

  const previous = state.educationHistory[state.educationHistory.length - 1];
  if (previous && previous.endAge === null) {
    previous.endAge = startAge;
  }

  state.education = label;
  state.educationLevel = level;
  state.educationHistory.push(createEducationHistoryEntry(label, level, startAge));
}

function educationRank(level) {
  return educationRanks[level] || 0;
}

function hasEducationLevel(state, level) {
  return educationRank(state.educationLevel) >= educationRank(level);
}

function getEducationTrack(trackKey) {
  return educationTracks.find((track) => track.key === trackKey) || null;
}

function eligibleEducationTracks(state) {
  if (state.age < 18 || state.universityProgram || state.educationLevel !== "High School") {
    return [];
  }
  return educationTracks.filter((track) => state.smarts >= track.requiredSmarts);
}

function currentEducationStatus(state) {
  if (state.universityProgram) {
    const track = getEducationTrack(state.universityProgram);
    const yearsLeft = Math.max(0, state.universityGraduationAge - state.age);
    return `${track.name} in progress. ${yearsLeft} year${yearsLeft === 1 ? "" : "s"} remaining.`;
  }
  if (state.educationLevel === "High School" && state.age >= 18) {
    const unlocked = eligibleEducationTracks(state).length;
    if (unlocked > 0) {
      return `High school finished. ${unlocked} university option${unlocked === 1 ? " is" : "s are"} open based on your smarts.`;
    }
    return "High school finished. Your smarts are not high enough yet for the available university tracks.";
  }
  return `Current education: ${state.education}.`;
}

function getCompletedEducationLevel(state) {
  if (state.universityProgram) {
    return "High School";
  }
  if (state.education === "High School Graduate") {
    return "High School";
  }
  if (educationTracks.some((track) => track.name === state.education)) {
    return inferEducationLevel(state.education);
  }
  return "None";
}

function getCompletedEducationTrackKey(state) {
  const completedTrack = educationTracks.find((track) => track.name === state.education);
  return completedTrack ? completedTrack.key : null;
}

function careerMeetsEducationRequirement(state, requiredLevel) {
  return educationRank(getCompletedEducationLevel(state)) >= educationRank(requiredLevel);
}

function getCareerAvailability(state, career) {
  if (state.age < career.minAge) {
    return {
      available: false,
      reason: `Available from age ${career.minAge}.`
    };
  }
  if (!careerMeetsEducationRequirement(state, career.education)) {
    return {
      available: false,
      reason: `Needs completed ${career.education === "None" ? "basic schooling" : career.education.toLowerCase()} education.`
    };
  }
  if (career.requiredTrack && getCompletedEducationTrackKey(state) !== career.requiredTrack) {
    const requiredTrack = getEducationTrack(career.requiredTrack);
    return {
      available: false,
      reason: `Needs completed ${requiredTrack ? requiredTrack.name : career.requiredTrack}.`
    };
  }
  return {
    available: true,
    reason: career.teen ? "Teen job" : "Career track"
  };
}

function availableCareers(state) {
  return careers.filter((career) => getCareerAvailability(state, career).available);
}

function careerStatusSummary(state) {
  if (state.age < 13) {
    return "You are too young to work yet. Teen jobs unlock at age 13.";
  }
  const unlocked = availableCareers(state);
  if (!unlocked.length) {
    return "No jobs are unlocked right now with your completed education.";
  }
  return `${unlocked.length} job${unlocked.length === 1 ? "" : "s"} available right now based on your age and completed education.`;
}

function openCareerModal() {
  careerModalOpen = true;
  renderCareerModal();
}

function closeCareerModal() {
  careerModalOpen = false;
  renderCareerModal();
}

function openEducationModal() {
  educationModalOpen = true;
  renderEducationModal();
}

function closeEducationModal() {
  educationModalOpen = false;
  renderEducationModal();
}

function createState() {
  const firstNames = ["Alex", "Jordan", "Taylor", "Morgan", "Casey", "Riley", "Avery", "Cameron"];
  const lastNames = ["Stone", "Vale", "Mercer", "Cross", "Rowe", "Quinn", "Hart", "Sloan"];
  const riskProfile = pick(["Low", "Balanced", "High"]);
  const parentsPayCollege = Math.random() < 0.42;
  const kindergartenRoll = randomInt(1, 6);
  const allowanceStartAge = randomInt(8, 13);
  const weeklyAllowance = randomInt(4, 22);

  return {
    name: `${pick(firstNames)} ${pick(lastNames)}`,
    age: 0,
    weekOfYear: 0,
    totalWeeks: 0,
    health: randomInt(78, 98),
    smarts: randomInt(44, 72),
    risk: riskProfile,
    education: "None",
    educationLevel: "None",
    educationProgress: 0,
    parentsPayCollege,
    kindergartenRoll,
    needsKindergarten: kindergartenRoll >= 4,
    kindergartenResolved: false,
    adulthoodStarted: false,
    kickedOut: false,
    lifestyleProfile: pick(lifestyleProfiles).key,
    allowanceStartAge,
    weeklyAllowance,
    cash: 0,
    salary: 0,
    debt: 0,
    debtRate: 0.06,
    lifestyle: 1,
    career: "Child",
    propertyUnits: 0,
    yearlyReturns: 0,
    passiveIncome: 0,
    expenses: 0,
    careerMomentum: 0,
    marketCycle: "stable",
    markets: Object.fromEntries(markets.map((market) => [market.key, {
      ...market,
      expected: market.baseReturn,
      price: market.startingPrice,
      momentum: randomRange(-0.015, 0.015)
    }])),
    marketHistory: Object.fromEntries(markets.map((market) => [market.key, [market.startingPrice]])),
    selectedMarket: null,
    selectedMarketSection: null,
    portfolio: createEmptyPortfolio(),
    inventory: createEmptyInventory(),
    mallStock: createMallStock(),
    petListings: createPetListings(),
    pendingDecision: null,
    gamblingProfit: 0,
    pets: [],
    lastPetRequestWeek: -52,
    worldStressWeeks: 0,
    universityProgram: null,
    universityGraduationAge: null,
    bankOffers: [],
    lastGambleResult: "No bets yet",
    lastNetWorth: 0,
    educationHistory: [createEducationHistoryEntry("None", "None", 0)],
    history: []
  };
}

function canUseBank(state) {
  return shoppingRequired(state);
}

function marketLoanRateBase(state) {
  if (state.marketCycle === "bull") {
    return randomRange(0.045, 0.095);
  }
  if (state.marketCycle === "bear") {
    return randomRange(0.11, 0.22);
  }
  return randomRange(0.07, 0.14);
}

function refreshBankOffers(state) {
  const baseCapacity = Math.max(
    2500,
    Math.min(
      60000,
      4000 + Math.max(0, state.salary * 0.45) + Math.max(0, -state.cash) * 1.2 + state.age * 120
    )
  );
  const tiers = [0.35, 0.7, 1.15];
  state.bankOffers = tiers.map((multiplier, index) => {
    const amount = Math.round((baseCapacity * multiplier) / 100) * 100;
    const riskPremium = index * randomRange(0.006, 0.018);
    return {
      id: `loan-${state.totalWeeks}-${index}`,
      amount,
      rate: clamp(marketLoanRateBase(state) + riskPremium, 0.04, 0.28)
    };
  });
}

function takeBankLoan(state, offerId) {
  if (!canUseBank(state)) {
    return false;
  }
  const offer = (state.bankOffers || []).find((entry) => entry.id === offerId);
  if (!offer) {
    return false;
  }

  const previousDebt = state.debt;
  state.cash += offer.amount;
  state.debt += offer.amount;
  state.debtRate = previousDebt > 0
    ? ((previousDebt * state.debtRate) + (offer.amount * offer.rate)) / state.debt
    : offer.rate;
  addLog("Bank Loan", `You took a ${money(offer.amount)} loan at ${percent(offer.rate)} interest.`);
  refreshBankOffers(state);
  return true;
}

function advanceTime(weeks) {
  if (state.health <= 0) {
    addLog("Game Over", "Your run is over. Start a new life to play again.");
    render();
    return;
  }

  if (state.pendingDecision) {
    addLog("Decision Waiting", "Resolve the active decision before advancing time.");
    render();
    return;
  }

  const missingNeeds = getMissingNeedsForWeeks(state, weeks);
  if (shoppingRequired(state) && missingNeeds.length > 0) {
    addLog("Shopping Blocked", `You do not have enough essentials for the next ${weeks} week${weeks === 1 ? "" : "s"}.`);
    render();
    return;
  }

  let stepReturns = 0;
  let stepPassive = 0;
  let processedWeeks = 0;

  for (let i = 0; i < weeks; i += 1) {
    if (state.health <= 0 || state.pendingDecision || state.age >= 65 || netWorth(state) >= 10000000) {
      break;
    }

    if (state.totalWeeks % 13 === 0) {
      updateMarketCycle(state);
      refreshBankOffers(state);
    }
    restockMall(state);
    if (state.totalWeeks % 26 === 0) {
      refreshPetListings(state);
    }

    if (shoppingRequired(state)) {
      startIndependentLiving(state);
      consumeWeeklyNeeds(state);
      state.cash += state.salary / WEEKS_PER_YEAR;
      state.cash -= state.expenses / WEEKS_PER_YEAR;
      handleDebt(state);
    } else {
      runChildhoodWeek(state);
    }

    const investmentReturn = applyInvestmentReturns(state);
    const passiveIncome = applyPassiveIncome(state);
    state.cash += passiveIncome;
    stepReturns += investmentReturn;
    stepPassive += passiveIncome;

    maybeCreateDecisionEvent(state, 1);
    if (!state.pendingDecision && state.age >= 18) {
      randomEvent(state, 1);
    }

    maybeKickOutEvent(state);

    state.health = clamp(
      state.health + weeklyHealthChange(state),
      0,
      100
    );
    if (state.worldStressWeeks > 0) {
      state.worldStressWeeks -= 1;
    }

    state.weekOfYear += 1;
    state.totalWeeks += 1;
    processedWeeks += 1;

    if (state.weekOfYear >= WEEKS_PER_YEAR) {
      state.weekOfYear = 0;
      state.age += 1;
      onBirthday(state);
    }
  }

  const currentNetWorth = netWorth(state);
  state.yearlyReturns = Math.round(stepReturns);
  state.passiveIncome = Math.round(stepPassive);

  if (state.cash < -25000 || currentNetWorth < -50000) {
    state.health = 0;
    addLog("Collapse", "Debt overwhelmed you. The run ended in financial ruin.");
  } else if (state.age >= 65) {
    addLog("Retirement", `You retired at ${formatAge(state)} with a final net worth of ${money(currentNetWorth)}.`);
  } else if (currentNetWorth >= 10000000) {
    addLog("Victory", "You became a decamillionaire. You won the capital game.");
  }

  state.lastNetWorth = currentNetWorth;
  render();
  persist();
}

function onBirthday(state) {
  resolveEducation(state);
  if (state.age >= 18) {
    startIndependentLiving(state);
    if (state.salary > 0) {
      const salaryGrowth = 1.02 + Math.random() * 0.05 + state.careerMomentum;
      state.salary = Math.round(state.salary * salaryGrowth);
    }
    state.expenses = annualExpenses(state);
  }
}

function resolveEducation(state) {
  if (state.age === 4 && !state.kindergartenResolved) {
    state.kindergartenResolved = true;
    if (state.needsKindergarten) {
      setEducationStage(state, "Kindergarten");
      addLog("Kindergarten", "You will be attending kindergarten this year.");
    } else {
      setEducationStage(state, "Home Childhood");
      addLog("Kindergarten", "You will not be attending kindergarten this year.");
    }
  }

  if (state.age === 5) {
    setEducationStage(state, "Primary School");
  } else if (state.age === 12) {
    setEducationStage(state, "Middle School");
  } else if (state.age === 14) {
    setEducationStage(state, "High School", "High School");
  }

  if (state.age === 18 && state.educationLevel === "High School") {
    setEducationStage(state, "High School Graduate", "High School");
    addLog("Education", "You finished high school. Tap Education to review university choices.");
  }

  if (state.universityProgram && state.universityGraduationAge !== null && state.age >= state.universityGraduationAge) {
    finishUniversityProgram(state);
  }
}

function runChildhoodWeek(state) {
  state.salary = 0;
  state.expenses = 0;
  if (state.age < 5) {
    setEducationStage(state, state.age === 0 ? "None" : "Early Childhood");
  }
  if (state.age >= state.allowanceStartAge) {
    state.cash += state.weeklyAllowance;
  }
}

function startIndependentLiving(state) {
  if (state.adulthoodStarted) {
    return;
  }
  state.adulthoodStarted = true;
  state.career = "Unemployed";
  state.salary = 0;
  state.expenses = annualExpenses(state);
  state.cash += randomInt(2000, 9000);
  seedStarterHouse(state);
  addLog("Independent Living", `${state.kickedOut ? "Your parents kicked you out early." : "You turned 18 and moved into your own place."} Weekly shopping now matters. Lifestyle: ${getLifestyleProfile(state).label}.`);
}

function annualExpenses(state) {
  const petCost = shoppingRequired(state)
    ? state.pets.reduce((sum, petKey) => sum + getPetType(petKey).annualCost, 0)
    : 0;
  return Math.round((12000 + state.age * 520 + state.salary * 0.18) * state.lifestyle + petCost);
}

function weeklyHealthChange(state) {
  const petBonus = state.pets.reduce((sum, petKey) => sum + getPetType(petKey).healthBonus, 0);
  const itemBonus = healthItemBonus(state);
  const marketMood = state.marketCycle === "bull" ? 0.28 : state.marketCycle === "bear" ? -0.32 : 0;
  const worldStress = state.worldStressWeeks > 0 ? -0.55 : 0;
  const happyMood = happyMoodBonus(state);
  if (state.age < 18 && !state.kickedOut) {
    return randomRange(-0.22, 0.24) + petBonus + itemBonus + marketMood * 0.4 + happyMood * 0.4 + worldStress * 0.35;
  }
  if (state.age < 18 && state.kickedOut) {
    return randomRange(-0.4, 0.2) + petBonus + itemBonus + marketMood * 0.5 + happyMood * 0.35 + worldStress * 0.55;
  }
  return randomRange(-0.75, 0.62)
    + (state.lifestyle > 1.1 ? 0.18 : 0)
    + petBonus
    + itemBonus
    + marketMood
    + happyMood
    + worldStress;
}

function pickCareer(state) {
  const options = availableCareers(state).filter((career) => state.age >= 18 || career.teen);
  if (!options.length) {
    return;
  }
  const selected = pick(options);
  state.career = selected.title;
  state.salary = Math.max(state.salary, selected.salary);
}

function takeCareer(state, title) {
  const career = careers.find((entry) => entry.title === title);
  if (!career) {
    return false;
  }
  const availability = getCareerAvailability(state, career);
  if (!availability.available) {
    return false;
  }
  state.career = career.title;
  state.salary = Math.max(state.salary, career.salary);
  addLog("Career", `You started working as a ${career.title.toLowerCase()}.`);
  return true;
}

function updateMarketCycle(state) {
  const roll = Math.random();
  if (roll < 0.2) {
    state.marketCycle = "bear";
  } else if (roll > 0.78) {
    state.marketCycle = "bull";
  } else {
    state.marketCycle = "stable";
  }

  for (const market of Object.values(state.markets)) {
    const cycleShift = state.marketCycle === "bull" ? 0.05 : state.marketCycle === "bear" ? -0.22 : -0.02;
    const idiosyncraticShift = randomRange(-market.volatility * 1.15, market.volatility * 0.75);
    market.expected = market.baseReturn + cycleShift + idiosyncraticShift;
    market.momentum = clamp(
      (market.momentum || 0) * randomRange(0.3, 0.76) + randomRange(-market.volatility * 0.06, market.volatility * 0.04),
      -market.volatility * 0.26,
      market.volatility * 0.18
    );
  }
}

function applyInvestmentReturns(state) {
  let total = 0;
  for (const market of markets) {
    const marketState = state.markets[market.key];
    marketState.momentum = clamp(
      (marketState.momentum || 0) * randomRange(0.68, 0.92) + randomRange(-market.volatility * 0.018, market.volatility * 0.012),
      -market.volatility * 0.28,
      market.volatility * 0.22
    );
    const baseWeeklyRate = marketState.expected / WEEKS_PER_YEAR;
    const weeklyNoise = randomRange(-market.volatility / 20, market.volatility / 24);
    let jumpShock = 0;
    if (Math.random() < 0.06) {
      jumpShock -= randomRange(market.volatility * 0.08, market.volatility * 0.4);
    }
    if (Math.random() < 0.02) {
      jumpShock += randomRange(market.volatility * 0.03, market.volatility * 0.18);
    }
    if (Math.random() < 0.012) {
      jumpShock -= randomRange(0.18, 0.65);
    }
    const weeklyRate = baseWeeklyRate + marketState.momentum + weeklyNoise + jumpShock;
    const oldPrice = marketState.price;
    marketState.price = Math.max(1, marketState.price * (1 + weeklyRate));
    const holding = state.portfolio[market.key];
    if (holding.shares) {
      total += holding.shares * (marketState.price - oldPrice);
    }
    state.marketHistory[market.key].push(marketState.price);
  }
  return total;
}

function applyPassiveIncome(state) {
  const rentYield = state.propertyUnits * randomInt(135, 230);
  const reitYield = holdingValue(state, "reit") * (0.025 / WEEKS_PER_YEAR);
  return rentYield + reitYield;
}

function handleDebt(state) {
  if (state.debt <= 0) {
    state.debtRate = 0.06;
    return;
  }
  const interest = state.debt * ((state.debtRate || 0.06) / WEEKS_PER_YEAR);
  const payment = Math.min(state.cash > 0 ? state.cash * 0.03 : 0, interest + 150);
  state.debt = Math.max(0, state.debt + interest - payment);
  if (state.debt === 0) {
    state.debtRate = 0.06;
  }
  state.cash -= payment;
}

function autoInvest(state) {
  const investable = Math.max(0, state.cash - 5000);
  if (investable <= 0) {
    return;
  }
  const weights = state.risk === "High"
    ? { sp500: 0.09, mcdonalds: 0.04, kfc: 0.03, cocacola: 0.03, apple: 0.08, microsoft: 0.08, nvidia: 0.1, amazon: 0.08, tesla: 0.06, netflix: 0.04, disney: 0.03, costco: 0.03, walmart: 0.02, bitcoin: 0.11, ethereum: 0.1, gold: 0.02, bonds: 0.03, reit: 0.05, emergingMarkets: 0.06 }
    : state.risk === "Low"
      ? { sp500: 0.18, mcdonalds: 0.06, kfc: 0.04, cocacola: 0.08, apple: 0.05, microsoft: 0.06, nvidia: 0.02, amazon: 0.03, tesla: 0.01, netflix: 0.01, disney: 0.03, costco: 0.04, walmart: 0.05, bitcoin: 0.01, ethereum: 0.01, gold: 0.09, bonds: 0.16, reit: 0.05, emergingMarkets: 0.03 }
      : { sp500: 0.16, mcdonalds: 0.05, kfc: 0.04, cocacola: 0.05, apple: 0.07, microsoft: 0.07, nvidia: 0.06, amazon: 0.06, tesla: 0.03, netflix: 0.03, disney: 0.04, costco: 0.04, walmart: 0.04, bitcoin: 0.05, ethereum: 0.04, gold: 0.05, bonds: 0.08, reit: 0.04, emergingMarkets: 0.04 };

  for (const [key, weight] of Object.entries(weights)) {
    buyShares(state, key, Math.floor((investable * weight) / state.markets[key].price), false);
  }
}

function autoRebalance(state) {
  const total = totalInvested(state);
  if (total <= 0) {
    return;
  }
  const weights = state.risk === "High"
    ? { sp500: 0.08, mcdonalds: 0.04, kfc: 0.03, cocacola: 0.03, apple: 0.08, microsoft: 0.08, nvidia: 0.11, amazon: 0.08, tesla: 0.07, netflix: 0.04, disney: 0.03, costco: 0.03, walmart: 0.02, bitcoin: 0.11, ethereum: 0.1, gold: 0.02, bonds: 0.03, reit: 0.04, emergingMarkets: 0.06 }
    : state.risk === "Low"
      ? { sp500: 0.18, mcdonalds: 0.06, kfc: 0.04, cocacola: 0.08, apple: 0.04, microsoft: 0.06, nvidia: 0.01, amazon: 0.03, tesla: 0.01, netflix: 0.01, disney: 0.03, costco: 0.04, walmart: 0.05, bitcoin: 0.01, ethereum: 0.01, gold: 0.1, bonds: 0.16, reit: 0.05, emergingMarkets: 0.03 }
      : { sp500: 0.15, mcdonalds: 0.05, kfc: 0.04, cocacola: 0.05, apple: 0.07, microsoft: 0.07, nvidia: 0.07, amazon: 0.06, tesla: 0.03, netflix: 0.03, disney: 0.04, costco: 0.04, walmart: 0.04, bitcoin: 0.05, ethereum: 0.04, gold: 0.05, bonds: 0.08, reit: 0.04, emergingMarkets: 0.04 };

  for (const [key, weight] of Object.entries(weights)) {
    const targetValue = total * weight;
    const price = state.markets[key].price;
    state.portfolio[key].shares = targetValue / price;
    state.portfolio[key].avgCost = price;
  }
}

function randomEvent(state, weeks = 1) {
  const roll = Math.random();
  const windfallChance = (0.12 / WEEKS_PER_YEAR) * weeks;
  const emergencyChance = (0.1 / WEEKS_PER_YEAR) * weeks;
  const promotionChance = (0.06 / WEEKS_PER_YEAR) * weeks;
  const burnoutChance = (0.05 / WEEKS_PER_YEAR) * weeks;
  const worldShockChance = (0.035 / WEEKS_PER_YEAR) * weeks;

  if (roll < windfallChance) {
    const surprise = randomInt(3000, 18000);
    state.cash += surprise;
    addLog("Windfall", `You received an unexpected cash gain of ${money(surprise)}.`);
  } else if (roll < windfallChance + emergencyChance) {
    const shock = randomInt(5000, 22000);
    state.cash -= shock;
    addLog("Emergency", `A financial emergency cost you ${money(shock)}.`);
  } else if (roll < windfallChance + emergencyChance + promotionChance && state.career !== "Founder") {
    state.salary = Math.round(state.salary * 1.18);
    state.expenses = annualExpenses(state);
    addLog("Promotion", "You landed a major promotion and materially increased your income.");
  } else if (roll < windfallChance + emergencyChance + promotionChance + burnoutChance) {
    state.health = clamp(state.health - 10, 0, 100);
    addLog("Burnout", "You hit burnout. Health dropped and your next weeks may get rougher.");
  } else if (roll < windfallChance + emergencyChance + promotionChance + burnoutChance + worldShockChance) {
    const shock = pick([
      "A bombing scare dominated the news and shook public mood.",
      "A war alert hit the markets and raised stress everywhere.",
      "A global crisis headline triggered panic across the country."
    ]);
    state.worldStressWeeks = randomInt(3, 8);
    state.health = clamp(state.health - randomInt(4, 10), 0, 100);
    addLog("World Event", shock);
  }
}

function maybeCreateDecisionEvent(state, weeks = 1) {
  if (state.pendingDecision) {
    return;
  }

  if (state.age >= 18 && Math.random() < (0.12 / WEEKS_PER_YEAR) * weeks) {
    const cost = randomInt(4000, 18000);
    setDecision({
      type: "familyEmergency",
      title: "Family Emergency",
      body: `A close family member needs ${money(cost)} for urgent help. Do you step in?`,
      payload: { cost },
      options: [
        { key: "pay", label: "Pay for it", copy: "Spend the cash, protect family ties, and take the financial hit." },
        { key: "ignore", label: "Ignore it", copy: "Keep your cash, but take a health hit from the fallout." }
      ]
    });
    return;
  }

  if (state.age >= 10 && state.age < 18 && Math.random() < (0.14 / WEEKS_PER_YEAR) * weeks) {
    setDecision({
      type: "studyTrack",
      title: "School Pressure",
      body: "Your teachers say this is a pivotal stretch. Do you push hard academically or coast?",
      options: [
        { key: "study", label: "Study Hard", copy: "Raise education progress, but lose some health and energy." },
        { key: "coast", label: "Coast", copy: "Protect your health now, but improve less academically." }
      ]
    });
    return;
  }

  if (state.age >= 22 && state.cash >= 25000 && Math.random() < (0.1 / WEEKS_PER_YEAR) * weeks) {
    const price = 90000 + state.age * 2200;
    const deposit = Math.round(price * 0.3);
    setDecision({
      type: "propertyOpportunity",
      title: "Property Opportunity",
      body: `A rental deal is available. The deposit is ${money(deposit)}. Do you buy in or pass?`,
      payload: { price, deposit },
      options: [
        { key: "buy", label: "Buy Property", copy: "Use leverage to add rental exposure and debt." },
        { key: "pass", label: "Pass", copy: "Keep liquidity and avoid more debt." }
      ]
    });
    return;
  }

  if (state.age >= 24 && state.cash >= 50000 && state.career !== "Founder" && Math.random() < (0.08 / WEEKS_PER_YEAR) * weeks) {
    setDecision({
      type: "businessOpportunity",
      title: "Business Opportunity",
      body: "You have a shot to start a business this stretch. It could lift your income or burn cash fast.",
      options: [
        { key: "launch", label: "Launch It", copy: "High upside, high failure risk. Costs $50,000 upfront." },
        { key: "skip", label: "Skip It", copy: "Stay employed and protect your capital base." }
      ]
    });
    return;
  }

  const familyListings = availableFamilyPetListings(state);
  if (state.age < 18 && !state.kickedOut && state.pets.length < MAX_PETS && familyListings.length && Math.random() < (0.045 / WEEKS_PER_YEAR) * weeks) {
    const offeredPets = shuffle(familyListings).slice(0, Math.min(2, familyListings.length));
    setDecision({
      type: "parentPetOffer",
      title: "Parents Ask About a Pet",
      body: "Your parents say you can bring one animal home from the current listings if you want.",
      payload: { petKeys: offeredPets.map((pet) => pet.key) },
      options: [
        ...offeredPets.map((pet) => ({
          key: `adopt:${pet.key}`,
          label: `Choose ${pet.name}`,
          copy: `${pet.species} from ${sourceLabel(pet.source)}. ${pet.trait}.`
        })),
        { key: "pass", label: "No Pet", copy: "Say no and keep the house simpler." }
      ]
    });
  }
}

function maybeKickOutEvent(state) {
  if (state.kickedOut || state.adulthoodStarted || state.age < 16 || state.age >= 18) {
    return;
  }
  if (Math.random() < 0.006) {
    state.kickedOut = true;
    state.career = "Unemployed";
    state.salary = 0;
    state.expenses = Math.max(annualExpenses(state) * 0.55, 9000);
    seedStarterHouse(state);
    addLog("Kicked Out", "Your parents kicked you out. You now have to manage shopping and household supplies before 18.");
  }
}

function render() {
  const currentNetWorth = netWorth(state);
  el.name.textContent = state.name;
  el.age.textContent = formatAge(state);
  el.career.textContent = state.career;
  el.education.textContent = state.education;
  el.health.textContent = `${Math.round(state.health)}/100`;
  el.healthFill.style.width = `${clamp(state.health, 0, 100)}%`;
  el.smarts.textContent = `${Math.round(state.smarts)}/100`;
  el.smartsFill.style.width = `${clamp(state.smarts, 0, 100)}%`;
  el.risk.textContent = state.risk;
  el.pets.textContent = petSummary(state);
  el.netWorth.textContent = money(currentNetWorth);
  el.cash.textContent = money(state.cash);
  el.investments.textContent = money(totalInvested(state));
  el.property.textContent = `${money(state.propertyUnits * estimatedPropertyValue(state))} / ${state.propertyUnits} owned`;
  el.debt.textContent = money(state.debt);
  el.salary.textContent = state.age < 18 && !state.kickedOut
    ? state.age >= state.allowanceStartAge
      ? `Allowance ${money(state.weeklyAllowance)}/week`
      : `Allowance starts at ${state.allowanceStartAge}y (${money(state.weeklyAllowance)}/week)`
    : money(state.salary);
  el.expenses.textContent = money(state.expenses);
  el.passiveIncome.textContent = money(state.passiveIncome);
  el.returns.textContent = money(state.yearlyReturns);
  el.yearlySummary.textContent = `Age ${formatAge(state)}`;
  el.gamblingResult.textContent = state.lastGambleResult;
  el.gamblingProfit.textContent = money(state.gamblingProfit);
  el.shoppingBadge.textContent = shoppingRequired(state) ? `${getMissingNeedsForWeeks(state, 1).length}` : "0";

  const delta = currentNetWorth - state.lastNetWorth;
  el.netWorthTrend.textContent = delta === 0 ? "Flat step" : `${delta > 0 ? "+" : ""}${money(delta)}`;
  el.netWorthTrend.className = `trend-pill ${delta >= 0 ? "good" : "bad"}`;

  el.marketBadge.textContent = `${capitalize(state.marketCycle)} Market`;
  el.marketBadge.className = `market-badge ${state.marketCycle === "stable" ? "neutral" : state.marketCycle}`;

  const blocked = Boolean(state.pendingDecision)
    || (shoppingRequired(state) && getMissingNeedsForWeeks(state, 1).length > 0);
  el.advanceWeek.disabled = blocked;
  el.advanceTwoWeeks.disabled = Boolean(state.pendingDecision)
    || (shoppingRequired(state) && getMissingNeedsForWeeks(state, 2).length > 0);
  el.advanceMonth.disabled = Boolean(state.pendingDecision)
    || (shoppingRequired(state) && getMissingNeedsForWeeks(state, 4).length > 0);
  el.advanceYear.disabled = Boolean(state.pendingDecision)
    || (shoppingRequired(state) && getMissingNeedsForWeeks(state, 52).length > 0);

  renderDecisionPanel();
  renderPetPanel();
  renderNeeds();
  renderInventory();
  renderMarkets();
  renderMall();
  renderGambling();
  renderLibrary();
  renderBank();
  renderLog();
  renderCareerModal();
  renderEducationModal();
}

function renderCareerModal() {
  el.careerModal.classList.toggle("hidden", !careerModalOpen);
  el.careerModal.setAttribute("aria-hidden", careerModalOpen ? "false" : "true");
  if (!careerModalOpen) {
    return;
  }

  const completedEducation = getCompletedEducationLevel(state);
  el.careerModalSummary.innerHTML = `
    <div class="education-kicker">Current</div>
    <div class="portfolio-name">${state.career}</div>
    <div class="modal-summary">${careerStatusSummary(state)} Completed education: ${completedEducation}.</div>
  `;

  el.careerOptions.innerHTML = "";
  for (const career of careers) {
    const availability = getCareerAvailability(state, career);
    const requiredTrack = career.requiredTrack ? getEducationTrack(career.requiredTrack) : null;
    const card = document.createElement("div");
    card.className = "education-option-card";
    card.innerHTML = `
      <div class="education-kicker">${career.teen ? "Teen job" : "Career path"}</div>
      <div class="portfolio-name">${career.title}</div>
      <div class="education-note">${career.copy}</div>
      <div class="mono">Age ${career.minAge}+ · ${requiredTrack ? requiredTrack.name : `${career.education} education`} · ${money(career.salary)}/year</div>
      <div class="education-note">${availability.reason}</div>
    `;
    const button = document.createElement("button");
    button.className = "secondary";
    if (state.career === career.title) {
      button.textContent = "Current Job";
      button.disabled = true;
    } else if (availability.available) {
      button.textContent = "Take Job";
      button.addEventListener("click", () => {
        takeCareer(state, career.title);
        render();
        persist();
      });
    } else {
      button.textContent = availability.reason;
      button.disabled = true;
    }
    card.appendChild(button);
    el.careerOptions.appendChild(card);
  }
}

function renderEducationModal() {
  el.educationModal.classList.toggle("hidden", !educationModalOpen);
  el.educationModal.setAttribute("aria-hidden", educationModalOpen ? "false" : "true");
  if (!educationModalOpen) {
    return;
  }

  el.educationModalSummary.innerHTML = `
    <div class="education-kicker">Current</div>
    <div class="portfolio-name">${state.education}</div>
    <div class="modal-summary">${currentEducationStatus(state)}</div>
  `;

  el.educationHistory.innerHTML = "";
  for (const entry of state.educationHistory) {
    const row = document.createElement("div");
    row.className = "education-row";
    const endAge = entry.endAge === null ? "Now" : `${entry.endAge}y`;
    row.innerHTML = `
      <div>
        <div class="portfolio-name">${entry.label}</div>
        <div class="education-kicker">${entry.level}</div>
      </div>
      <div class="mono">${entry.startAge}y to ${endAge}</div>
    `;
    el.educationHistory.appendChild(row);
  }

  el.educationOptions.innerHTML = "";
  if (state.universityProgram) {
    const track = getEducationTrack(state.universityProgram);
    const card = document.createElement("div");
    card.className = "education-option-card";
    card.innerHTML = `
      <div class="education-kicker">University in progress</div>
      <div class="portfolio-name">${track.name}</div>
      <div class="education-note">${track.copy}</div>
      <div class="mono">Graduation age: ${state.universityGraduationAge}y</div>
    `;
    el.educationOptions.appendChild(card);
    return;
  }

  if (state.age < 18 || state.educationLevel !== "High School") {
    const empty = document.createElement("div");
    empty.className = "education-empty";
    empty.textContent = "University options unlock after you finish high school.";
    el.educationOptions.appendChild(empty);
    return;
  }

  for (const track of educationTracks) {
    const card = document.createElement("div");
    card.className = "education-option-card";
    const canEnroll = state.smarts >= track.requiredSmarts;
    card.innerHTML = `
      <div class="education-kicker">${track.level} path</div>
      <div class="portfolio-name">${track.name}</div>
      <div class="education-note">${track.copy}</div>
      <div class="mono">Need smarts ${track.requiredSmarts} · ${track.durationYears} years · Tuition ${money(track.tuition)}</div>
    `;
    const button = document.createElement("button");
    button.className = "secondary";
    button.textContent = canEnroll ? "Enroll" : `Need ${track.requiredSmarts} Smarts`;
    button.disabled = !canEnroll;
    button.addEventListener("click", () => {
      startUniversityProgram(state, track.key);
      render();
      persist();
    });
    card.appendChild(button);
    el.educationOptions.appendChild(card);
  }
}

function marketChartMarkup(marketKey) {
  const market = state.markets[marketKey];
  const history = state.marketHistory[marketKey] || [market.price];
  const low = Math.min(...history);
  const high = Math.max(...history);
  const change = history[history.length - 1] - history[0];
  const width = 640;
  const height = 260;
  const padLeft = 64;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 34;
  const range = Math.max(1, high - low);
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;
  const stepX = history.length > 1 ? plotWidth / (history.length - 1) : 0;
  const points = history.map((value, index) => {
    const x = padLeft + index * stepX;
    const y = height - padBottom - ((value - low) / range) * plotHeight;
    return `${x},${y}`;
  }).join(" ");
  const finalY = height - padBottom - ((history[history.length - 1] - low) / range) * plotHeight;
  const lineColor = change >= 0 ? "#63d6ab" : "#ff7373";
  const fillColor = change >= 0 ? "rgba(99, 214, 171, 0.18)" : "rgba(255, 115, 115, 0.18)";
  const areaPoints = `${padLeft},${height - padBottom} ${points} ${width - padRight},${height - padBottom}`;
  const mid = low + range / 2;
  const yTicks = [high, mid, low];
  const xLabels = [
    { x: padLeft, label: formatGraphTime(0) },
    { x: padLeft + plotWidth / 2, label: formatGraphTime(Math.floor((history.length - 1) / 2)) },
    { x: width - padRight, label: formatGraphTime(history.length - 1) }
  ];

  return `
    <div class="market-chart-panel">
      <div class="panel-title-row">
        <h3>${market.name}</h3>
        <span class="mono">${history.length} points · ${money(low)} low · ${money(high)} high · ${change >= 0 ? "+" : ""}${money(change)}</span>
      </div>
      <svg class="market-chart" data-market-chart data-history="${history.map((value) => value.toFixed(2)).join(",")}" viewBox="0 0 640 260" preserveAspectRatio="none" aria-label="Investment price chart">
    <defs>
      <linearGradient id="market-chart-fill-${marketKey}" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="${fillColor}" />
        <stop offset="100%" stop-color="rgba(255,255,255,0)" />
      </linearGradient>
    </defs>
    ${yTicks.map((value) => {
      const y = height - padBottom - ((value - low) / range) * plotHeight;
      return `
        <line class="chart-grid" x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" />
        <text class="chart-axis-label" x="${padLeft - 8}" y="${y + 4}" text-anchor="end">${money(value)}</text>
      `;
    }).join("")}
    <line class="chart-axis" x1="${padLeft}" y1="${padTop}" x2="${padLeft}" y2="${height - padBottom}" />
    <line class="chart-axis" x1="${padLeft}" y1="${height - padBottom}" x2="${width - padRight}" y2="${height - padBottom}" />
    ${xLabels.map(({ x, label }, index) => `
      <text class="chart-axis-label" x="${x}" y="${height - 10}" text-anchor="${index === 0 ? "start" : index === xLabels.length - 1 ? "end" : "middle"}">${label}</text>
    `).join("")}
    <polygon points="${areaPoints}" fill="url(#market-chart-fill-${marketKey})"></polygon>
    <polyline points="${points}" fill="none" stroke="${lineColor}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></polyline>
    <circle cx="${width - padRight}" cy="${finalY}" r="5" fill="${lineColor}"></circle>
    <line class="chart-crosshair hidden" data-crosshair x1="${padLeft}" y1="${padTop}" x2="${padLeft}" y2="${height - padBottom}"></line>
    <circle class="chart-hover-dot hidden" data-hover-dot cx="${padLeft}" cy="${finalY}" r="5" fill="${lineColor}"></circle>
    <g class="hidden" data-hover-group>
      <rect class="chart-hover-bg" data-hover-time-bg x="${padLeft}" y="${height - padBottom + 6}" rx="6" ry="6" width="92" height="20"></rect>
      <text class="chart-hover-label" data-hover-time x="${padLeft + 46}" y="${height - padBottom + 20}" text-anchor="middle"></text>
      <rect class="chart-hover-bg" data-hover-price-bg x="${padLeft - 4}" y="${padTop}" rx="6" ry="6" width="74" height="20"></rect>
      <text class="chart-hover-label" data-hover-price x="${padLeft + 33}" y="${padTop + 14}" text-anchor="middle"></text>
    </g>
      </svg>
    </div>
  `;
}

function renderDecisionPanel() {
  const decision = state.pendingDecision;
  if (!decision) {
    el.decisionEmpty.classList.remove("hidden");
    el.decisionCard.classList.add("hidden");
    el.decisionOptions.innerHTML = "";
    el.decisionEmpty.textContent = "No active decisions right now.";
    return;
  }

  el.decisionEmpty.classList.add("hidden");
  el.decisionCard.classList.remove("hidden");
  el.decisionTitle.textContent = decision.title;
  el.decisionBody.textContent = decision.body;
  el.decisionOptions.innerHTML = "";

  for (const option of decision.options) {
    const button = document.createElement("button");
    button.className = "decision-option";
    button.innerHTML = `
      <span class="decision-option-title">${option.label}</span>
      <span class="decision-option-copy">${option.copy}</span>
    `;
    button.addEventListener("click", () => {
      resolveDecision(option.key);
      render();
      persist();
    });
    el.decisionOptions.appendChild(button);
  }
}

function renderPetPanel() {
  el.petActions.innerHTML = "";
  el.petStatus.textContent = petPanelStatus(state);

  for (const group of petSourceGroups()) {
    const groupCard = document.createElement("div");
    groupCard.className = "pet-source";
    const available = state.petListings[group.key] || [];
    groupCard.innerHTML = `
      <div class="pet-source-head">
        <div class="portfolio-name">${group.title}</div>
        <div class="mono">${available.length} available</div>
      </div>
      <div class="pet-source-copy">${group.copy}</div>
    `;

    for (const petKey of available) {
      const pet = getPetType(petKey);
      const card = document.createElement("div");
      card.className = "pet-card";
      card.innerHTML = `
        <div class="pet-head">
          <div>
            <div class="portfolio-name">${pet.name}</div>
            <div class="mono">${pet.species}</div>
          </div>
          <div class="mono">${money(pet.adoptionCost)}</div>
        </div>
        <div class="pet-meta">${pet.trait}</div>
        <div class="pet-meta">Food: ${mallItems.find((item) => item.key === pet.foodKey).name} · Yearly care: ${money(pet.annualCost)}</div>
      `;
      const button = document.createElement("button");
      button.className = "secondary";
      button.textContent = canRequestPetFromParents(state) ? "Ask Parents" : "Adopt";
      button.disabled = !canAdoptPetFromListing(state, pet);
      button.addEventListener("click", () => {
        if (state.age < 18 && !state.kickedOut) {
          requestPetFromParents(pet.key);
        } else {
          adoptPet(state, pet.key, false, "Pet Adoption");
        }
        render();
        persist();
      });
      card.appendChild(button);
      groupCard.appendChild(card);
    }

    el.petActions.appendChild(groupCard);
  }
}

function renderNeeds() {
  el.needsList.innerHTML = "";
  if (!shoppingRequired(state)) {
    el.needsStatus.textContent = "Family handles supplies until you turn 18 or get kicked out.";
    el.needsStatus.className = "needs-status";
    return;
  }

  const profile = getLifestyleProfile(state);
  const missing = getMissingNeedsForWeeks(state, 1);
  el.needsStatus.textContent = missing.length
    ? `Missing essentials for next week. Lifestyle: ${profile.label}.`
    : `You are stocked for next week. Lifestyle: ${profile.label}.`;
  el.needsStatus.className = `needs-status ${missing.length ? "blocked" : "ready"}`;

  for (const item of requiredNeedsItems(state)) {
    const required = weeklyNeedAmount(state, item.key);
    const owned = state.inventory[item.key] || 0;
    const card = document.createElement("div");
    card.className = "need-card";
    card.innerHTML = `
      <div class="need-head">
        <div class="portfolio-name">${item.name}</div>
        <div class="${owned >= required ? "good" : "bad"}">${formatQuantity(owned)} owned</div>
      </div>
      <div class="need-meta">
        Need ${formatQuantity(required)} / 1w ·
        ${formatQuantity(required * 2)} / 2w ·
        ${formatQuantity(required * 4)} / 1m ·
        ${formatQuantity(required * 52)} / 1y
      </div>
    `;
    el.needsList.appendChild(card);
  }
}

function renderInventory() {
  el.inventoryList.innerHTML = "";
  if (state.pets.length) {
    const petCard = document.createElement("div");
    petCard.className = "inventory-card";
    petCard.innerHTML = `
      <div class="inventory-head">
        <div class="portfolio-name">Household Pets</div>
        <div>${petSummary(state)}</div>
      </div>
      <div class="inventory-meta">Pet care adds food demand and extra annual costs.</div>
    `;
    el.inventoryList.appendChild(petCard);
  }
  for (const item of mallItems) {
    const amount = state.inventory[item.key] || 0;
    const card = document.createElement("div");
    card.className = "inventory-card";
    card.innerHTML = `
      <div class="inventory-head">
        <div class="portfolio-name">${item.name}</div>
        <div>${formatQuantity(amount)} ${item.unit}${amount === 1 ? "" : "s"}</div>
      </div>
      <div class="inventory-meta">${categoryLabel(item)}</div>
    `;
    el.inventoryList.appendChild(card);
  }
}

function renderMarkets() {
  el.marketList.innerHTML = "";
  const disabled = state.age < 8 || Boolean(state.pendingDecision);
  el.marketSellAll.disabled = disabled || totalInvested(state) <= 0;
  for (const market of markets) {
    const current = state.markets[market.key];
    const holding = state.portfolio[market.key];
    const card = document.createElement("div");
    card.className = "market-card";
    card.dataset.marketSelect = market.key;
    card.innerHTML = `
      <div class="trade-head">
        <div>
          <div class="market-name">${current.name}</div>
          <div class="mono">${money(current.price)} per share</div>
        </div>
        <div class="${profitClass(state, market.key)}">${money(unrealizedPnL(state, market.key))}</div>
      </div>
      <div class="trade-metrics">
        <span>${percent(current.expected)} expected</span>
        <span>${Math.round(market.volatility * 100)}% volatility</span>
        <span>${holding.shares.toFixed(1)} shares</span>
        <span>${money(holdingValue(state, market.key))} held</span>
      </div>
      <div class="trade-controls">
        <input type="number" min="1" step="1" value="1" data-market-input="${market.key}">
        <button class="buy-btn" data-market-action="buy" data-market="${market.key}" ${disabled ? "disabled" : ""}>Buy</button>
        <button class="sell-btn" data-market-action="sell" data-market="${market.key}" ${disabled ? "disabled" : ""}>Sell</button>
        <button class="sell-btn" data-market-action="sell-all" data-market="${market.key}" ${disabled || holding.shares <= 0 ? "disabled" : ""}>Sell All</button>
      </div>
    `;
    el.marketList.appendChild(card);
    if (state.selectedMarket === market.key && state.selectedMarketSection === "markets") {
      const chart = document.createElement("div");
      chart.innerHTML = marketChartMarkup(market.key);
      el.marketList.appendChild(chart.firstElementChild);
    }
  }

  el.marketList.querySelectorAll("[data-market-select]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("button") || event.target.closest("input")) {
        return;
      }
      selectMarket(card.dataset.marketSelect, "markets");
    });
  });

  el.marketList.querySelectorAll("button[data-market-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.market;
      const input = el.marketList.querySelector(`[data-market-input="${key}"]`);
      const shares = Math.max(1, Number.parseInt(input.value, 10) || 1);
      if (button.dataset.marketAction === "buy") {
        buyShares(state, key, shares, true);
      } else if (button.dataset.marketAction === "sell-all") {
        sellAllShares(state, key, true);
      } else {
        sellShares(state, key, shares);
      }
      render();
      persist();
    });
  });

  setupMarketChartInteractions();
}

function selectMarket(key, section) {
  if (state.selectedMarket === key && state.selectedMarketSection === section) {
    state.selectedMarket = null;
    state.selectedMarketSection = null;
  } else {
    state.selectedMarket = key;
    state.selectedMarketSection = section;
  }
  render();
  persist();
}

function setupMarketChartInteractions() {
  document.querySelectorAll("[data-market-chart]").forEach((svg) => {
    const history = (svg.dataset.history || "")
      .split(",")
      .map((value) => Number.parseFloat(value))
      .filter((value) => Number.isFinite(value));
    if (!history.length) {
      return;
    }

    const crosshair = svg.querySelector("[data-crosshair]");
    const dot = svg.querySelector("[data-hover-dot]");
    const group = svg.querySelector("[data-hover-group]");
    const timeText = svg.querySelector("[data-hover-time]");
    const timeBg = svg.querySelector("[data-hover-time-bg]");
    const priceText = svg.querySelector("[data-hover-price]");
    const priceBg = svg.querySelector("[data-hover-price-bg]");
    const width = 640;
    const height = 260;
    const padLeft = 64;
    const padRight = 16;
    const padTop = 18;
    const padBottom = 34;
    const plotWidth = width - padLeft - padRight;
    const plotHeight = height - padTop - padBottom;
    const low = Math.min(...history);
    const high = Math.max(...history);
    const range = Math.max(1, high - low);
    const stepX = history.length > 1 ? plotWidth / (history.length - 1) : 0;

    const hide = () => {
      crosshair.classList.add("hidden");
      dot.classList.add("hidden");
      group.classList.add("hidden");
    };

    svg.addEventListener("mouseleave", hide);
    svg.addEventListener("mousemove", (event) => {
      const bounds = svg.getBoundingClientRect();
      const scaleX = width / bounds.width;
      const localX = (event.clientX - bounds.left) * scaleX;
      const clampedX = clamp(localX, padLeft, width - padRight);
      const index = stepX > 0 ? clamp(Math.round((clampedX - padLeft) / stepX), 0, history.length - 1) : 0;
      const x = padLeft + index * stepX;
      const value = history[index];
      const y = height - padBottom - ((value - low) / range) * plotHeight;

      crosshair.setAttribute("x1", `${x}`);
      crosshair.setAttribute("x2", `${x}`);
      dot.setAttribute("cx", `${x}`);
      dot.setAttribute("cy", `${y}`);

      const timeLabel = formatGraphTime(index);
      const priceLabel = money(value);
      timeText.textContent = timeLabel;
      priceText.textContent = priceLabel;

      const timeWidth = Math.max(70, timeLabel.length * 7 + 14);
      const timeX = clamp(x - timeWidth / 2, padLeft, width - padRight - timeWidth);
      timeBg.setAttribute("x", `${timeX}`);
      timeText.setAttribute("x", `${timeX + timeWidth / 2}`);

      const priceWidth = Math.max(66, priceLabel.length * 7 + 14);
      const priceY = clamp(y - 10, padTop, height - padBottom - 22);
      priceBg.setAttribute("y", `${priceY}`);
      priceBg.setAttribute("width", `${priceWidth}`);
      priceText.setAttribute("x", `${padLeft - 4 + priceWidth / 2}`);
      priceText.setAttribute("y", `${priceY + 14}`);

      crosshair.classList.remove("hidden");
      dot.classList.remove("hidden");
      group.classList.remove("hidden");
    });
  });
}

function renderMall() {
  el.mallList.innerHTML = "";
  const mallLocked = !shoppingRequired(state) || Boolean(state.pendingDecision);
  const buyAllPlan = getWholeMallBuyAllPlan(state);
  el.mallBuyAll.disabled = mallLocked || !buyAllPlan.length;
  for (const item of mallItems) {
    const stock = state.mallStock[item.key] || 0;
    const adultRestricted = Boolean(item.adultOnly) && state.age < 18;
    const disabled = mallLocked || adultRestricted;
    const card = document.createElement("div");
    card.className = "mall-card";
    card.innerHTML = `
      <div class="mall-head">
        <div>
          <div class="portfolio-name">${item.name}</div>
          <div class="mall-meta">${categoryLabel(item)} · ${money(item.price)} each</div>
        </div>
        <div>${formatQuantity(stock)} in stock</div>
      </div>
      <div class="mall-controls">
        <input type="number" min="1" step="1" value="1" data-mall-input="${item.key}" ${disabled ? "disabled" : ""}>
        <button class="buy-btn" data-buy-item="${item.key}" ${disabled ? "disabled" : ""}>${adultRestricted ? "18+ Only" : "Buy"}</button>
        <button class="secondary" data-buy-all-item="${item.key}" ${disabled || stock <= 0 ? "disabled" : ""}>${adultRestricted ? "18+ Only" : "Buy All"}</button>
      </div>
    `;
    el.mallList.appendChild(card);
  }

  el.mallList.querySelectorAll("button[data-buy-item]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.buyItem;
      const input = el.mallList.querySelector(`[data-mall-input="${key}"]`);
      const quantity = Math.max(1, Number.parseInt(input.value, 10) || 1);
      buyMallItem(state, key, quantity);
      render();
      persist();
    });
  });

  el.mallList.querySelectorAll("button[data-buy-all-item]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.buyAllItem;
      buyAllOfMallItem(state, key);
      render();
      persist();
    });
  });
}

function buyAllMallNeeds(state) {
  if (!shoppingRequired(state)) {
    addLog("Shopping Blocked", "Your parents still handle shopping for the house.");
    return false;
  }
  if (state.pendingDecision) {
    addLog("Shopping Blocked", "Resolve the active decision before shopping.");
    return false;
  }

  const plan = getWholeMallBuyAllPlan(state);
  if (!plan.length) {
    addLog("Shopping", "There is nothing available in the market to buy right now.");
    return false;
  }

  const fullCost = plan.reduce((sum, { item, quantity }) => sum + item.price * quantity, 0);
  let spent = 0;
  let purchasedLines = 0;

  for (const { item, quantity } of plan) {
    const affordable = Math.min(quantity, Math.floor(state.cash / item.price));
    if (affordable <= 0) {
      continue;
    }
    const cost = affordable * item.price;
    state.cash -= cost;
    state.mallStock[item.key] -= affordable;
    state.inventory[item.key] = (state.inventory[item.key] || 0) + affordable;
    spent += cost;
    purchasedLines += 1;
  }

  if (!purchasedLines) {
    addLog("Mall Payment", `You need at least ${money(Math.min(...plan.map(({ item }) => item.price)))} to buy anything from the market.`);
    return false;
  }

  if (spent >= fullCost - 1e-9) {
    addLog("Shopping", `You used Buy All and purchased the whole available market for ${money(spent)}.`);
  } else {
    addLog("Shopping", `You used Buy All and bought as much of the market as your cash allowed for ${money(spent)}.`);
  }
  return true;
}

function renderGambling() {
  const disabled = state.age < 18 || Boolean(state.pendingDecision);
  el.gamblingStake.disabled = disabled;
  el.coinFlip.disabled = disabled;
  el.slotsSpin.disabled = disabled;
  el.highRoller.disabled = disabled;
}

function renderLibrary() {
  el.libraryActions.innerHTML = "";
  if (state.age < 5) {
    el.libraryStatus.textContent = "You need to be 5+ to go to the library.";
    return;
  }

  if (state.pendingDecision) {
    el.libraryStatus.textContent = "Finish the current decision before heading to the library.";
  } else {
    el.libraryStatus.textContent = "Use the library to raise your smarts. Longer sessions give bigger gains but cost more health.";
  }

  const actions = [
    { label: "Read 1 Hour", smartsMin: 0.6, smartsMax: 1.4, healthMin: 0, healthMax: 0.4 },
    { label: "Study Session", smartsMin: 1.8, smartsMax: 3.4, healthMin: 0.3, healthMax: 1 },
    { label: "Deep Research", smartsMin: 3.8, smartsMax: 6.5, healthMin: 1, healthMax: 2.4 }
  ];

  for (const action of actions) {
    const button = document.createElement("button");
    button.className = "secondary";
    button.textContent = action.label;
    button.disabled = Boolean(state.pendingDecision) || state.health <= 0 || state.smarts >= 100;
    button.addEventListener("click", () => {
      visitLibrary(action);
      render();
      persist();
    });
    el.libraryActions.appendChild(button);
  }
}

function renderBank() {
  el.bankOffers.innerHTML = "";
  if (!canUseBank(state)) {
    el.bankStatus.textContent = "The bank unlocks once you live independently or get kicked out.";
    return;
  }

  const rateLabel = state.debt > 0 ? percent(state.debtRate || 0.06) : "No active debt";
  el.bankStatus.textContent = `Cash ${money(state.cash)} · Debt ${money(state.debt)} · Interest ${rateLabel}. Loan offers shift with the market.`;

  for (const offer of state.bankOffers) {
    const card = document.createElement("div");
    card.className = "education-option-card";
    card.innerHTML = `
      <div class="education-kicker">${capitalize(state.marketCycle)} market loan</div>
      <div class="portfolio-name">${money(offer.amount)}</div>
      <div class="education-note">Interest changes with market conditions. Worse markets usually mean worse loan rates.</div>
      <div class="mono">${percent(offer.rate)} annual interest</div>
    `;
    const button = document.createElement("button");
    button.className = "secondary";
    button.textContent = "Take Loan";
    button.disabled = Boolean(state.pendingDecision);
    button.addEventListener("click", () => {
      takeBankLoan(state, offer.id);
      render();
      persist();
    });
    card.appendChild(button);
    el.bankOffers.appendChild(card);
  }
}

function renderLog() {
  el.log.innerHTML = "";
  for (const item of state.history.slice(0, 18)) {
    const row = document.createElement("div");
    row.className = "log-entry";
    row.innerHTML = `<strong>${item.title}</strong><p>${item.body}</p>`;
    el.log.appendChild(row);
  }
}

function setDecision(decision) {
  if (state.pendingDecision) {
    return false;
  }
  state.pendingDecision = decision;
  addLog("Decision", decision.title);
  return true;
}

function resolveDecision(optionKey) {
  const decision = state.pendingDecision;
  if (!decision) {
    return;
  }
  const resolved = handleDecisionOutcome(decision, optionKey);
  if (resolved !== false) {
    state.pendingDecision = null;
  }
}

function visitLibrary(action) {
  if (state.age < 5 || state.pendingDecision || state.health <= 0) {
    return false;
  }

  const smartsGain = randomRange(action.smartsMin, action.smartsMax);
  const healthCost = smartsGain * 2;
  state.smarts = clamp(state.smarts + smartsGain, 0, 100);
  state.health = clamp(state.health - healthCost, 0, 100);
  addLog("Library", `You spent time at the library with ${action.label.toLowerCase()} and gained ${smartsGain.toFixed(1)} smarts.`);
  return true;
}

function handleDecisionOutcome(decision, optionKey) {
  switch (decision.type) {
    case "familyEmergency":
      return resolveFamilyEmergency(decision.payload.cost, optionKey);
    case "studyTrack":
      resolveStudyTrack(optionKey);
      return true;
    case "propertyOpportunity":
      resolvePropertyOpportunity(decision.payload, optionKey);
      return true;
    case "businessOpportunity":
      resolveBusinessOpportunity(optionKey);
      return true;
    case "parentPetOffer":
      resolveParentPetOffer(optionKey);
      return true;
    default:
      return true;
  }
}

function resolveFamilyEmergency(cost, optionKey) {
  if (optionKey === "pay") {
    if (state.cash < cost && totalInvested(state) > 0) {
      addLog("Family Emergency", `You need ${money(cost - state.cash)} more. Sell investments manually if you still want to pay for it.`);
      return false;
    }

    if (state.cash >= cost) {
      state.cash -= cost;
      state.health = clamp(state.health + 2, 0, 100);
      addLog("Family Emergency", `You covered ${money(cost)} for your family and took the financial hit.`);
    } else {
      state.health = clamp(state.health - 5, 0, 100);
      addLog("Family Emergency", "You wanted to help, but did not have enough cash to cover the emergency.");
    }
    return true;
  }
  state.health = clamp(state.health - 8, 0, 100);
  addLog("Family Emergency", "You ignored the emergency. Cash stayed intact, but the fallout hurt you.");
  return true;
}

function resolveStudyTrack(optionKey) {
  if (optionKey === "study") {
    state.educationProgress += 16;
    state.smarts = clamp(state.smarts + randomRange(1.5, 3.8), 0, 100);
    state.health = clamp(state.health - 2, 0, 100);
    addLog("School Pressure", "You pushed hard academically and improved your future prospects.");
    return;
  }
  state.educationProgress += 5;
  state.smarts = clamp(state.smarts + randomRange(0.2, 1.2), 0, 100);
  state.health = clamp(state.health + 1, 0, 100);
  addLog("School Pressure", "You coasted through the stretch and protected your health.");
}

function startUniversityProgram(state, trackKey) {
  const track = getEducationTrack(trackKey);
  if (!track || state.age < 18 || state.educationLevel !== "High School" || state.universityProgram) {
    return false;
  }
  if (state.smarts < track.requiredSmarts) {
    return false;
  }

  state.universityProgram = track.key;
  state.universityGraduationAge = state.age + track.durationYears;
  setEducationStage(state, `${track.name} Student`, track.level);
  if (state.parentsPayCollege) {
    addLog("University", `Your parents agreed to cover ${track.name.toLowerCase()}. No tuition debt started.`);
  } else {
    state.debt += track.tuition;
    addLog("University", `You enrolled in ${track.name.toLowerCase()} and took on ${money(track.tuition)} in tuition debt.`);
  }
  addLog("Education", `You started ${track.name.toLowerCase()}. Graduation target: age ${state.universityGraduationAge}.`);
  return true;
}

function finishUniversityProgram(state) {
  const track = getEducationTrack(state.universityProgram);
  if (!track) {
    return false;
  }

  state.universityProgram = null;
  state.universityGraduationAge = null;
  state.salary += track.salaryBoost;
  state.smarts = clamp(state.smarts + randomRange(2, 5), 0, 100);
  setEducationStage(state, track.name, track.level);
  addLog("Education", `You finished ${track.name.toLowerCase()}. Your long-term income ceiling improved.`);
  return true;
}

function resolvePropertyOpportunity(payload, optionKey) {
  if (optionKey !== "buy") {
    addLog("Property Opportunity", "You passed on the rental deal and stayed liquid.");
    return;
  }
  if (state.cash < payload.deposit) {
    addLog("Property Opportunity", "You wanted the rental deal but could not afford the deposit.");
    return;
  }
  state.cash -= payload.deposit;
  state.debt += payload.price - payload.deposit;
  state.propertyUnits += 1;
  addLog("Property Opportunity", `You bought a rental for ${money(payload.price)} using leverage.`);
}

function resolveBusinessOpportunity(optionKey) {
  if (optionKey !== "launch") {
    addLog("Business Opportunity", "You stayed employed and protected your capital.");
    return;
  }
  if (state.cash < 50000) {
    addLog("Business Opportunity", "You could not launch because you no longer had the required cash.");
    return;
  }
  state.cash -= 50000;
  const outcome = Math.random() + state.careerMomentum + state.educationProgress / 200;
  if (outcome > 1.2) {
    state.salary *= 1.8;
    state.career = "Founder";
    state.expenses = annualExpenses(state);
    addLog("Business Opportunity", "The business found traction. Your income ramped sharply.");
  } else {
    state.debt += 20000;
    state.health = clamp(state.health - 8, 0, 100);
    addLog("Business Opportunity", "The business struggled and left you with losses and stress.");
  }
}

function resolveParentPetOffer(optionKey) {
  if (optionKey === "pass") {
    return;
  }

  const petKey = optionKey.split(":")[1];
  adoptPet(state, petKey, true, "Pet Adoption");
}

function gamble(gameType) {
  const stake = Math.floor(Number.parseFloat(el.gamblingStake.value));
  const blockedReason = gamblingBlockedReason(stake);
  if (blockedReason) {
    addLog("Gambling Blocked", blockedReason);
    render();
    return;
  }
  if (gameType === "coinFlip") {
    openCoinflipModal();
    return;
  }

  let net = 0;
  if (gameType === "slots") {
    const roll = Math.random();
    net = roll < 0.08 ? stake * 4 : roll < 0.28 ? stake : -stake;
  } else if (gameType === "highRoller") {
    const roll = Math.random();
    net = roll < 0.12 ? stake * 8 : roll < 0.27 ? stake * 2 : -stake;
  }
  applyGambleNet(net);
}

function createEmptyPortfolio() {
  return Object.fromEntries(markets.map((market) => [market.key, { shares: 0, avgCost: 0 }]));
}

function createEmptyInventory() {
  return Object.fromEntries(mallItems.map((item) => [item.key, 0]));
}

function createMallStock() {
  return Object.fromEntries(mallItems.map((item) => [item.key, randomInt(item.stockMin, item.stockMax)]));
}

function createPetListings() {
  return {
    catBreeder: samplePetKeys("catBreeder", petListingTargetCount("catBreeder")),
    dogBreeder: samplePetKeys("dogBreeder", petListingTargetCount("dogBreeder")),
    rescueCenter: samplePetKeys("rescueCenter", petListingTargetCount("rescueCenter"))
  };
}

function refreshPetListings(state) {
  state.petListings = {
    catBreeder: evolvePetListing(state.petListings?.catBreeder || [], "catBreeder"),
    dogBreeder: evolvePetListing(state.petListings?.dogBreeder || [], "dogBreeder"),
    rescueCenter: evolvePetListing(state.petListings?.rescueCenter || [], "rescueCenter")
  };
}

function restockMall(state) {
  for (const item of mallItems) {
    state.mallStock[item.key] = randomInt(item.stockMin, item.stockMax);
  }
}

function seedStarterHouse(state) {
  for (const item of requiredNeedsItems(state)) {
    state.inventory[item.key] = Math.max(state.inventory[item.key] || 0, Math.ceil(weeklyNeedAmount(state, item.key) * 2));
  }
}

function getLifestyleProfile(state) {
  return lifestyleProfiles.find((profile) => profile.key === state.lifestyleProfile) || lifestyleProfiles[1];
}

function essentialItems() {
  return mallItems.filter((item) => item.essential);
}

function requiredNeedsItems(state) {
  const items = [...essentialItems()];
  for (const petKey of state.pets) {
    const pet = getPetType(petKey);
    const food = mallItems.find((item) => item.key === pet.foodKey);
    if (food && !items.some((item) => item.key === food.key)) {
      items.push(food);
    }
  }
  return items;
}

function weeklyNeedAmount(state, key) {
  const baseNeed = getLifestyleProfile(state).weeklyNeeds[key] || 0;
  const petNeed = state.pets.reduce((sum, petKey) => {
    const pet = getPetType(petKey);
    return sum + (pet.foodKey === key ? pet.weeklyFood : 0);
  }, 0);
  return baseNeed + petNeed;
}

function getMissingNeedsForWeeks(state, weeks) {
  if (!shoppingRequired(state)) {
    return [];
  }
  return requiredNeedsItems(state).filter((item) => (state.inventory[item.key] || 0) + 1e-9 < weeklyNeedAmount(state, item.key) * weeks);
}

function consumeWeeklyNeeds(state) {
  for (const item of requiredNeedsItems(state)) {
    state.inventory[item.key] = Math.max(0, (state.inventory[item.key] || 0) - weeklyNeedAmount(state, item.key));
  }
}

function buyMallItem(state, key, quantity) {
  const item = mallItems.find((entry) => entry.key === key);
  if (!item) {
    return false;
  }
  if (!shoppingRequired(state)) {
    addLog("Shopping Blocked", "Your parents still handle shopping for the house.");
    return false;
  }
  if (item.adultOnly && state.age < 18) {
    addLog("Shopping Blocked", `${item.name} is 18+ only.`);
    return false;
  }
  if ((state.mallStock[key] || 0) < quantity) {
    addLog("Mall Stock", `${item.name} does not have enough stock for that purchase.`);
    return false;
  }
  const totalCost = item.price * quantity;
  if (state.cash < totalCost) {
    addLog("Mall Payment", `You do not have enough cash to buy ${quantity} ${item.unit}${quantity === 1 ? "" : "s"} of ${item.name}.`);
    return false;
  }
  state.cash -= totalCost;
  state.mallStock[key] -= quantity;
  state.inventory[key] = (state.inventory[key] || 0) + quantity;
  applyHealthPurchaseBoost(state, item, quantity);
  addLog("Shopping", `You bought ${quantity} ${item.unit}${quantity === 1 ? "" : "s"} of ${item.name} for ${money(totalCost)}.`);
  return true;
}

function buyAllOfMallItem(state, key) {
  const item = mallItems.find((entry) => entry.key === key);
  if (!item) {
    return false;
  }
  const stock = state.mallStock[key] || 0;
  if (stock <= 0) {
    addLog("Mall Stock", `${item.name} is out of stock.`);
    return false;
  }
  return buyMallItem(state, key, stock);
}

function healthItemBonus(state) {
  const medicine = state.inventory.coldMedicine || 0;
  const games = state.inventory.videoGames || 0;
  const medicineBoost = Math.min(0.35, medicine * 0.04);
  const gameBoost = Math.min(0.18, games * 0.015);
  return randomRange(0, medicineBoost + gameBoost);
}

function happyMoodBonus(state) {
  const games = state.inventory.videoGames || 0;
  const cashBuffer = state.cash > 15000 ? 0.08 : state.cash > 5000 ? 0.04 : 0;
  const petComfort = Math.min(0.12, state.pets.length * 0.025);
  const gameComfort = Math.min(0.16, games * 0.015);
  return cashBuffer + petComfort + gameComfort;
}

function applyHealthPurchaseBoost(state, item, quantity) {
  let healthGain = 0;
  if (item.key === "coldMedicine") {
    healthGain += randomRange(3, 6) * quantity;
  }
  if (item.category === "Entertainment") {
    healthGain += randomRange(1.5, 3.5) * quantity;
  }
  if (healthGain > 0) {
    state.health = clamp(state.health + healthGain, 0, 100);
  }
}

function canAdoptPetFromListing(state, pet) {
  if (!pet || state.pendingDecision || state.pets.length >= MAX_PETS) {
    return false;
  }
  if (state.age < 18 && !state.kickedOut) {
    return canRequestPetFromParents(state);
  }
  return state.cash >= pet.adoptionCost;
}

function getBuyAllPlan(state) {
  return getMissingNeedsForWeeks(state, 1).map((item) => ({
    item,
    quantity: Math.max(1, Math.ceil(weeklyNeedAmount(state, item.key) - (state.inventory[item.key] || 0)))
  }));
}

function getWholeMallBuyAllPlan(state) {
  return mallItems
    .filter((item) => !(item.adultOnly && state.age < 18))
    .map((item) => ({
      item,
      quantity: state.mallStock[item.key] || 0
    }))
    .filter(({ quantity }) => quantity > 0);
}

function canRequestPetFromParents(state) {
  return state.age < 18
    && !state.kickedOut
    && !state.pendingDecision
    && state.pets.length < MAX_PETS
    && state.totalWeeks >= state.lastPetRequestWeek + 26;
}

function requestPetFromParents(petKey) {
  if (!canRequestPetFromParents(state)) {
    return false;
  }

  const pet = getPetType(petKey);
  if (!pet || !availableFamilyPetListings(state).some((entry) => entry.key === petKey)) {
    return false;
  }
  state.lastPetRequestWeek = state.totalWeeks;
  const approvalChance = pet.source === "catBreeder" ? 0.55 : pet.source === "dogBreeder" ? 0.4 : 0.62;
  if (Math.random() < approvalChance) {
    adoptPet(state, petKey, true, "Pet Adoption");
  } else {
    state.health = clamp(state.health - 1, 0, 100);
    addLog("Pet Adoption", `You asked for a ${pet.name.toLowerCase()}, but your parents said no.`);
  }
  return true;
}

function adoptPet(state, petKey, familySponsored, logTitle) {
  const pet = getPetType(petKey);
  if (!pet) {
    return false;
  }
  if (state.pets.length >= MAX_PETS) {
    if (logTitle) {
      addLog(logTitle, "Your home already has as many pets as it can handle.");
    }
    return false;
  }
  if (!familySponsored && state.cash < pet.adoptionCost) {
    if (logTitle) {
      addLog(logTitle, `You could not afford the ${pet.name.toLowerCase()} adoption fee.`);
    }
    return false;
  }

  if (!familySponsored) {
    state.cash -= pet.adoptionCost;
  }
  state.pets.push(pet.key);
  removePetListing(state, pet.key);
  state.expenses = annualExpenses(state);
  state.health = clamp(state.health + Math.round(pet.healthBonus * 50), 0, 100);
  if (logTitle) {
    addLog(
      logTitle,
      familySponsored
        ? `I agreed to buy a ${pet.name.toLowerCase()} ${pet.species.toLowerCase()}.`
        : `I agreed to buy a ${pet.name.toLowerCase()} ${pet.species.toLowerCase()}. ${mallItems.find((item) => item.key === pet.foodKey).name} is now part of my required shopping.`
    );
  }
  return true;
}

function shoppingRequired(state) {
  return state.age >= 18 || state.kickedOut;
}

function petSourceGroups() {
  return [
    { key: "catBreeder", title: "Cat Breeder", copy: "Pure-breed kittens currently available from breeders." },
    { key: "dogBreeder", title: "Dog Breeder", copy: "Puppies currently available from dog breeders." },
    { key: "rescueCenter", title: "Pet Rescueing Center", copy: "Rescue animals available right now, including reptiles and small pets." }
  ];
}

function sourceLabel(source) {
  return petSourceGroups().find((group) => group.key === source)?.title || "Pet Source";
}

function samplePetKeys(source, count) {
  const pool = petCatalog.filter((pet) => pet.source === source).map((pet) => pet.key);
  const shuffled = shuffle(pool);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

function petListingTargetCount(source) {
  if (source === "catBreeder" || source === "dogBreeder") {
    return randomInt(2, 5);
  }
  return randomInt(4, 8);
}

function evolvePetListing(currentKeys, source) {
  const sourcePool = petCatalog.filter((pet) => pet.source === source).map((pet) => pet.key);
  const targetCount = petListingTargetCount(source);
  const next = [];
  const shuffledCurrent = shuffle(currentKeys.filter((key) => sourcePool.includes(key)));
  const keepChance = randomRange(0.2, 0.75);

  for (const key of shuffledCurrent) {
    if (Math.random() < keepChance) {
      next.push(key);
    }
  }

  const remainingPool = sourcePool.filter((key) => !next.includes(key));
  const shuffledRemaining = shuffle(remainingPool);
  while (next.length < targetCount && shuffledRemaining.length) {
    next.push(shuffledRemaining.pop());
  }

  return shuffle(next).slice(0, targetCount);
}

function availableFamilyPetListings(state) {
  return petSourceGroups()
    .flatMap((group) => state.petListings[group.key] || [])
    .map((petKey) => getPetType(petKey))
    .filter(Boolean);
}

function removePetListing(state, petKey) {
  for (const group of petSourceGroups()) {
    state.petListings[group.key] = (state.petListings[group.key] || []).filter((key) => key !== petKey);
  }
}

function totalInvested(state) {
  return markets.reduce((sum, market) => sum + holdingValue(state, market.key), 0);
}

function estimatedPropertyValue(state) {
  return Math.round(110000 + state.age * 2600);
}

function netWorth(state) {
  return Math.round(state.cash + totalInvested(state) + state.propertyUnits * estimatedPropertyValue(state) - state.debt);
}

function shareOfPortfolio(state, amount) {
  const total = totalInvested(state);
  if (total <= 0) {
    return "0% allocation";
  }
  return `${Math.round((amount / total) * 100)}% allocation`;
}

function holdingValue(state, key) {
  return state.portfolio[key].shares * state.markets[key].price;
}

function unrealizedPnL(state, key) {
  const holding = state.portfolio[key];
  if (!holding.shares) {
    return 0;
  }
  return holding.shares * (state.markets[key].price - holding.avgCost);
}

function profitClass(state, key) {
  return unrealizedPnL(state, key) >= 0 ? "good" : "bad";
}

function buyShares(state, key, shares, logAction = true) {
  const price = state.markets[key].price;
  const cost = shares * price;
  if (shares <= 0) {
    return false;
  }
  if (state.cash < cost) {
    if (logAction) {
      addLog("Trade Rejected", `You did not have enough cash to buy ${shares} shares of ${state.markets[key].name}.`);
    }
    return false;
  }

  const holding = state.portfolio[key];
  const existingCost = holding.shares * holding.avgCost;
  holding.shares += shares;
  holding.avgCost = (existingCost + cost) / holding.shares;
  state.cash -= cost;
  if (logAction) {
    addLog("Bought Shares", `You bought ${shares} shares of ${state.markets[key].name} for ${money(cost)}.`);
  }
  return true;
}

function sellShares(state, key, shares) {
  const holding = state.portfolio[key];
  if (shares <= 0) {
    return false;
  }
  if (holding.shares < shares) {
    addLog("Trade Rejected", `You do not own ${shares} shares of ${state.markets[key].name}.`);
    return false;
  }
  const proceeds = shares * state.markets[key].price;
  holding.shares -= shares;
  if (holding.shares === 0) {
    holding.avgCost = 0;
  }
  state.cash += proceeds;
  addLog("Sold Shares", `You sold ${shares} shares of ${state.markets[key].name} for ${money(proceeds)}.`);
  return true;
}

function sellAllShares(state, key, logAction = true) {
  const holding = state.portfolio[key];
  if (!holding.shares) {
    return 0;
  }
  const proceeds = holding.shares * state.markets[key].price;
  const soldShares = holding.shares;
  holding.shares = 0;
  holding.avgCost = 0;
  state.cash += proceeds;
  if (logAction) {
    addLog("Sold Shares", `You sold all ${soldShares.toFixed(2)} shares of ${state.markets[key].name} for ${money(proceeds)}.`);
  }
  return proceeds;
}

function sellWholePortfolio(state) {
  let totalProceeds = 0;
  let positionsClosed = 0;
  for (const market of markets) {
    const proceeds = sellAllShares(state, market.key, false);
    if (proceeds > 0) {
      totalProceeds += proceeds;
      positionsClosed += 1;
    }
  }
  if (!positionsClosed) {
    addLog("Trade Rejected", "You do not own any investments to sell.");
    return false;
  }
  addLog("Sold Portfolio", `You sold every investment position for ${money(totalProceeds)} across ${positionsClosed} holding${positionsClosed === 1 ? "" : "s"}.`);
  return true;
}

function addLog(title, body) {
  state.history.unshift({ title, body });
}

function persist() {
  localStorage.setItem("money-life-save", JSON.stringify(state));
}

function load() {
  const saved = localStorage.getItem("money-life-save");
  if (!saved) {
    return null;
  }
  try {
    return migrateState(JSON.parse(saved));
  } catch {
    return null;
  }
}

function startNewLife() {
  state = createState();
  updateMarketCycle(state);
  refreshBankOffers(state);
  addLog("New Life", `You were born into a new life. Parents paying college: ${state.parentsPayCollege ? "yes" : "no"}.`);
  addLog("Allowance", `Your allowance will start at age ${state.allowanceStartAge} and will be ${money(state.weeklyAllowance)} per week.`);
  addLog("Family", state.needsKindergarten ? "You will be going to preschool." : "You won't be going to preschool.");
  state.lastNetWorth = netWorth(state);
  render();
  persist();
}

function formatAge(state) {
  return `${state.age}y ${state.weekOfYear}w`;
}

function formatGraphTime(totalWeeks) {
  const years = Math.floor(totalWeeks / WEEKS_PER_YEAR);
  const weeks = totalWeeks % WEEKS_PER_YEAR;
  return `${years}y ${weeks}w`;
}

function formatQuantity(value) {
  return Number.isInteger(value) ? `${value}` : value.toFixed(1);
}

function getPetType(key) {
  return petCatalog.find((pet) => pet.key === key) || null;
}

function petSummary(state) {
  if (!state.pets.length) {
    return "None";
  }
  const counts = state.pets.reduce((map, key) => {
    map[key] = (map[key] || 0) + 1;
    return map;
  }, {});
  return Object.entries(counts)
    .map(([key, count]) => `${count} ${getPetType(key).name}${count === 1 ? "" : "s"}`)
    .join(", ");
}

function petPanelStatus(state) {
  if (state.age >= 18 || state.kickedOut) {
    if (state.pendingDecision) {
      return "Finish the current decision before adopting another pet.";
    }
    if (state.pets.length >= MAX_PETS) {
      return "Your household already has the maximum number of pets.";
    }
    return "You can directly adopt listed pets now. Pet yearly costs only apply once you live independently.";
  }
  if (state.pendingDecision) {
    return "Finish the current decision before asking your parents for a pet.";
  }
  if (state.pets.length >= MAX_PETS) {
    return "Your household already has the maximum number of pets.";
  }
  if (state.kickedOut) {
    return "You are on your own now. Parent pet requests are no longer available.";
  }
  if (state.age >= 18) {
    return "You are an adult now. Parent pet requests are no longer available.";
  }
  const weeksLeft = Math.max(0, state.lastPetRequestWeek + 26 - state.totalWeeks);
  if (weeksLeft > 0) {
    return `You asked recently. Wait ${weeksLeft} more week${weeksLeft === 1 ? "" : "s"} before asking again.`;
  }
  return "No pet actions available right now.";
}

function categoryLabel(item) {
  return item.adultOnly ? `${item.category} · 18+ only` : item.category;
}

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(Math.round(value));
}

function percent(value) {
  return `${value >= 0 ? "+" : ""}${(value * 100).toFixed(1)}%`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomRange(min, max) {
  return Math.random() * (max - min) + min;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = randomInt(0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function migrateState(saved) {
  const next = { ...createState(), ...saved };
  next.weekOfYear = Number.isInteger(saved.weekOfYear) ? saved.weekOfYear : 0;
  next.totalWeeks = Number.isInteger(saved.totalWeeks) ? saved.totalWeeks : next.age * WEEKS_PER_YEAR + next.weekOfYear;
  next.markets = Object.fromEntries(markets.map((market) => {
    const existing = saved.markets?.[market.key] || {};
    return [market.key, {
      ...market,
      expected: typeof existing.expected === "number" ? existing.expected : market.baseReturn,
      price: typeof existing.price === "number" ? existing.price : market.startingPrice,
      momentum: typeof existing.momentum === "number" ? existing.momentum : randomRange(-0.015, 0.015)
    }];
  }));
  next.marketHistory = Object.fromEntries(markets.map((market) => {
    const savedHistory = Array.isArray(saved.marketHistory?.[market.key]) ? saved.marketHistory[market.key].filter((value) => typeof value === "number" && Number.isFinite(value)) : [];
    return [market.key, savedHistory.length ? savedHistory : [next.markets[market.key].price]];
  }));
  next.selectedMarket = typeof saved.selectedMarket === "string" && markets.some((market) => market.key === saved.selectedMarket)
    ? saved.selectedMarket
    : null;
  next.selectedMarketSection = typeof saved.selectedMarketSection === "string" ? saved.selectedMarketSection : null;

  const migratedPortfolio = createEmptyPortfolio();
  for (const market of markets) {
    const oldHolding = saved.portfolio?.[market.key];
    if (typeof oldHolding === "number") {
      migratedPortfolio[market.key] = {
        shares: oldHolding / next.markets[market.key].price,
        avgCost: next.markets[market.key].price
      };
    } else if (oldHolding && typeof oldHolding === "object") {
      migratedPortfolio[market.key] = {
        shares: Number(oldHolding.shares) || 0,
        avgCost: Number(oldHolding.avgCost) || 0
      };
    }
  }
  next.portfolio = migratedPortfolio;
  next.inventory = { ...createEmptyInventory(), ...(saved.inventory || {}) };
  next.mallStock = { ...createMallStock(), ...(saved.mallStock || {}) };
  next.petListings = {
    ...createPetListings(),
    ...(saved.petListings || {})
  };
  next.pendingDecision = saved.pendingDecision || null;
  next.gamblingProfit = Number(saved.gamblingProfit) || 0;
  next.lastGambleResult = saved.lastGambleResult || "No bets yet";
  next.lifestyleProfile = typeof saved.lifestyleProfile === "string" ? saved.lifestyleProfile : pick(lifestyleProfiles).key;
  next.kickedOut = Boolean(saved.kickedOut);
  next.debtRate = Number.isFinite(saved.debtRate) ? saved.debtRate : next.debtRate;
  next.allowanceStartAge = Number.isInteger(saved.allowanceStartAge) ? saved.allowanceStartAge : next.allowanceStartAge;
  next.weeklyAllowance = Number.isFinite(saved.weeklyAllowance) ? saved.weeklyAllowance : next.weeklyAllowance;
  next.worldStressWeeks = Number.isInteger(saved.worldStressWeeks) ? saved.worldStressWeeks : 0;
  next.pets = Array.isArray(saved.pets) ? saved.pets.filter((petKey) => petCatalog.some((pet) => pet.key === petKey)).slice(0, MAX_PETS) : [];
  next.lastPetRequestWeek = Number.isInteger(saved.lastPetRequestWeek) ? saved.lastPetRequestWeek : -52;
  next.smarts = clamp(Number(saved.smarts) || next.smarts, 0, 100);
  next.educationLevel = typeof saved.educationLevel === "string" ? saved.educationLevel : inferEducationLevel(next.education);
  next.educationHistory = Array.isArray(saved.educationHistory) && saved.educationHistory.length
    ? saved.educationHistory.map((entry) => ({
      label: entry.label || next.education,
      level: entry.level || inferEducationLevel(entry.label || next.education),
      startAge: Number.isFinite(entry.startAge) ? entry.startAge : 0,
      endAge: Number.isFinite(entry.endAge) ? entry.endAge : null
    }))
    : [createEducationHistoryEntry(next.education, next.educationLevel, 0)];
  next.universityProgram = typeof saved.universityProgram === "string" ? saved.universityProgram : null;
  next.universityGraduationAge = Number.isFinite(saved.universityGraduationAge) ? saved.universityGraduationAge : null;
  next.bankOffers = Array.isArray(saved.bankOffers)
    ? saved.bankOffers
      .filter((offer) => Number.isFinite(offer.amount) && Number.isFinite(offer.rate))
      .map((offer, index) => ({
        id: typeof offer.id === "string" ? offer.id : `loan-migrated-${index}`,
        amount: offer.amount,
        rate: offer.rate
      }))
    : [];
  if (!next.bankOffers.length) {
    refreshBankOffers(next);
  }
  return next;
}

el.advanceWeek.addEventListener("click", () => advanceTime(1));
el.advanceTwoWeeks.addEventListener("click", () => advanceTime(2));
el.advanceMonth.addEventListener("click", () => advanceTime(4));
el.advanceYear.addEventListener("click", () => advanceTime(52));
el.newLife.addEventListener("click", startNewLife);
el.coinFlip.addEventListener("click", () => gamble("coinFlip"));
el.slotsSpin.addEventListener("click", () => gamble("slots"));
el.highRoller.addEventListener("click", () => gamble("highRoller"));
el.coinflipHeads.addEventListener("click", () => resolveCoinflipChoice("heads"));
el.coinflipTails.addEventListener("click", () => resolveCoinflipChoice("tails"));
el.coinflipModalClose.addEventListener("click", closeCoinflipModal);
el.coinflipModal.addEventListener("click", (event) => {
  if (event.target.hasAttribute("data-coinflip-close")) {
    closeCoinflipModal();
  }
});
el.mallBuyAll.addEventListener("click", () => {
  buyAllMallNeeds(state);
  render();
  persist();
});
el.marketSellAll.addEventListener("click", () => {
  sellWholePortfolio(state);
  render();
  persist();
});
el.shoppingToggle.addEventListener("click", () => {
  el.shoppingDrawer.classList.toggle("hidden");
});
el.career.addEventListener("click", openCareerModal);
el.careerModalClose.addEventListener("click", closeCareerModal);
el.careerModal.addEventListener("click", (event) => {
  if (event.target.hasAttribute("data-career-modal-close")) {
    closeCareerModal();
  }
});
el.education.addEventListener("click", openEducationModal);
el.educationModalClose.addEventListener("click", closeEducationModal);
el.educationModal.addEventListener("click", (event) => {
  if (event.target.hasAttribute("data-modal-close")) {
    closeEducationModal();
  }
});
for (const panel of accordionPanels) {
  const toggle = panel.querySelector("[data-accordion-toggle]");
  panel.dataset.open = "false";
  toggle.addEventListener("click", () => {
    toggleAccordion(panel);
  });
}

state = load() || createState();
if (!state.history.length) {
  updateMarketCycle(state);
  refreshBankOffers(state);
  addLog("New Life", `You were born into a new life. Parents paying college: ${state.parentsPayCollege ? "yes" : "no"}.`);
  addLog("Allowance", `Your allowance will start at age ${state.allowanceStartAge} and will be ${money(state.weeklyAllowance)} per week.`);
  addLog("Family", state.needsKindergarten ? "You will be going to preschool." : "You won't be going to preschool.");
  state.lastNetWorth = netWorth(state);
  persist();
}
if (!state.bankOffers.length) {
  refreshBankOffers(state);
}
setAccordionOpen(null);
renderCoinflipModal();
render();
