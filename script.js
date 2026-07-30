const WEEKS_PER_YEAR = 52;

const careers = [
  { title: "Retail Worker", salary: 28000, education: "None" },
  { title: "Sales Rep", salary: 42000, education: "None" },
  { title: "Software Engineer", salary: 78000, education: "College" },
  { title: "Investment Analyst", salary: 92000, education: "College" },
  { title: "Doctor", salary: 140000, education: "Graduate" },
  { title: "Founder", salary: 50000, education: "None" }
];

const markets = [
  { key: "indexFund", name: "Index Fund", baseReturn: 0.08, volatility: 0.12, startingPrice: 120 },
  { key: "growthStocks", name: "Growth Stocks", baseReturn: 0.12, volatility: 0.24, startingPrice: 85 },
  { key: "crypto", name: "Crypto", baseReturn: 0.18, volatility: 0.5, startingPrice: 40 },
  { key: "bonds", name: "Bonds", baseReturn: 0.04, volatility: 0.04, startingPrice: 60 },
  { key: "rental", name: "REIT Basket", baseReturn: 0.09, volatility: 0.1, startingPrice: 150 }
];

const mallItems = [
  { key: "toiletPaper", name: "Toilet Paper", category: "Toiletries", price: 1.25, essential: true, unit: "roll", stockMin: 40, stockMax: 120 },
  { key: "paperTowels", name: "Paper Towels", category: "Household", price: 2.75, essential: false, unit: "roll", stockMin: 24, stockMax: 80 },
  { key: "soap", name: "Soap", category: "Toiletries", price: 2.8, essential: true, unit: "bar", stockMin: 20, stockMax: 80 },
  { key: "toothpaste", name: "Toothpaste", category: "Toiletries", price: 3.5, essential: true, unit: "tube", stockMin: 10, stockMax: 30 },
  { key: "shampoo", name: "Shampoo", category: "Toiletries", price: 6.5, essential: true, unit: "bottle", stockMin: 10, stockMax: 24 },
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

const el = {
  name: document.querySelector("#name"),
  age: document.querySelector("#age"),
  career: document.querySelector("#career"),
  education: document.querySelector("#education"),
  health: document.querySelector("#health"),
  risk: document.querySelector("#risk"),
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
  shoppingWidget: document.querySelector("#shopping-widget"),
  shoppingToggle: document.querySelector("#shopping-toggle"),
  shoppingDrawer: document.querySelector("#shopping-drawer"),
  shoppingBadge: document.querySelector("#shopping-badge"),
  needsStatus: document.querySelector("#needs-status"),
  needsList: document.querySelector("#needs-list"),
  inventoryList: document.querySelector("#inventory-list"),
  marketList: document.querySelector("#market-list"),
  portfolioList: document.querySelector("#portfolio-list"),
  tradeList: document.querySelector("#trade-list"),
  mallList: document.querySelector("#mall-list"),
  gamblingStake: document.querySelector("#gambling-stake"),
  coinFlip: document.querySelector("#coin-flip"),
  slotsSpin: document.querySelector("#slots-spin"),
  highRoller: document.querySelector("#high-roller"),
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

function createState() {
  const firstNames = ["Alex", "Jordan", "Taylor", "Morgan", "Casey", "Riley", "Avery", "Cameron"];
  const lastNames = ["Stone", "Vale", "Mercer", "Cross", "Rowe", "Quinn", "Hart", "Sloan"];
  const riskProfile = pick(["Low", "Balanced", "High"]);
  const parentsPayCollege = Math.random() < 0.42;
  const kindergartenRoll = randomInt(1, 6);

  return {
    name: `${pick(firstNames)} ${pick(lastNames)}`,
    age: 0,
    weekOfYear: 0,
    totalWeeks: 0,
    health: randomInt(78, 98),
    risk: riskProfile,
    education: "Infant",
    educationProgress: 0,
    parentsPayCollege,
    kindergartenRoll,
    needsKindergarten: kindergartenRoll >= 4,
    kindergartenResolved: false,
    adulthoodStarted: false,
    kickedOut: false,
    lifestyleProfile: pick(lifestyleProfiles).key,
    cash: 0,
    salary: 0,
    debt: 0,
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
      price: market.startingPrice
    }])),
    portfolio: createEmptyPortfolio(),
    inventory: createEmptyInventory(),
    mallStock: createMallStock(),
    pendingDecision: null,
    gamblingProfit: 0,
    lastGambleResult: "No bets yet",
    lastNetWorth: 0,
    history: []
  };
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
    }
    if (state.totalWeeks % 2 === 0) {
      restockMall(state);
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

    if (state.age >= 18 && state.cash > 5000 && state.totalWeeks % 4 === 0) {
      autoInvest(state);
    }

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

  addLog(
    `Age ${formatAge(state)}`,
    state.age >= 18
      ? `${processedWeeks} week${processedWeeks === 1 ? "" : "s"} passed. Salary ${money(state.salary)}, net worth ${money(currentNetWorth)}.`
      : `${processedWeeks} week${processedWeeks === 1 ? "" : "s"} passed in ${state.education}. Cash ${money(state.cash)}, net worth ${money(currentNetWorth)}.`
  );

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
    if (state.age === 22 || state.age === 26 || Math.random() < 0.16 + state.careerMomentum) {
      pickCareer(state);
    }
    const salaryGrowth = 1.02 + Math.random() * 0.05 + state.careerMomentum;
    state.salary = Math.round(state.salary * salaryGrowth);
    state.expenses = annualExpenses(state);
  }
}

