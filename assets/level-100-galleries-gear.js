(() => {
  const rows = [
    ["galleries-fire-hat", "Charred Mantle of the Burn", "hat", "Fire", { FireDamage: 24, FireArmorPiercing: 4, MaxHealth: 423, FireAccuracy: 6, FireCriticalHit: 132, AllBlock: 56, MythDamage: 13, AllReduceDamage: 7, MythArmorPiercing: 3 }],
    ["galleries-fire-robe", "Devil's Flower Vestment", "robe", "Fire", { FireArmorPiercing: 7, FireDamage: 18, AllReduceDamage: 10, FireAccuracy: 8, FireCriticalHit: 84, AllBlock: 73, MythDamage: 15, MaxHealth: 404, MythArmorPiercing: 3 }],
    ["galleries-fire-boots", "Kermes Fire Walkers", "boots", "Fire", { FireDamage: 26, FireArmorPiercing: 5, MaxHealth: 349, FireAccuracy: 4, FireCriticalHit: 84, AllBlock: 109, MythDamage: 16, AllReduceDamage: 7, MythArmorPiercing: 3 }],
    ["galleries-fire-wand", "Sword and Shield of Embers", "wand", "Fire", { FireDamage: 19, AllBlock: 63, FireCriticalHit: 108, FireArmorPiercing: 6, MythDamage: 11, PowerPipCount: 1 }],
    ["galleries-ice-hat", "Mantis Helm of Cold Truth", "hat", "Ice", { IceDamage: 20, IceArmorPiercing: 3, MaxHealth: 503, IceAccuracy: 6, IceCriticalHit: 104, AllBlock: 66, DeathDamage: 14, AllReduceDamage: 10, DeathArmorPiercing: 2 }],
    ["galleries-ice-robe", "Frozen In Time Armor", "robe", "Ice", { IceArmorPiercing: 2, IceDamage: 20, AllReduceDamage: 15, IceAccuracy: 6, IceCriticalHit: 61, AllBlock: 87, DeathDamage: 15, MaxHealth: 483, DeathArmorPiercing: 2 }],
    ["galleries-ice-boots", "Boots of the QuietBlade", "boots", "Ice", { IceDamage: 22, IceArmorPiercing: 3, MaxHealth: 404, IceAccuracy: 4, IceCriticalHit: 82, AllBlock: 129, DeathDamage: 15, AllReduceDamage: 9, DeathArmorPiercing: 3 }],
    ["galleries-ice-wand", "Frostbound Sword and Shield", "wand", "Ice", { IceDamage: 15, AllBlock: 71, IceCriticalHit: 99, IceArmorPiercing: 4, DeathDamage: 11, PowerPipCount: 1 }],
    ["galleries-storm-hat", "Burrower Crown of Thunder", "hat", "Storm", { StormDamage: 23, StormArmorPiercing: 4, MaxHealth: 392, StormAccuracy: 8, StormCriticalHit: 143, AllBlock: 51, LifeDamage: 12, AllReduceDamage: 6, LifeArmorPiercing: 2 }],
    ["galleries-storm-robe", "Digger's Brimstone Plate", "robe", "Storm", { StormArmorPiercing: 5, StormDamage: 23, AllReduceDamage: 9, StormAccuracy: 9, StormCriticalHit: 93, AllBlock: 67, LifeDamage: 15, MaxHealth: 360, LifeArmorPiercing: 2 }],
    ["galleries-storm-boots", "Mouse Shoes of Ingenuity", "boots", "Storm", { StormDamage: 26, StormArmorPiercing: 4, MaxHealth: 309, StormAccuracy: 5, StormCriticalHit: 97, AllBlock: 99, LifeDamage: 14, AllReduceDamage: 7, LifeArmorPiercing: 2 }],
    ["galleries-storm-wand", "Sandstorm Sword and Shield", "wand", "Storm", { StormDamage: 19, AllBlock: 59, StormCriticalHit: 118, StormArmorPiercing: 6, LifeDamage: 9, PowerPipCount: 1 }],
    ["galleries-life-hat", "Mantis Cover of Readiness", "hat", "Life", { LifeDamage: 20, LifeArmorPiercing: 3, MaxHealth: 551, LifeAccuracy: 5, LifeCriticalHit: 112, AllBlock: 63, FireDamage: 15, AllReduceDamage: 7, FireArmorPiercing: 3 }],
    ["galleries-life-robe", "Mouse Armor of Persistence", "robe", "Life", { LifeArmorPiercing: 3, LifeDamage: 20, AllReduceDamage: 14, LifeAccuracy: 6, LifeCriticalHit: 71, AllBlock: 82, FireDamage: 14, MaxHealth: 528, FireArmorPiercing: 4 }],
    ["galleries-life-boots", "Leaf Shield Clogs of Vigor", "boots", "Life", { LifeDamage: 23, LifeArmorPiercing: 3, MaxHealth: 440, LifeAccuracy: 4, LifeCriticalHit: 81, AllBlock: 123, FireDamage: 16, AllReduceDamage: 9, FireArmorPiercing: 3 }],
    ["galleries-life-wand", "Sword and Shield of Vigor", "wand", "Life", { LifeDamage: 14, AllBlock: 69, LifeCriticalHit: 100, LifeArmorPiercing: 4, FireDamage: 12, PowerPipCount: 1 }],
    ["galleries-death-hat", "Fallen Knight Death Mask", "hat", "Death", { DeathDamage: 23, DeathArmorPiercing: 4, MaxHealth: 404, DeathAccuracy: 6, DeathCriticalHit: 122, AllBlock: 60, StormDamage: 14, AllReduceDamage: 10, StormArmorPiercing: 2 }],
    ["galleries-death-robe", "Grave Digger Drone's Tunic", "robe", "Death", { DeathArmorPiercing: 4, DeathDamage: 20, AllReduceDamage: 15, DeathAccuracy: 6, DeathCriticalHit: 77, AllBlock: 79, StormDamage: 17, MaxHealth: 398, StormArmorPiercing: 3 }],
    ["galleries-death-boots", "Mouse Boots of Mourning", "boots", "Death", { DeathDamage: 25, DeathArmorPiercing: 4, MaxHealth: 313, DeathAccuracy: 4, DeathCriticalHit: 84, AllBlock: 116, StormDamage: 16, AllReduceDamage: 8, StormArmorPiercing: 2 }],
    ["galleries-death-wand", "Sword and Shield of Havoc", "wand", "Death", { DeathDamage: 17, AllBlock: 66, DeathCriticalHit: 101, DeathArmorPiercing: 5, StormDamage: 12, PowerPipCount: 1 }],
    ["galleries-myth-hat", "Digger Drone Helm of Duty", "hat", "Myth", { MythDamage: 21, MythArmorPiercing: 4, MaxHealth: 415, MythAccuracy: 7, MythCriticalHit: 132, AllBlock: 54, IceDamage: 12, AllReduceDamage: 10, IceArmorPiercing: 2 }],
    ["galleries-myth-robe", "Mantis Prophet's Garb", "robe", "Myth", { MythArmorPiercing: 6, MythDamage: 20, AllReduceDamage: 14, MythAccuracy: 8, MythCriticalHit: 90, AllBlock: 71, IceDamage: 15, MaxHealth: 413, IceArmorPiercing: 1 }],
    ["galleries-myth-boots", "Aged Hundred Legger Boots", "boots", "Myth", { MythDamage: 26, MythArmorPiercing: 5, MaxHealth: 332, MythAccuracy: 4, MythCriticalHit: 85, AllBlock: 106, IceDamage: 14, AllReduceDamage: 7, IceArmorPiercing: 2 }],
    ["galleries-myth-wand", "Dreamscape Sword and Shield", "wand", "Myth", { MythDamage: 17, AllBlock: 61, MythCriticalHit: 121, MythArmorPiercing: 5, IceDamage: 9, PowerPipCount: 1 }],
    ["galleries-balance-hat", "Gorge Digger's Sturdy Helm", "hat", "Balance", { BalanceDamage: 21, BalanceArmorPiercing: 4, MaxHealth: 448, BalanceAccuracy: 6, BalanceCriticalHit: 132, AllBlock: 57, IceDamage: 12, AllReduceDamage: 10, LifeDamage: 12 }],
    ["galleries-balance-robe", "Mantis Captain's Raiment", "robe", "Balance", { BalanceArmorPiercing: 5, BalanceDamage: 20, MaxHealth: 561, BalanceAccuracy: 6, BalanceCriticalHit: 77, AllBlock: 75, IceDamage: 15, AllReduceDamage: 10, LifeDamage: 15 }],
    ["galleries-balance-boots", "Digger's Boots of Symmetry", "boots", "Balance", { BalanceDamage: 24, BalanceArmorPiercing: 4, MaxHealth: 357, BalanceAccuracy: 4, BalanceCriticalHit: 82, AllBlock: 111, IceDamage: 14, AllReduceDamage: 9, LifeDamage: 14 }],
    ["galleries-balance-wand", "Elder's Sword and Shield", "wand", "Balance", { BalanceDamage: 18, AllBlock: 63, BalanceCriticalHit: 102, BalanceArmorPiercing: 5, IceDamage: 9, LifeDamage: 9, PowerPipCount: 1 }],
    ["level100-alpha-omega", "Alpha and Omega Ring", "ring", "All", { MaxHealth: 370, MaxMana: 135, PowerPip: 14, IncHealing: 17, AllDamage: 10, AllBlock: 30 }, ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE"], 90],
    ["level100-fire-ampul", "Atavistic Fire Ampul", "amulet", "Fire", { AllBlock: 13, AllReduceDamage: 1, MaxHealth: 83 }, ["SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"], 60],
    ["level100-ice-ampul", "Atavistic Ice Ampul", "amulet", "Ice", { AllBlock: 16, AllReduceDamage: 2, MaxHealth: 77 }, ["SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"], 60],
    ["level100-storm-ampul", "Atavistic Storm Ampul", "amulet", "Storm", { AllBlock: 12, AllReduceDamage: 1, MaxHealth: 73 }, ["SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"], 60],
    ["level100-life-ampul", "Atavistic Life Ampul", "amulet", "Life", { AllBlock: 15, AllReduceDamage: 2, MaxHealth: 95 }, ["SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"], 60],
    ["level100-death-ampul", "Atavistic Death Ampul", "amulet", "Death", { AllBlock: 14, AllReduceDamage: 1, MaxHealth: 90 }, ["SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"], 60],
    ["level100-myth-ampul", "Atavistic Myth Ampul", "amulet", "Myth", { AllBlock: 13, AllReduceDamage: 2, MaxHealth: 100 }, ["SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"], 60],
    ["level100-balance-ampul", "Atavistic Balance Ampul", "amulet", "Balance", { AllBlock: 14, AllReduceDamage: 2, MaxHealth: 84 }, ["SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"], 60]
  ];
  const items = Object.fromEntries(rows.map(([id, name, slot, school, stats, sockets = [], level = 100]) => [id, {
    name, slot, school, level, stats, sockets, noAuction: true,
    wikiUrl: `https://wizard404.com/gear?search=${encodeURIComponent(name)}`
  }]));
  items["level100-any-deck"] = { name: "Any Deck With", slot: "deck", school: "All", level: 100, stats: { Pip: 1 }, sockets: [], noAuction: false };
  const schools = Object.fromEntries(["fire", "ice", "storm", "life", "death", "myth", "balance"].map((school) => [school, {
    title: "Galleries Set",
    slots: {
      hat: `galleries-${school}-hat`, robe: `galleries-${school}-robe`,
      boots: `galleries-${school}-boots`, wand: `galleries-${school}-wand`,
      athame: "blade-of-the-felled-titan", ring: "level100-alpha-omega",
      amulet: `level100-${school}-ampul`, deck: "level100-any-deck"
    }
  }]));
  window.level100GalleriesGear = { items, schools };
})();