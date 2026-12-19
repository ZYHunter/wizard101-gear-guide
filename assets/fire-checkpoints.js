(() => {
  const items = [
    ["helmet-of-heavenly-gaze", "819495", "Helmet of Heavenly Gaze", 30, "Fire", {
      MaxHealth: 190, AllReduceDamage: 2, FireAccuracy: 5, FireDamage: 7, PowerPip: 3,
      IncHealing: 5, LifeHealing: 6
    }],
    ["zeus-blazing-sun-raiment", "819502", "Zeus' Blazing Sun Raiment", 30, "Fire", {
      FireAccuracy: 5, FireDamage: 13, IceReduceDamage: 6, IncHealing: 8,
      LifeHealing: 8, MaxHealth: 240, PowerPip: 4, StormReduceDamage: 10
    }],
    ["zeus-boots-of-skyfire", "1203000", "Zeus' Boots of Skyfire", 30, "Fire", {
      FireAccuracy: 4, FireDamage: 7, IceReduceDamage: 4, IncHealing: 6,
      LifeHealing: 6, MaxHealth: 130, PowerPip: 3, StormReduceDamage: 7
    }],
    ["sky-iron-hasta-fire", "1203038", "Sky Iron Hasta", 30, "All", {
      AllDamage: 10, PowerPipCount: 1
    }],
    ["atavistic-fire-helm", "1689398", "Atavistic Fire Helm", 60, "Fire", {
      AllBlock: 30, AllReduceDamage: 4, FireArmorPiercing: 4, FireCriticalHit: 68,
      FireDamage: 18, MaxHealth: 234, PowerPip: 5
    }],
    ["firestarters-cape", "455363", "Firestarter's Cape", 60, "Fire", {
      AllAccuracy: 8, AllBlock: 13, AllReduceDamage: 12, FireCriticalHit: 37,
      FireDamage: 18, IncHealing: 5, MaxHealth: 340
    }],
    ["atavistic-fire-boots", "1689412", "Atavistic Fire Boots", 60, "Fire", {
      AllBlock: 55, AllReduceDamage: 5, FireArmorPiercing: 3, FireCriticalHit: 49,
      FireDamage: 20, MaxHealth: 158, PowerPip: 4
    }],
    ["atavistic-fire-tiki", "1689441", "Atavistic Fire Tiki", 60, "Fire", {
      AllBlock: 36, AllDamage: 8, FireArmorPiercing: 4, FireCriticalHit: 63,
      FireDamage: 6, PowerPipCount: 1
    }],
    ["queens-guard-artavus", "1739944", "Queen's Guard Artavus", 40, "All", {
      MaxHealth: 300, MaxMana: 200, PowerPip: 16, AllDamage: 12,
      LifeHealing: 16, IncHealing: 15
    }],
    ["atavistic-fire-band", "1689433", "Atavistic Fire Band", 60, "Fire", {
      AllDamage: 4, FireCriticalHit: 29, FireDamage: 3, MaxHealth: 234,
      MaxMana: 132, PowerPip: 15
    }],
    ["shangos-fireblade-amulet", "540077", "Shango's Fireblade Amulet", 0, "All", {
      MaxHealth: 150
    }],
    ["shroud-of-malistaires-ire", "1330975", "Shroud of Malistaire's Ire", 100, "Fire", {
      AllArmorPiercing: 5, AllReduceDamage: 11, FireCriticalHit: 165, FireDamage: 14,
      MaxHealth: 420, PowerPip: 10, ShadowDamage: 5, ShadowPipRating: 11
    }],
    ["robes-of-malistaires-ire", "1338059", "Robes of Malistaire's Ire", 100, "Fire", {
      AllReduceDamage: 14, FireAccuracy: 18, FireCriticalHit: 106, FireDamage: 21,
      MaxHealth: 661, PowerPip: 9, ShadowPipRating: 12
    }],
    ["boots-of-malistaires-ire", "1338143", "Boots of Malistaire's Ire", 100, "Fire", {
      AllAccuracy: 5, AllArmorPiercing: 5, AllBlock: 105, AllReduceDamage: 7,
      FireDamage: 21, MaxHealth: 250, PowerPip: 8, ShadowPipRating: 9
    }],
    ["sword-and-shield-of-embers", "1557039", "Sword and Shield of Embers", 100, "Fire", {
      AllBlock: 63, FireArmorPiercing: 6, FireCriticalHit: 108, FireDamage: 19,
      MythDamage: 11, PowerPipCount: 1
    }],
    ["edge-of-the-raging-daystar", "1338227", "Edge of the Raging Daystar", 100, "Fire", {
      AllAccuracy: 2, AllBlock: 18, AllDamage: 16, IncHealing: 15, MaxHealth: 382,
      MaxMana: 252, PowerPip: 16
    }],
    ["signet-of-the-fire-king", "1338395", "Signet of the Fire King", 100, "Fire", {
      AllDamage: 12, IceBlock: 50, IncHealing: 20, MaxHealth: 400,
      MaxMana: 240, PowerPip: 17, StormBlock: 70
    }],
    ["talisman-of-the-daystar", "1338304", "Talisman of the Daystar", 100, "Fire", {
      AllArmorPiercing: 4, AllCriticalHit: 35, AllReduceDamage: 4, MaxHealth: 215
    }],
    ["vanguards-fiery-helm", "1489328", "Vanguard's Fiery Helm", 130, "Fire", {
      FireAccuracy: 8, FireArmorPiercing: 5, FireCriticalHit: 162, FireDamage: 29,
      MaxHealth: 771, PowerPip: 12, ShadowPipRating: 14
    }],
    ["ignus-legendary-torchstaff", "", "Ignus' Legendary Torchstaff", 130, "Fire", {}],
    ["vanguards-fiery-boots", "1489344", "Vanguard's Fiery Boots", 130, "Fire", {
      AllReduceDamage: 10, FireCriticalHit: 135, FireDamage: 35, LifeHealing: 3,
      MaxHealth: 1028, PowerPip: 7, ShadowPipRating: 12
    }],
    ["vanguards-fiery-charm", "1489407", "Vanguard's Fiery Charm", 130, "Fire", {
      AllBlock: 79, AllReduceDamage: 2, MaxHealth: 514
    }],
    ["fiery-paradox-deck", "1462420", "Fiery Paradox Deck", 130, "Fire", {
      AllBlock: 43, FireCriticalHit: 53, MaxHealth: 75, Pip: 1
    }],
    ["merciless-fire-cap", "1537060", "Merciless Fire Cap", 150, "Fire", {
      AllBlock: 82, AllReduceDamage: 7, FireAccuracy: 5, FireArmorPiercing: 7,
      FireCriticalHit: 162, FireDamage: 34, MaxHealth: 720, MythArmorPiercing: 4,
      MythDamage: 19, PowerPip: 9
    }],
    ["merciless-fire-cloak", "1537068", "Merciless Fire Cloak", 150, "Fire", {
      AllBlock: 109, AllReduceDamage: 12, FireAccuracy: 8, FireArmorPiercing: 10,
      FireCriticalHit: 104, FireDamage: 22, MaxHealth: 1070, MythArmorPiercing: 5,
      MythDamage: 18, PowerPip: 7
    }],
    ["merciless-fire-boots", "1537076", "Merciless Fire Boots", 150, "Fire", {
      AllBlock: 163, AllReduceDamage: 9, FireAccuracy: 4, FireArmorPiercing: 7,
      FireCriticalHit: 121, FireDamage: 37, MaxHealth: 920, MythArmorPiercing: 5,
      MythDamage: 24, PowerPip: 7
    }],
    ["merciless-fire-wand", "1537539", "Merciless Fire Wand", 150, "Fire", {
      AllBlock: 70, FireArmorPiercing: 9, FireCriticalHit: 121, FireDamage: 28,
      FirePipConversion: 208, MythCriticalHit: 133, MythDamage: 16, PowerPipCount: 1
    }],
    ["merciless-fire-athame", "1537390", "Merciless Fire Athame", 150, "Fire", {
      AllBlock: 55, FireDamage: 23, MaxHealth: 950, MaxMana: 174,
      MythDamage: 15, PowerPip: 16
    }],
    ["merciless-fire-ring", "1537406", "Merciless Fire Ring", 150, "Fire", {
      FireCriticalHit: 92, FireDamage: 14, MaxHealth: 483, MaxMana: 144,
      MythDamage: 12, PowerPip: 18
    }],
    ["merciless-fire-talisman", "1537398", "Merciless Fire Talisman", 150, "Fire", {
      AllBlock: 35, AllReduceDamage: 5, FirePipConversion: 167, MaxHealth: 422
    }],
    ["supreme-volcanic-deck", "1537610", "Supreme Volcanic Deck", 148, "Fire", {
      AllBlock: 46, FireCriticalHit: 53, MaxHealth: 115, Pip: 1
    }],
    ["primordial-aeon-helm", "1588114", "Primordial Aeon Helm", 160, "Fire", {
      AllBlock: 82, AllReduceDamage: 8, FireAccuracy: 6, FireArmorPiercing: 8,
      FireCriticalHit: 172, FireDamage: 35, MaxHealth: 779, PowerPip: 9
    }],
    ["primordial-aeon-cape", "1588121", "Primordial Aeon Cape", 160, "Fire", {
      AllBlock: 105, AllReduceDamage: 13, FireAccuracy: 8, FireArmorPiercing: 10,
      FireCriticalHit: 112, FireDamage: 24, MaxHealth: 1205, PowerPip: 7
    }],
    ["primordial-aeon-boots", "1588128", "Primordial Aeon Boots", 160, "Fire", {
      AllBlock: 134, AllReduceDamage: 9, FireAccuracy: 4, FireArmorPiercing: 8,
      FireCriticalHit: 130, FireDamage: 42, MaxHealth: 1035, PowerPip: 8
    }],
    ["primordial-aeon-sword", "1588163", "Primordial Aeon Sword", 160, "Fire", {
      AllBlock: 72, FireArmorPiercing: 9, FireCriticalHit: 129, FireDamage: 28,
      FirePipConversion: 225, MythCriticalHit: 140, MythDamage: 16, PowerPipCount: 1
    }],
    ["primordial-aeon-athame", "1588135", "Primordial Aeon Athame", 160, "Fire", {
      AllBlock: 77, FireDamage: 24, MaxHealth: 1056, MaxMana: 174,
      MythDamage: 17, PowerPip: 17
    }],
    ["primordial-aeon-ring", "1588142", "Primordial Aeon Ring", 160, "Fire", {
      FireCriticalHit: 99, FireDamage: 15, MaxHealth: 495, MaxMana: 144,
      MythDamage: 13, PowerPip: 18
    }],
    ["primordial-aeon-charm", "1588149", "Primordial Aeon Charm", 160, "Fire", {
      AllBlock: 64, AllReduceDamage: 5, FirePipConversion: 180, MaxHealth: 460
    }],
    ["supreme-volcanic-deck-160", "1537610", "Supreme Volcanic Deck", 148, "Fire", {
      AllBlock: 46, FireCriticalHit: 53, MaxHealth: 115, Pip: 1
    }],
    ["fervid-dream-reaver-hood", "1628147", "Fervid Dream Reaver Hood", 170, "Fire", {
      AllBlock: 94, AllReduceDamage: 9, FireAccuracy: 6, FireArmorPiercing: 8,
      FireCriticalHit: 188, FireDamage: 36, MaxHealth: 898, PowerPip: 9
    }],
    ["fervid-dream-reaver-armor", "1628154", "Fervid Dream Reaver Armor", 170, "Fire", {
      AllBlock: 117, AllReduceDamage: 13, FireAccuracy: 8, FireArmorPiercing: 12,
      FireCriticalHit: 128, FireDamage: 24, MaxHealth: 1219, PowerPip: 7
    }],
    ["fervid-dream-reaver-boots", "1628161", "Fervid Dream Reaver Boots", 170, "Fire", {
      AllBlock: 146, AllReduceDamage: 10, FireAccuracy: 4, FireArmorPiercing: 8,
      FireCriticalHit: 146, FireDamage: 43, MaxHealth: 1161, PowerPip: 8
    }],
    ["fervid-dream-reaver-boomerang", "1628189", "Fervid Dream Reaver Boomerang", 170, "Fire", {
      AllBlock: 88, AllCriticalHit: 73, AllDamage: 18, FireAccuracy: 3,
      FireArmorPiercing: 11, FireCriticalHit: 73, FireDamage: 12,
      FirePipConversion: 243, PowerPipCount: 1
    }],
    ["fervid-dream-reaver-knife", "1628203", "Fervid Dream Reaver Knife", 170, "Fire", {
      AllBlock: 89, AllDamage: 15, FireDamage: 10, MaxHealth: 1074, MaxMana: 174,
      PowerPip: 17
    }],
    ["fervid-dream-reaver-ring", "1628210", "Fervid Dream Reaver Ring", 170, "Fire", {
      AllDamage: 10, FireCriticalHit: 115, FireDamage: 7, MaxHealth: 513,
      MaxMana: 144, PowerPip: 18
    }],
    ["fervid-dream-reaver-amulet", "1628231", "Fervid Dream Reaver Amulet", 170, "Fire", {
      AllBlock: 80, AllPipConversion: 98, AllReduceDamage: 6,
      FirePipConversion: 98, MaxHealth: 466
    }],
    ["fervid-dream-reaver-deck", "1628245", "Fervid Dream Reaver Deck", 170, "Fire", {
      AllArchmastery: 55, AllBlock: 86, FireCriticalHit: 87, MaxHealth: 140, Pip: 1
    }],
    ["tense-abomination-crown", "1707652", "Tense Abomination Crown", 180, "Fire", {
      AllBlock: 106, AllReduceDamage: 10, FireAccuracy: 6, FireArmorPiercing: 9,
      FireCriticalHit: 213, FireDamage: 38, MaxHealth: 942, PowerPip: 9
    }],
    ["tense-abomination-suit", "1707659", "Tense Abomination Suit", 180, "Fire", {
      AllBlock: 132, AllReduceDamage: 17, FireAccuracy: 8, FireArmorPiercing: 12,
      FireCriticalHit: 147, FireDamage: 26, MaxHealth: 1279, PowerPip: 7
    }],
    ["tense-abomination-stompers", "1707666", "Tense Abomination Stompers", 180, "Fire", {
      AllBlock: 164, AllReduceDamage: 11, FireAccuracy: 4, FireArmorPiercing: 9,
      FireCriticalHit: 166, FireDamage: 46, MaxHealth: 1218, PowerPip: 8
    }],
    ["tense-abomination-glaive", "1707694", "Tense Abomination Glaive", 180, "Fire", {
      AllBlock: 99, AllCriticalHit: 83, AllDamage: 19, FireAccuracy: 3,
      FireArmorPiercing: 12, FireCriticalHit: 83, FireDamage: 13,
      FirePipConversion: 262, PowerPipCount: 1
    }],
    ["tense-abomination-athame", "1707708", "Tense Abomination Athame", 180, "Fire", {
      AllBlock: 100, AllDamage: 17, FireDamage: 11, MaxHealth: 1126, MaxMana: 174,
      PowerPip: 17
    }],
    ["tense-abomination-ring", "1707715", "Tense Abomination Ring", 180, "Fire", {
      AllDamage: 11, FireCriticalHit: 131, FireDamage: 7, MaxHealth: 538,
      MaxMana: 144, PowerPip: 18
    }],
    ["tense-abomination-amulet", "1707736", "Tense Abomination Amulet", 180, "Fire", {
      AllBlock: 90, AllPipConversion: 105, AllReduceDamage: 7,
      FirePipConversion: 105, MaxHealth: 489
    }],
    ["tense-abomination-box", "1707750", "Tense Abomination Box", 180, "Fire", {
      AllArchmastery: 58, AllBlock: 97, FireCriticalHit: 99, MaxHealth: 147, Pip: 1
    }]
  ];

  const socketsByItem = {
    "queens-guard-artavus": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"],
    "atavistic-fire-band": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"],
    "shangos-fireblade-amulet": ["SOCKETTYPE_TEAR", "SOCKETTYPE_SQUARE"],
    "edge-of-the-raging-daystar": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"],
    "signet-of-the-fire-king": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"],
    "talisman-of-the-daystar": ["SOCKETTYPE_SQUARE", "SOCKETTYPE_SQUARE"],
    "vanguards-fiery-charm": ["SOCKETTYPE_TEAR", "SOCKETTYPE_SQUARE"],
    "fiery-paradox-deck": ["SOCKETTYPE_TRIANGLE"],
    "merciless-fire-wand": ["SOCKETTYPE_SQUARE"],
    "merciless-fire-athame": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"],
    "merciless-fire-ring": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"],
    "merciless-fire-talisman": ["SOCKETTYPE_TEAR", "SOCKETTYPE_SQUARE"],
    "supreme-volcanic-deck": ["SOCKETTYPE_TRIANGLE"],
    "supreme-volcanic-deck-160": ["SOCKETTYPE_TRIANGLE"],
    "primordial-aeon-sword": ["SOCKETTYPE_SQUARE"],
    "primordial-aeon-athame": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"],
    "primordial-aeon-ring": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"],
    "primordial-aeon-charm": ["SOCKETTYPE_TEAR", "SOCKETTYPE_SQUARE"],
    "fervid-dream-reaver-boomerang": ["SOCKETTYPE_TEAR"],
    "fervid-dream-reaver-knife": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"],
    "fervid-dream-reaver-ring": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"],
    "fervid-dream-reaver-amulet": ["SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"],
    "fervid-dream-reaver-deck": ["SOCKETTYPE_CIRCLE"],
    "tense-abomination-glaive": ["SOCKETTYPE_TEAR"],
    "tense-abomination-athame": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"],
    "tense-abomination-ring": ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"],
    "tense-abomination-amulet": ["SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"],
    "tense-abomination-box": ["SOCKETTYPE_CIRCLE"]
  };
  const gearItems = items.reduce((allItems, [key, id, name, level, school, stats]) => {
    allItems[key] = {
      name,
      school,
      level,
      wikiUrl: id
        ? `https://wizard404.com/gear/${id}`
        : `https://wizard404.com/gear?search=${encodeURIComponent(name)}`,
      stats,
      ...(key === "sky-iron-hasta-fire" ? { spells: ["Minor Fire Scorch"] } : {}),
      sockets: socketsByItem[key] || [],
      noAuction: !["ignus-legendary-torchstaff", "shangos-fireblade-amulet", "supreme-volcanic-deck", "supreme-volcanic-deck-160"].includes(key)
    };
    return allItems;
  }, {});
  window.fireGearCatalogExtraData = [[
    "Ignus' Legendary Torchstaff",
    "wand",
    "Fire",
    130,
    {},
    [],
    false
  ]];
  const definitions = [
    { level: "30", title: "Magus Pyromancer", set: "Zeus Fire Set", slots: {
      hat: "helmet-of-heavenly-gaze", robe: "zeus-blazing-sun-raiment", boots: "zeus-boots-of-skyfire",
      wand: "sky-iron-hasta-fire"
    } },
    { level: "60", title: "Legendary Pyromancer", set: "Atavistic Fire Set", slots: {
      hat: "atavistic-fire-helm", robe: "firestarters-cape", boots: "atavistic-fire-boots",
      wand: "atavistic-fire-tiki", athame: "queens-guard-artavus", ring: "atavistic-fire-band",
      amulet: "shangos-fireblade-amulet"
    } },
    { level: "100", title: "Exalted Pyromancer", set: "Malistaire's Ire Set", slots: {
      hat: "shroud-of-malistaires-ire", robe: "robes-of-malistaires-ire",
      boots: "boots-of-malistaires-ire", wand: "sword-and-shield-of-embers",
      athame: "edge-of-the-raging-daystar", ring: "signet-of-the-fire-king",
      amulet: "talisman-of-the-daystar"
    } },
    { level: "130", title: "Visionary Pyromancer", set: "Vanguard Set", slots: {
      hat: "vanguards-fiery-helm", robe: "robes-of-malistaires-ire",
      boots: "vanguards-fiery-boots", wand: "ignus-legendary-torchstaff",
      athame: "edge-of-the-raging-daystar",
      ring: "signet-of-the-fire-king", amulet: "vanguards-fiery-charm",
      deck: "fiery-paradox-deck"
    } },
    { level: "150", title: "Paragon Pyromancer", set: "Merciless Fire Set", slots: {
      hat: "merciless-fire-cap", robe: "merciless-fire-cloak", boots: "merciless-fire-boots",
      wand: "merciless-fire-wand", athame: "merciless-fire-athame", ring: "merciless-fire-ring",
      amulet: "merciless-fire-talisman", deck: "supreme-volcanic-deck"
    } },
    { level: "160", title: "Prime Pyromancer", set: "Primordial Aeon Set", slots: {
      hat: "primordial-aeon-helm", robe: "primordial-aeon-cape", boots: "primordial-aeon-boots",
      wand: "primordial-aeon-sword", athame: "primordial-aeon-athame", ring: "primordial-aeon-ring",
      amulet: "primordial-aeon-charm", deck: "supreme-volcanic-deck-160"
    } },
    { level: "170", title: "Supreme Pyromancer", set: "Fervid Dream Reaver Set", slots: {
      hat: "fervid-dream-reaver-hood", robe: "fervid-dream-reaver-armor",
      boots: "fervid-dream-reaver-boots", wand: "fervid-dream-reaver-boomerang",
      athame: "fervid-dream-reaver-knife", ring: "fervid-dream-reaver-ring",
      amulet: "fervid-dream-reaver-amulet", deck: "fervid-dream-reaver-deck"
    } },
    { level: "180", title: "Eternal Pyromancer", set: "Tense Abomination Set", slots: {
      hat: "tense-abomination-crown", robe: "tense-abomination-suit",
      boots: "tense-abomination-stompers", wand: "tense-abomination-glaive",
      athame: "tense-abomination-athame", ring: "tense-abomination-ring",
      amulet: "tense-abomination-amulet", deck: "tense-abomination-box"
    } }
  ];

  document.querySelector("#checkpoint-gear-data").textContent = JSON.stringify(gearItems);
  const timeline = document.querySelector(".checkpoint-picker__timeline");
  const checkpointContainer = document.querySelector(".storm-guide__inner");
  const template = document.querySelector('.gear-checkpoint[data-checkpoint="0"]');
  const statDefaults = { health: "—", damage: "—%", resist: "—%", "power-pip": "—%", accuracy: "—%", critical: "—", "critical-block": "—", pierce: "—%" };

  definitions.forEach(({ level, title, set, slots }) => {
    const button = document.createElement("button");
    button.className = "checkpoint-button";
    button.type = "button";
    button.dataset.level = level;
    button.title = `Level ${level}, ${title}`;
    button.setAttribute("aria-label", `Level ${level}, ${title}`);
    button.setAttribute("aria-pressed", "false");
    button.textContent = level;
    timeline.append(button);

    const checkpoint = template.cloneNode(true);
    checkpoint.hidden = true;
    checkpoint.dataset.checkpoint = level;
    checkpoint.setAttribute("aria-labelledby", `level-${level}-heading`);
    const heading = checkpoint.querySelector("#level-0-heading");
    heading.id = `level-${level}-heading`;
    heading.textContent = `Level ${level}`;
    checkpoint.querySelector(".checkpoint-heading .storm-eyebrow").textContent = title;
    checkpoint.querySelector(".gear-set-name").textContent = set;
    checkpoint.querySelector("[data-gear-set-title]").textContent = set;
    checkpoint.querySelector(".gear-list").setAttribute("aria-label", `Level ${level} gear`);
    checkpoint.querySelector(".gear-grid").setAttribute("aria-label", `${set} gear`);
    checkpoint.querySelector(".gear-grid").dataset.gearSetTitle = set;

    const gemsHeading = checkpoint.querySelector("#level-0-gems-heading");
    gemsHeading.id = `level-${level}-gems-heading`;
    gemsHeading.textContent = "Gems and Pins";
    checkpoint.querySelector(".gem-panel").setAttribute("aria-labelledby", `level-${level}-gems-heading`);
    checkpoint.querySelector(".stat-panel").setAttribute("aria-label", `Level ${level} stat totals`);
    checkpoint.querySelector(".drop-report").setAttribute("aria-labelledby", `level-${level}-drops-heading`);
    const dropsHeading = checkpoint.querySelector("#level-0-drops-heading");
    dropsHeading.id = `level-${level}-drops-heading`;
    dropsHeading.textContent = "Drop Report";

    checkpoint.querySelectorAll(".gear-card[data-equipment-slot]").forEach((card) => {
      card.removeAttribute("data-bazaar-guidance");
      delete card.dataset.assumedHealth;
      card.dataset.itemId = slots[card.dataset.equipmentSlot] || "";
      card.querySelectorAll("p").forEach((paragraph) => paragraph.remove());
      if (level === "30" && ["athame", "ring"].includes(card.dataset.equipmentSlot)) {
        card.dataset.assumedHealth = "100";
        const note = document.createElement("p");
        note.textContent = "Negligible";
        const assumedHealth = document.createElement("span");
        assumedHealth.textContent = "+100 HP assumed";
        note.append(assumedHealth);
        card.append(note);
      } else if (level === "30" && !slots[card.dataset.equipmentSlot]) {
        const note = document.createElement("p");
        note.textContent = "Negligible";
        card.append(note);
      }
      if (!card.dataset.itemId) {
        delete card.dataset.itemId;
      }
      card.classList.toggle("gear-card--catalog", Boolean(slots[card.dataset.equipmentSlot]));
      card.classList.toggle("gear-card--missing", !slots[card.dataset.equipmentSlot]);
    });

    checkpoint.querySelectorAll("[data-stat]").forEach((stat) => {
      stat.dataset.baseValue = "";
      stat.textContent = statDefaults[stat.dataset.stat] || "—";
    });
    checkpointContainer.append(checkpoint);
  });
})();