function resolveEducation(state) {
  if (state.age === 4 && !state.kindergartenResolved) {
    state.kindergartenResolved = true;
    if (state.needsKindergarten) {
      state.education = "Kindergarten";
      addLog("Kindergarten Roll", `You rolled a ${state.kindergartenRoll}. Your parents enrolled you in kindergarten.`);
    } else {
      state.education = "Home Childhood";
      addLog("Kindergarten Roll", `You rolled a ${state.kindergartenRoll}. You skipped kindergarten.`);
    }
  }

  if (state.age === 5) {
    state.education = "Primary School";
  } else if (state.age === 12) {
    state.education = "Middle School";
  } else if (state.age === 14) {
    state.education = "High School";
  }

  if (state.age < 22 && state.educationProgress >= 40 && state.education === "High School") {
    state.education = "College";
    if (state.parentsPayCollege) {
      addLog("College", "Your parents agreed to pay for college. You avoided tuition debt.");
    } else {
      state.debt += 18000;
      addLog("College", "You got into college, but your parents are not paying. Tuition debt started.");
    }
    state.salary += 10000;
    addLog("Education", "You entered college. Your income ceiling improved.");
  }

  if (state.age >= 24 && state.educationProgress >= 82 && state.education === "College") {
    state.education = "Graduate";
    if (!state.parentsPayCollege) {
      state.debt += 35000;
    }
    state.salary += 18000;
    addLog(
      "Education",
      state.parentsPayCollege
        ? "You finished graduate school with family backing. Higher upside, no tuition debt."
        : "You finished graduate school. Higher upside, larger debt."
    );
  }
}

function runChildhoodWeek(state) {
  state.salary = 0;
  state.expenses = 0;
  if (state.age < 5) {
    state.education = state.age === 0 ? "Infant" : "Early Childhood";
  }
  if (state.age >= 8) {
    state.cash += randomInt(2, 24);
  }
  if (state.age >= 14) {
    state.cash += randomInt(12, 70);
  }
}

function startIndependentLiving(state) {
  if (state.adulthoodStarted) {
    return;
  }
  state.adulthoodStarted = true;
  state.career = "Entry-Level Worker";
  state.salary = Math.max(state.salary, 24000);
  pickCareer(state);
  state.expenses = annualExpenses(state);
  state.cash += randomInt(2000, 9000);
  seedStarterHouse(state);
  addLog("Independent Living", `${state.kickedOut ? "Your parents kicked you out early." : "You turned 18 and moved into your own place."} Weekly shopping now matters. Lifestyle: ${getLifestyleProfile(state).label}.`);
}

function annualExpenses(state) {
  return Math.round((12000 + state.age * 520 + state.salary * 0.18) * state.lifestyle);
}

function weeklyHealthChange(state) {
  if (state.age < 18 && !state.kickedOut) {
    return randomRange(-0.08, 0.04);
  }
  if (state.age < 18 && state.kickedOut) {
    return randomRange(-0.18, 0.02);
  }
  return -(randomRange(0.1, 0.8)) + (state.lifestyle > 1.1 ? 0.2 : 0);
}

