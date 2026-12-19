(() => {
  const sockets = {
    hat: [],
    robe: [],
    boots: [],
    wand: ["SOCKETTYPE_TEAR"],
    athame: ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"],
    ring: ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"],
    amulet: ["SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"],
    deck: ["SOCKETTYPE_CIRCLE"]
  };
  const pinSockets = {
    hat: ["shield", "sword", "sword"],
    robe: ["sword", "pip", "sword"],
    boots: ["sword", "pip", "sword"]
  };
  const spellCounts = { hat: 1, robe: 1, boots: 1, wand: 3, amulet: 2, deck: 1 };
  const itemNames = {
    hat: "Helmet", robe: "Carapace", boots: "Greaves", wand: "Staff",
    athame: "Fang", ring: "Band", amulet: "Gem", deck: "Deck"
  };
  const hanamiRobes = {
    fire: ["Scorching", 1768234, 1129, 8, 34, 10, 166, 13, 16],
    ice: ["Frozen", 1768235, 1476, 8, 34, 5, 101, 10, 20],
    storm: ["Shocking", 1768238, 1140, 8, 37, 8, 193, 15, 16],
    life: ["Vibrant", 1768236, 1790, 9, 39, 7, 125, 8, 18],
    death: ["Withering", 1768233, 1232, 9, 36, 8, 151, 9, 20],
    myth: ["Emblematic", 1768237, 1260, 8, 34, 9, 152, 10, 17],
    balance: ["Peaceful", 1768232, 1449, 9, 35, 7, 153, 9, 18]
  };
  window.level190HanamiRobes = Object.fromEntries(Object.entries(hanamiRobes).map(([school, values]) => {
    const [prefix, id, health, powerPip, damage, pierce, critical, accuracy, resist] = values;
    const schoolName = school[0].toUpperCase() + school.slice(1);
    return [school, {
      name: `${prefix} Hanami Katchu`,
      school: schoolName,
      level: 190,
      wikiUrl: `https://wizard404.com/gear/${id}`,
      stats: {
        MaxHealth: health, PowerPip: powerPip, ShadowPipRating: 21,
        [`${schoolName}Damage`]: damage, [`${schoolName}ArmorPiercing`]: pierce,
        [`${schoolName}CriticalHit`]: critical, [`${schoolName}Accuracy`]: accuracy,
        AllReduceDamage: resist
      },
      sockets: [],
      pinSockets: ["sword", "pip", "sword"],
      spellCount: 1,
      spellCountSource: "Wizard404",
      noAuction: true
    }];
  }));
  const sets = {
    fire: {
      prefix: "Towering",
      stats: {
        hat: { MaxHealth: 970, PowerPip: 9, AllBlock: 121, FireAccuracy: 8, FireArmorPiercing: 9, FireCriticalHit: 243, FireDamage: 41, AllReduceDamage: 10 },
        robe: { MaxHealth: 1317, PowerPip: 7, AllBlock: 150, AllReduceDamage: 18, FireAccuracy: 12, FireArmorPiercing: 12, FireCriticalHit: 166, FireDamage: 28 },
        boots: { MaxHealth: 1255, PowerPip: 8, AllBlock: 186, FireAccuracy: 6, FireArmorPiercing: 10, FireCriticalHit: 189, FireDamage: 49, AllReduceDamage: 12 },
        wand: { AllBlock: 112, FireCriticalHit: 94, FireDamage: 14, PowerPipCount: 1, AllDamage: 20, FireArmorPiercing: 12, FirePipConversion: 283, AllCriticalHit: 94, FireAccuracy: 3 },
        athame: { MaxHealth: 1161, MaxMana: 174, PowerPip: 17, AllBlock: 114, AllDamage: 18, FireDamage: 12 },
        ring: { MaxHealth: 554, MaxMana: 144, PowerPip: 18, AllDamage: 11, FireCriticalHit: 149, FireDamage: 8 },
        amulet: { AllBlock: 102, AllReduceDamage: 7, FirePipConversion: 114, MaxHealth: 504, AllPipConversion: 114 },
        deck: { MaxHealth: 152, AllBlock: 110, FireCriticalHit: 113, Pip: 1, AllArchmastery: 61 }
      }
    },
    myth: {
      prefix: "Epic",
      stats: {
        hat: { MaxHealth: 999, PowerPip: 9, AllBlock: 99, MythAccuracy: 6, MythArmorPiercing: 11, MythCriticalHit: 231, MythDamage: 38, AllReduceDamage: 12 },
        robe: { MaxHealth: 1470, PowerPip: 7, AllBlock: 129, AllReduceDamage: 19, MythAccuracy: 9, MythArmorPiercing: 11, MythCriticalHit: 152, MythDamage: 28 },
        boots: { MaxHealth: 1296, PowerPip: 8, AllBlock: 156, MythAccuracy: 5, MythArmorPiercing: 12, MythCriticalHit: 177, MythDamage: 45, AllReduceDamage: 12 },
        wand: { AllBlock: 95, MythCriticalHit: 92, MythDamage: 12, PowerPipCount: 1, AllDamage: 18, MythArmorPiercing: 16, MythPipConversion: 283, AllCriticalHit: 92, MythAccuracy: 3 },
        athame: { MaxHealth: 1288, MaxMana: 174, PowerPip: 16, AllBlock: 95, AllDamage: 16, MythDamage: 11 },
        ring: { MaxHealth: 588, MaxMana: 144, PowerPip: 19, AllDamage: 12, MythCriticalHit: 128, MythDamage: 8 },
        amulet: { AllBlock: 85, AllReduceDamage: 9, MythPipConversion: 114, MaxHealth: 563, AllPipConversion: 114 },
        deck: { MaxHealth: 164, AllBlock: 91, MythCriticalHit: 105, Pip: 1, AllArchmastery: 61 }
      }
    },
    death: {
      prefix: "Unstoppable",
      stats: {
        hat: { MaxHealth: 1023, PowerPip: 9, AllBlock: 122, DeathAccuracy: 5, DeathArmorPiercing: 8, DeathCriticalHit: 230, DeathDamage: 40, AllReduceDamage: 14 },
        robe: { MaxHealth: 1438, PowerPip: 8, AllBlock: 153, AllReduceDamage: 22, DeathAccuracy: 8, DeathArmorPiercing: 9, DeathCriticalHit: 151, DeathDamage: 29 },
        boots: { MaxHealth: 1313, PowerPip: 8, AllBlock: 191, DeathAccuracy: 3, DeathArmorPiercing: 9, DeathCriticalHit: 172, DeathDamage: 47, AllReduceDamage: 14 },
        wand: { AllBlock: 115, DeathCriticalHit: 87, DeathDamage: 12, PowerPipCount: 1, AllDamage: 18, DeathArmorPiercing: 12, DeathPipConversion: 283, AllCriticalHit: 87, DeathAccuracy: 3 },
        athame: { MaxHealth: 1254, MaxMana: 174, PowerPip: 16, AllBlock: 113, AllDamage: 17, DeathDamage: 11 },
        ring: { MaxHealth: 621, MaxMana: 144, PowerPip: 19, AllDamage: 13, DeathCriticalHit: 132, DeathDamage: 9 },
        amulet: { AllBlock: 105, AllReduceDamage: 9, DeathPipConversion: 114, MaxHealth: 564, AllPipConversion: 114 },
        deck: { MaxHealth: 161, AllBlock: 112, DeathCriticalHit: 100, Pip: 1, AllArchmastery: 61 }
      }
    },
    balance: {
      prefix: "Rumbling",
      stats: {
        hat: { MaxHealth: 1245, PowerPip: 11, AllBlock: 121, BalanceAccuracy: 5, BalanceArmorPiercing: 8, BalanceCriticalHit: 234, BalanceDamage: 39, AllReduceDamage: 12 },
        robe: { MaxHealth: 1690, PowerPip: 8, AllBlock: 153, AllReduceDamage: 20, BalanceAccuracy: 8, BalanceArmorPiercing: 8, BalanceCriticalHit: 153, BalanceDamage: 28 },
        boots: { MaxHealth: 1611, PowerPip: 8, AllBlock: 190, BalanceAccuracy: 3, BalanceArmorPiercing: 9, BalanceCriticalHit: 172, BalanceDamage: 46, AllReduceDamage: 12 },
        wand: { AllBlock: 115, BalanceCriticalHit: 88, BalanceDamage: 14, PowerPipCount: 1, AllDamage: 20, BalanceArmorPiercing: 12, BalancePipConversion: 283, AllCriticalHit: 88, BalanceAccuracy: 3 },
        athame: { MaxHealth: 1491, MaxMana: 174, PowerPip: 16, AllBlock: 114, AllDamage: 16, BalanceDamage: 11 },
        ring: { MaxHealth: 711, MaxMana: 144, PowerPip: 19, AllDamage: 12, BalanceCriticalHit: 131, BalanceDamage: 8 },
        amulet: { AllBlock: 103, AllReduceDamage: 8, BalancePipConversion: 114, MaxHealth: 647, AllPipConversion: 114 },
        deck: { MaxHealth: 195, AllBlock: 111, BalanceCriticalHit: 108, Pip: 1, AllArchmastery: 61 }
      }
    },
    ice: {
      prefix: "Mountainous",
      names: { hat: "Mountainous Kaiju Helmet", boots: "Mountainous Kaiju Greaves" },
      pins: { boots: ["shield", "pip", "sword"] },
      stats: {
        hat: { MaxHealth: 1092, PowerPip: 8, AllBlock: 173, AllReduceDamage: 22, IceAccuracy: 9, IceArmorPiercing: 4, IceDamage: 28, ShadowPipRating: 19 },
        robe: { MaxHealth: 1722, PowerPip: 7, AllBlock: 193, AllReduceDamage: 23, IceAccuracy: 9, IceArmorPiercing: 6, IceCriticalHit: 101, IceDamage: 28 },
        boots: { MaxHealth: 1349, PowerPip: 7, AllBlock: 277, AllReduceDamage: 22, IceAccuracy: 7, IceArmorPiercing: 5, IceDamage: 35, ShadowPipRating: 17 },
        wand: { AllBlock: 143, IceCriticalHit: 68, IceDamage: 12, PowerPipCount: 1, AllDamage: 18, IceArmorPiercing: 9, IcePipConversion: 283, AllCriticalHit: 68, IceAccuracy: 3 },
        athame: { MaxHealth: 1470, MaxMana: 174, PowerPip: 16, AllBlock: 140, AllDamage: 14, IceDamage: 10 },
        ring: { MaxHealth: 701, MaxMana: 144, PowerPip: 19, AllDamage: 11, IceCriticalHit: 89, IceDamage: 8 },
        amulet: { AllBlock: 124, AllReduceDamage: 10, IcePipConversion: 114, MaxHealth: 637, AllPipConversion: 114 },
        deck: { MaxHealth: 192, AllBlock: 139, IceCriticalHit: 65, Pip: 1, AllArchmastery: 61 }
      }
    },
    life: {
      prefix: "Megafaunal",
      stats: {
        hat: { MaxHealth: 1538, PowerPip: 11, AllBlock: 131, LifeAccuracy: 5, LifeArmorPiercing: 7, LifeCriticalHit: 188, LifeDamage: 37, AllReduceDamage: 11 },
        robe: { MaxHealth: 2089, PowerPip: 8, AllBlock: 166, AllReduceDamage: 20, LifeAccuracy: 7, LifeArmorPiercing: 8, LifeCriticalHit: 125, LifeDamage: 32 },
        boots: { MaxHealth: 1990, PowerPip: 8, AllBlock: 211, LifeAccuracy: 3, LifeArmorPiercing: 8, LifeCriticalHit: 151, LifeDamage: 42, AllReduceDamage: 12 },
        wand: { AllBlock: 121, LifeCriticalHit: 76, LifeDamage: 12, PowerPipCount: 1, AllDamage: 18, LifeArmorPiercing: 10, LifePipConversion: 283, AllCriticalHit: 76, LifeAccuracy: 3 },
        athame: { MaxHealth: 1841, MaxMana: 174, PowerPip: 16, AllBlock: 121, AllDamage: 15, LifeDamage: 10 },
        ring: { MaxHealth: 879, MaxMana: 144, PowerPip: 20, AllDamage: 11, LifeCriticalHit: 104, LifeDamage: 7 },
        amulet: { AllBlock: 107, AllReduceDamage: 8, LifePipConversion: 114, MaxHealth: 799, AllPipConversion: 114 },
        deck: { MaxHealth: 240, AllBlock: 118, LifeCriticalHit: 83, Pip: 1, AllArchmastery: 61 }
      }
    }
  };

  window.level190Gear = Object.fromEntries(Object.entries(sets).map(([school, set]) => {
    const schoolName = school[0].toUpperCase() + school.slice(1);
    const items = Object.fromEntries(Object.entries(set.stats).map(([slot, stats]) => [
      slot,
      {
        name: set.names?.[slot] || `${set.prefix} Sinek ${itemNames[slot]}`,
        slot,
        school: schoolName,
        level: 190,
        stats,
        sockets: sockets[slot],
        pinSockets: set.pins?.[slot] || pinSockets[slot],
        spellCount: spellCounts[slot],
        deckLimits: slot === "deck"
          ? { "Max spells": 64, "Max copies": 4, [`Max ${schoolName} copies`]: 6, Sideboard: 36 }
          : undefined,
        noAuction: true
      }
    ]));
    return [school, { title: school === "ice" ? "Mountainous Sinek / Kaiju Set" : `${set.prefix} Sinek Set`, items }];
  }));
})();