function pickCareer(state) {
  const options = careers.filter((career) => {
    if (career.education === "Graduate") {
      return state.education === "Graduate";
    }
    if (career.education === "College") {
      return state.education === "College" || state.education === "Graduate";
    }
    return true;
  });
  const selected = pick(options);
  state.career = selected.title;
  state.salary = Math.max(state.salary, selected.salary);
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
    const cycleShift = state.marketCycle === "bull" ? 0.08 : state.marketCycle === "bear" ? -0.12 : 0;
    market.expected = market.baseReturn + cycleShift + randomRange(-market.volatility * 0.5, market.volatility * 0.5);
  }
}

function applyInvestmentReturns(state) {
  let total = 0;
  for (const market of markets) {
    const marketState = state.markets[market.key];
    const weeklyRate = marketState.expected / WEEKS_PER_YEAR + randomRange(-market.volatility / 104, market.volatility / 104);
    const oldPrice = marketState.price;
    marketState.price = Math.max(5, marketState.price * (1 + weeklyRate));
    const holding = state.portfolio[market.key];
    if (holding.shares) {
      total += holding.shares * (marketState.price - oldPrice);
    }
  }
  return total;
}

function applyPassiveIncome(state) {
  const rentYield = state.propertyUnits * randomInt(135, 230);
  const reitYield = holdingValue(state, "rental") * (0.025 / WEEKS_PER_YEAR);
  return rentYield + reitYield;
}

function handleDebt(state) {
  if (state.debt <= 0) {
    return;
  }
  const interest = state.debt * (0.06 / WEEKS_PER_YEAR);
  const payment = Math.min(state.cash > 0 ? state.cash * 0.03 : 0, interest + 150);
  state.debt = Math.max(0, state.debt + interest - payment);
  state.cash -= payment;
}

function autoInvest(state) {
  const investable = Math.max(0, state.cash - 5000);
  if (investable <= 0) {
    return;
  }
  const weights = state.risk === "High"
    ? { indexFund: 0.25, growthStocks: 0.35, crypto: 0.25, bonds: 0.05, rental: 0.1 }
    : state.risk === "Low"
      ? { indexFund: 0.3, growthStocks: 0.15, crypto: 0.02, bonds: 0.43, rental: 0.1 }
      : { indexFund: 0.35, growthStocks: 0.25, crypto: 0.1, bonds: 0.2, rental: 0.1 };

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
    ? { indexFund: 0.24, growthStocks: 0.38, crypto: 0.22, bonds: 0.04, rental: 0.12 }
    : state.risk === "Low"
      ? { indexFund: 0.28, growthStocks: 0.14, crypto: 0.03, bonds: 0.43, rental: 0.12 }
      : { indexFund: 0.35, growthStocks: 0.25, crypto: 0.1, bonds: 0.18, rental: 0.12 };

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
  }
}

function maybeKickOutEvent(state) {
  if (state.kickedOut || state.adulthoodStarted || state.age < 16 || state.age >= 18) {
    return;
  }
  if (Math.random() < 0.006) {
    state.kickedOut = true;
    state.career = "Teen On Their Own";
    state.salary = Math.max(state.salary, 12000);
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
  el.risk.textContent = state.risk;
  el.netWorth.textContent = money(currentNetWorth);
  el.cash.textContent = money(state.cash);
  el.investments.textContent = money(totalInvested(state));
  el.property.textContent = `${money(state.propertyUnits * estimatedPropertyValue(state))} / ${state.propertyUnits} owned`;
  el.debt.textContent = money(state.debt);
  el.salary.textContent = money(state.salary);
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
  renderNeeds();
  renderInventory();
  renderMarkets();
  renderPortfolio();
  renderTradeList();
  renderMall();
  renderGambling();
  renderLog();
}

function renderDecisionPanel() {
  const decision = state.pendingDecision;
  if (!decision) {
    el.decisionEmpty.classList.remove("hidden");
    el.decisionCard.classList.add("hidden");
    el.decisionOptions.innerHTML = "";
    return;
  }

  el.decisionEmpty.classList.add("hidden");
  el.decisionCard.classList.remove("hidden");
  setAccordionOpen(accordionPanels[0] || null);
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

  for (const item of essentialItems()) {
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
  for (const market of markets) {
    const current = state.markets[market.key];
    const card = document.createElement("div");
    card.className = "market-card";
    card.innerHTML = `
      <div>
        <div class="market-name">${current.name}</div>
        <div class="mono">${money(current.price)} per share</div>
      </div>
      <div>
        <div class="${current.expected >= 0 ? "good" : "bad"}">${percent(current.expected)}</div>
        <div class="mono">${Math.round(market.volatility * 100)}% volatility</div>
      </div>
    `;
    el.marketList.appendChild(card);
  }
}

function renderPortfolio() {
  el.portfolioList.innerHTML = "";
  for (const market of markets) {
    const holding = state.portfolio[market.key];
    const amount = holdingValue(state, market.key);
    const card = document.createElement("div");
    card.className = "portfolio-card";
    card.innerHTML = `
      <div>
        <div class="portfolio-name">${market.name}</div>
        <div class="mono">${holding.shares.toFixed(1)} shares · ${shareOfPortfolio(state, amount)}</div>
      </div>
      <div>${money(amount)}</div>
    `;
    el.portfolioList.appendChild(card);
  }
}

function renderTradeList() {
  el.tradeList.innerHTML = "";
  const disabled = state.age < 8 || Boolean(state.pendingDecision);
  for (const market of markets) {
    const current = state.markets[market.key];
    const holding = state.portfolio[market.key];
    const card = document.createElement("div");
    card.className = "trade-card";
    card.innerHTML = `
      <div class="trade-head">
        <div>
          <div class="portfolio-name">${market.name}</div>
          <div class="mono">${money(current.price)} / share</div>
        </div>
        <div class="${profitClass(state, market.key)}">${money(unrealizedPnL(state, market.key))}</div>
      </div>
      <div class="trade-metrics">
        <span>${holding.shares.toFixed(1)} shares</span>
        <span>${money(holdingValue(state, market.key))} market value</span>
        <span>Avg ${money(holding.avgCost || 0)}</span>
      </div>
      <div class="trade-controls">
        <input type="number" min="1" step="1" value="1" data-trade-input="${market.key}">
        <button class="buy-btn" data-trade-action="buy" data-market="${market.key}" ${disabled ? "disabled" : ""}>Buy</button>
        <button class="sell-btn" data-trade-action="sell" data-market="${market.key}" ${disabled ? "disabled" : ""}>Sell</button>
      </div>
    `;
    el.tradeList.appendChild(card);
  }

  el.tradeList.querySelectorAll("button[data-trade-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.market;
      const input = el.tradeList.querySelector(`[data-trade-input="${key}"]`);
      const shares = Math.max(1, Number.parseInt(input.value, 10) || 1);
      if (button.dataset.tradeAction === "buy") {
        buyShares(state, key, shares, true);
      } else {
        sellShares(state, key, shares);
      }
      render();
      persist();
    });
  });
}

function renderMall() {
  el.mallList.innerHTML = "";
  const mallLocked = !shoppingRequired(state) || Boolean(state.pendingDecision);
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
}

function renderGambling() {
  const disabled = state.age < 18 || Boolean(state.pendingDecision);
  el.gamblingStake.disabled = disabled;
  el.coinFlip.disabled = disabled;
  el.slotsSpin.disabled = disabled;
  el.highRoller.disabled = disabled;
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
  handleDecisionOutcome(decision, optionKey);
  state.pendingDecision = null;
}

function handleDecisionOutcome(decision, optionKey) {
  switch (decision.type) {
    case "familyEmergency":
      resolveFamilyEmergency(decision.payload.cost, optionKey);
      break;
    case "studyTrack":
      resolveStudyTrack(optionKey);
      break;
    case "propertyOpportunity":
      resolvePropertyOpportunity(decision.payload, optionKey);
      break;
    case "businessOpportunity":
      resolveBusinessOpportunity(optionKey);
      break;
    default:
      break;
  }
}

function resolveFamilyEmergency(cost, optionKey) {
  if (optionKey === "pay") {
    if (state.cash >= cost) {
      state.cash -= cost;
      state.health = clamp(state.health + 2, 0, 100);
      addLog("Family Emergency", `You covered ${money(cost)} for your family and took the financial hit.`);
    } else {
      state.health = clamp(state.health - 5, 0, 100);
      addLog("Family Emergency", "You wanted to help, but did not have enough cash to cover the emergency.");
    }
    return;
  }
  state.health = clamp(state.health - 8, 0, 100);
  addLog("Family Emergency", "You ignored the emergency. Cash stayed intact, but the fallout hurt you.");
}

function resolveStudyTrack(optionKey) {
  if (optionKey === "study") {
    state.educationProgress += 16;
    state.health = clamp(state.health - 2, 0, 100);
    addLog("School Pressure", "You pushed hard academically and improved your future prospects.");
    return;
  }
  state.educationProgress += 5;
  state.health = clamp(state.health + 1, 0, 100);
  addLog("School Pressure", "You coasted through the stretch and protected your health.");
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

function gamble(gameType) {
  const stake = Number.parseInt(el.gamblingStake.value, 10) || 500;
  if (state.age < 18) {
    addLog("Gambling Blocked", "You must be 18 or older to gamble.");
    render();
    return;
  }
  if (state.pendingDecision) {
    addLog("Gambling Blocked", "Resolve the active life decision before gambling.");
    render();
    return;
  }
  if (state.cash < stake) {
    addLog("Gambling Blocked", `You do not have enough cash to risk ${money(stake)}.`);
    render();
    return;
  }

  let net = 0;
  if (gameType === "coinFlip") {
    net = Math.random() < 0.48 ? stake : -stake;
  } else if (gameType === "slots") {
    const roll = Math.random();
    net = roll < 0.08 ? stake * 4 : roll < 0.28 ? stake : -stake;
  } else if (gameType === "highRoller") {
    const roll = Math.random();
    net = roll < 0.12 ? stake * 8 : roll < 0.27 ? stake * 2 : -stake;
  }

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

function createEmptyPortfolio() {
  return Object.fromEntries(markets.map((market) => [market.key, { shares: 0, avgCost: 0 }]));
}

function createEmptyInventory() {
  return Object.fromEntries(mallItems.map((item) => [item.key, 0]));
}

function createMallStock() {
  return Object.fromEntries(mallItems.map((item) => [item.key, randomInt(item.stockMin, item.stockMax)]));
}

function restockMall(state) {
  for (const item of mallItems) {
    state.mallStock[item.key] = randomInt(item.stockMin, item.stockMax);
  }
}

function seedStarterHouse(state) {
  for (const item of essentialItems()) {
    state.inventory[item.key] = Math.max(state.inventory[item.key] || 0, Math.ceil(weeklyNeedAmount(state, item.key) * 2));
  }
}

function getLifestyleProfile(state) {
  return lifestyleProfiles.find((profile) => profile.key === state.lifestyleProfile) || lifestyleProfiles[1];
}

function essentialItems() {
  return mallItems.filter((item) => item.essential);
}

function weeklyNeedAmount(state, key) {
  return getLifestyleProfile(state).weeklyNeeds[key] || 0;
}

function getMissingNeedsForWeeks(state, weeks) {
  if (!shoppingRequired(state)) {
    return [];
  }
  return essentialItems().filter((item) => (state.inventory[item.key] || 0) + 1e-9 < weeklyNeedAmount(state, item.key) * weeks);
}

function consumeWeeklyNeeds(state) {
  for (const item of essentialItems()) {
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
  addLog("Shopping", `You bought ${quantity} ${item.unit}${quantity === 1 ? "" : "s"} of ${item.name} for ${money(totalCost)}.`);
  return true;
}

function shoppingRequired(state) {
  return state.age >= 18 || state.kickedOut;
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
  addLog("New Life", `You were born into a new life. Parents paying college: ${state.parentsPayCollege ? "yes" : "no"}.`);
  addLog("Family", `Kindergarten will be decided by a dice roll at age 4. Current roll prepared: ${state.kindergartenRoll}.`);
  state.lastNetWorth = netWorth(state);
  render();
  persist();
}

function formatAge(state) {
  return `${state.age}y ${state.weekOfYear}w`;
}

function formatQuantity(value) {
  return Number.isInteger(value) ? `${value}` : value.toFixed(1);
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
      price: typeof existing.price === "number" ? existing.price : market.startingPrice
    }];
  }));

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
  next.pendingDecision = saved.pendingDecision || null;
  next.gamblingProfit = Number(saved.gamblingProfit) || 0;
  next.lastGambleResult = saved.lastGambleResult || "No bets yet";
  next.lifestyleProfile = typeof saved.lifestyleProfile === "string" ? saved.lifestyleProfile : pick(lifestyleProfiles).key;
  next.kickedOut = Boolean(saved.kickedOut);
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
el.shoppingToggle.addEventListener("click", () => {
  el.shoppingDrawer.classList.toggle("hidden");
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
  addLog("New Life", `You were born into a new life. Parents paying college: ${state.parentsPayCollege ? "yes" : "no"}.`);
  addLog("Family", `Kindergarten will be decided by a dice roll at age 4. Current roll prepared: ${state.kindergartenRoll}.`);
  state.lastNetWorth = netWorth(state);
  persist();
}
setAccordionOpen(null);
render();
