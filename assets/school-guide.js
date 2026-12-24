
    const activeSchool = document.body.dataset.school;
    const activeSchoolName = activeSchool[0].toUpperCase() + activeSchool.slice(1);
    const activeSchoolDamageStat = `${activeSchoolName}Damage`;
    const schoolTitles = {
      fire: "Pyromancer",
      ice: "Thaumaturge",
      storm: "Diviner",
      life: "Theurgist",
      death: "Necromancer",
      myth: "Conjurer",
      balance: "Sorcerer"
    };
    const unlimitedTitle = `Unlimited ${schoolTitles[activeSchool]}`;
    const level190SchoolGear = window.level190Gear?.[activeSchool];
    const hanamiRobe = window.level190HanamiRobes?.[activeSchool];
    if (!hanamiRobe) {
      throw new Error(`Level 190 Hanami robe data is unavailable for ${activeSchool}`);
    }
    if (activeSchool !== "storm" && !level190SchoolGear) {
      throw new Error(`Level 190 gear data is unavailable for ${activeSchool}`);
    }
    const checkpointTimeline = document.querySelector(".checkpoint-picker__timeline");
    const checkpointContainer = document.querySelector(".storm-guide__inner");
    let level190Button = checkpointTimeline.querySelector('.checkpoint-button[data-level="190"]');
    if (!level190Button) {
      level190Button = document.createElement("button");
      level190Button.className = "checkpoint-button";
      level190Button.type = "button";
      level190Button.dataset.level = "190";
      level190Button.textContent = "190";
      checkpointTimeline.append(level190Button);
    }
    level190Button.disabled = false;
    level190Button.style.gridColumn = "10";
    const level190Set = activeSchool === "storm" ? "Thunderous Sinek Set" : level190SchoolGear.title;
    level190Button.title = `Level 190, ${unlimitedTitle} — unreleased gear`;
    level190Button.setAttribute("aria-label", level190Button.title);
    level190Button.setAttribute("aria-pressed", "false");

    if (!checkpointContainer.querySelector('.gear-checkpoint[data-checkpoint="190"]')) {
      const checkpoint = document.querySelector('.gear-checkpoint[data-checkpoint="0"]').cloneNode(true);
      checkpoint.dataset.checkpoint = "190";
      checkpoint.hidden = true;
      checkpoint.setAttribute("aria-labelledby", "level-190-heading");
      checkpoint.querySelector("#level-0-heading").id = "level-190-heading";
      checkpoint.querySelector("#level-190-heading").textContent = "Level 190";
      checkpoint.querySelector(".checkpoint-heading .storm-eyebrow").textContent = unlimitedTitle;
      checkpoint.querySelector(".gear-set-name").textContent = level190Set;
      checkpoint.querySelector("[data-gear-set-title]").textContent = level190Set;
      checkpoint.querySelector(".gear-list").setAttribute("aria-label", "Level 190 gear");
      const gearGrid = checkpoint.querySelector(".gear-grid");
      gearGrid.setAttribute("aria-label", `${level190Set} gear`);
      gearGrid.dataset.gearSetTitle = level190Set;
      checkpoint.querySelector("#level-0-gems-heading").id = "level-190-gems-heading";
      checkpoint.querySelector("#level-190-gems-heading").textContent = "Gems and Pins";
      checkpoint.querySelector(".gem-panel").setAttribute("aria-labelledby", "level-190-gems-heading");
      checkpoint.querySelector(".stat-panel").setAttribute("aria-label", "Level 190 stat totals");
      checkpoint.querySelector(".drop-report").setAttribute("aria-labelledby", "level-190-drops-heading");
      checkpoint.querySelector("#level-0-drops-heading").id = "level-190-drops-heading";
      checkpoint.querySelector("#level-190-drops-heading").textContent = "Drop Report";
      checkpoint.querySelector(".drop-report__status").textContent = "Drop sources for unreleased gear may not be available yet.";
      const stormGear = {
        hat: "thunderous-sinek-helmet",
        robe: "thunderous-sinek-carapace",
        boots: "thunderous-sinek-greaves",
        wand: "thunderous-sinek-staff",
        athame: "thunderous-sinek-fang",
        ring: "thunderous-sinek-band",
        amulet: "thunderous-sinek-gem",
        deck: "thunderous-sinek-deck"
      };
      checkpoint.querySelectorAll(".gear-card[data-equipment-slot]").forEach((card) => {
        card.removeAttribute("data-bazaar-guidance");
        const itemId = activeSchool === "storm"
          ? stormGear[card.dataset.equipmentSlot]
          : `level-190-${activeSchool}-${card.dataset.equipmentSlot}`;
        if (itemId) {
          card.dataset.itemId = itemId;
        } else {
          delete card.dataset.itemId;
        }
        delete card.dataset.assumedHealth;
        card.classList.toggle("gear-card--catalog", Boolean(itemId));
        card.classList.toggle("gear-card--missing", !itemId);
      });
      checkpoint.querySelectorAll("[data-stat]").forEach((stat) => {
        stat.dataset.baseValue = "";
        stat.textContent = stat.dataset.percent === "false" ? "—" : "—";
      });
      checkpointContainer.append(checkpoint);
    }

    const addDropReportInfo = (report) => {
      const info = document.createElement("details");
      info.className = "drop-report__info";
      const button = document.createElement("summary");
      button.className = "checkpoint-info__button";
      button.setAttribute("aria-label", "About the Drop Report");
      button.textContent = "i";
      const tooltip = document.createElement("div");
      tooltip.className = "drop-report__info-text";
      const emphasis = document.createElement("strong");
      emphasis.textContent = "dropped";
      tooltip.append(
        "Drop Report only automatically lists items that are ",
        emphasis,
        " by enemies. Any items that are crafted, come from chests, or are quest rewards will not display. It is more reliable to navigate to the associated Wizard404 link by hovering over the equipment symbol."
      );
      info.append(button, tooltip);
      report.append(info);
    };
    document.querySelectorAll("[data-drop-report]").forEach(addDropReportInfo);

    const worldSymbols = {
      0: "wizard-city",
      30: "aquila",
      60: "celestia",
      100: "khrysalis",
      130: "empyrea",
      150: "lemuria",
      160: "novus",
      170: "wallaru",
      180: "darkmoor",
      190: "ahmarra"
    };
    document.querySelectorAll(".checkpoint-button").forEach((button) => {
      const world = worldSymbols[button.dataset.level];
      if (!world || button.querySelector(".checkpoint-button__symbol")) {
        return;
      }
      const symbol = document.createElement("img");
      symbol.className = "checkpoint-button__symbol";
      symbol.src = `assets/symbols/worlds/${world}.png`;
      symbol.alt = "";
      const highlighted = document.createElement("img");
      highlighted.className = "checkpoint-button__symbol checkpoint-button__symbol--hover";
      highlighted.src = `assets/symbols/worlds/${world}-hover.png`;
      highlighted.alt = "";
      const label = document.createElement("span");
      label.className = "checkpoint-button__label";
      label.textContent = button.dataset.level;
      button.classList.add("checkpoint-button--world");
      button.replaceChildren(symbol, highlighted, label);
    });

    const backgroundFiles = {
      fire: {
        0: "fire.jpg",
        30: "Photo Aquila-Garden of Hesperides-2026-11-05-18-37-01.jpg",
        60: "Photo Celestia-Crustacean Empire-2026-11-05-18-32-01.jpg",
        100: "Photo Khrysalis-Radiance Reborn-2026-11-05-18-11-01.jpg",
        130: "Photo Empyrea-Nexus-2026-11-05-17-15-01.jpg",
        150: "Photo Lemuria-Sky City-2026-11-05-17-10-01.jpg",
        160: "Photo Novus-Stone of Heaven-2026-11-05-17-01-01.jpg",
        170: "Photo Wallaru-Outback-2026-11-05-13-47-01.jpg",
        180: "Photo Darkmoor-Scholomance-2026-11-05-13-59-01.jpg",
        190: "Photo Ahmarra-Forbidden City-2026-12-17-14-37-01.jpg"
      },
      ice: {
        0: "ice.jpg",
        30: "Photo Aquila-Atlantea-2026-11-05-18-37-01.jpg",
        60: "Photo Celestia-The Floating Land-2026-11-05-18-15-01.jpg",
        100: "Photo Khrysalis-Bastion-2026-11-05-17-17-01.jpg",
        130: "Photo Empyrea-Southwest Aeroplains-2026-11-05-17-14-01.jpg",
        150: "Photo Lemuria-Night Forest-2026-11-05-17-07-01.jpg",
        160: "Photo Novus-Nucleus Gallery-2026-11-05-17-05-01.jpg",
        170: "Photo Wallaru-Wobbegong Territory-2026-11-05-13-48-01.jpg",
        180: "Photo Darkmoor-Outsiders Camp-2026-11-05-13-53-01.jpg",
        190: "Photo Ahmarra-Eastern Sea-2026-12-17-14-32-01.jpg"
      },
      storm: {
        0: "storm.jpg",
        30: "Photo Aquila-Tartarus-2026-11-05-18-38-01.jpg",
        60: "Photo Celestia-Celestia Base Camp-2026-11-05-18-13-01.jpg",
        100: "Photo Khrysalis-Moon Cliffs-2026-11-05-17-18-01.jpg",
        130: "Photo Empyrea-Aeriel Shores-2026-11-05-17-11-01.jpg",
        150: "Photo Lemuria-Telos-2026-11-05-17-07-01.jpg",
        160: "Photo Novus-Puerto Nuovo-2026-11-05-17-04-01.jpg",
        170: "Photo Wallaru-The Dreaming-2026-11-05-13-52-01.jpg",
        180: "Photo Darkmoor-Scholomance-2026-11-05-13-59-01.jpg",
        190: "Photo Ahmarra-Island of the Storm-2026-12-17-14-35-01.jpg"
      },
      life: {
        0: "life.jpg",
        30: "Photo Aquila-Garden of Hesperides-2026-11-05-18-35-01.jpg",
        60: "Photo Celestia-Stormriven Hall-2026-11-05-18-27-01.jpg",
        100: "Photo Khrysalis-Ruined Alcazar-2026-11-05-18-11-01.jpg",
        130: "Photo Empyrea-Husk-2026-11-05-17-13-01.jpg",
        150: "Photo Lemuria-Mandoria-2026-11-05-17-10-01.jpg",
        160: "Photo Novus-La Ville Rose-2026-11-05-17-02-01.jpg",
        170: "Photo Wallaru-Hope Springs-2026-11-05-13-46-01.jpg",
        180: "Photo Darkmoor-Howling Lands-2026-11-05-13-57-01.jpg",
        190: "Photo Ahmarra-Primal Archipelago-2026-12-17-14-40-01.jpg"
      },
      death: {
        0: "death.jpg",
        30: "Photo Aquila-Tartarus-2026-11-05-18-39-01.jpg",
        60: "Photo Celestia-District of the Stars-2026-11-05-18-28-01.jpg",
        100: "Photo Khrysalis-Sardonyx-2026-11-05-18-10-01.jpg",
        130: "Photo Empyrea-Nimbus Hanger-2026-11-05-17-14-01.jpg",
        150: "Photo Lemuria-Heap-2026-11-05-17-11-01.jpg",
        160: "Photo Novus-New Vicorgia-2026-11-05-17-02-01.jpg",
        170: "Photo Wallaru-Billabong Resort-2026-11-05-14-08-01.jpg",
        180: "Photo Darkmoor-Mortal Plain-2026-11-05-13-55-01.jpg",
        190: "Photo Ahmarra-Dark Water Trench-2026-12-17-14-38-01.jpg"
      },
      myth: {
        0: "myth.jpg",
        30: "Photo Aquila-Garden of Hesperides-2026-11-05-18-36-01.jpg",
        60: "Photo Celestia-Stormriven-2026-11-05-18-27-01.jpg",
        100: "Photo Khrysalis-Crescent Beach-2026-11-05-18-08-01.jpg",
        130: "Photo Empyrea-Samsara Village-2026-11-05-17-15-01.jpg",
        150: "Photo Lemuria-Ursai Village-2026-11-05-17-07-01.jpg",
        160: "Photo Novus-Doom Moon-2026-11-05-18-47-01.jpg",
        170: "Photo Wallaru-Collie Ranch-2026-11-05-14-07-01.jpg",
        180: "Photo Darkmoor-Graveholm-2026-11-05-13-53-01.jpg",
        190: "Photo Ahmarra-Flooded City-2026-12-17-14-34-01.jpg"
      },
      balance: {
        0: "balance.jpg",
        30: "Photo Aquila-Mount Olympus-2026-11-05-18-36-01.jpg",
        60: "Photo Celestia-Survey Camp-2026-11-05-18-33-01.jpg",
        100: "Photo Khrysalis-Shadow Palace-2026-11-05-18-13-01.jpg",
        130: "Photo Empyrea-Inner Athanor-2026-11-05-17-16-01.jpg",
        150: "Photo Lemuria-Badlands-2026-11-05-17-08-01.jpg",
        160: "Photo Novus-Conatus-2026-11-05-17-00-01.jpg",
        170: "Photo Wallaru-Eucalyptus Forest-2026-11-05-13-50-01.jpg",
        180: "Photo Darkmoor-Black Lagoon-2026-11-05-13-58-01.jpg",
        190: "Photo Ahmarra-Bale Flotilla-2026-12-17-14-32-01.jpg"
      }
    };
    const backgroundContainer = document.createElement("div");
    backgroundContainer.className = "school-bg";
    backgroundContainer.setAttribute("aria-hidden", "true");
    const backgroundLayers = [document.createElement("div"), document.createElement("div")];
    backgroundLayers.forEach((layer) => {
      layer.className = "school-bg__layer";
      backgroundContainer.append(layer);
    });
    document.body.prepend(backgroundContainer);
    let activeBackgroundLayer = 1;
    let shownBackground = "";
    const showCheckpointBackground = (level) => {
      const file = backgroundFiles[activeSchool]?.[level];
      if (!file) {
        backgroundLayers.forEach((layer) => layer.classList.remove("is-visible"));
        shownBackground = "";
        return;
      }
      if (file === shownBackground) {
        return;
      }
      shownBackground = file;
      const url = `assets/backgrounds/${level}/${encodeURIComponent(file)}`;
      const next = backgroundLayers[1 - activeBackgroundLayer];
      const image = new Image();
      image.onload = () => {
        if (shownBackground !== file) {
          return;
        }
        next.style.backgroundImage = `url("${url}")`;
        next.classList.add("is-visible");
        backgroundLayers[activeBackgroundLayer].classList.remove("is-visible");
        activeBackgroundLayer = 1 - activeBackgroundLayer;
      };
      image.src = url;
    };
    showCheckpointBackground(document.querySelector(".checkpoint-button[aria-pressed='true']")?.dataset.level);

    const levelButtons = document.querySelectorAll(".checkpoint-button");
    const checkpoints = document.querySelectorAll(".gear-checkpoint");
    const gearItems = JSON.parse(document.querySelector("#checkpoint-gear-data").textContent);
    const level100GorgonGear = window.level100GorgonGear;
    const gorgonSet = level100GorgonGear?.schools?.[activeSchool];
    if (!level100GorgonGear || !gorgonSet) {
      throw new Error(`Level 100 Gorgon gear data is unavailable for ${activeSchool}`);
    }
    Object.assign(gearItems, level100GorgonGear.items);
    const galleriesGear = window.level100GalleriesGear;
    const galleriesSet = galleriesGear?.schools?.[activeSchool];
    if (galleriesSet) {
      Object.assign(gearItems, galleriesGear.items);
      ["athame", "ring", "amulet", "deck"].forEach((slot) => {
        gorgonSet.slots[slot] = galleriesSet.slots[slot];
      });
    }
    if (level190SchoolGear) {
      const catalog = window.schoolRecommendedGearCatalogData || [];
      Object.entries(level190SchoolGear.items).forEach(([slot, item]) => {
        gearItems[`level-190-${activeSchool}-${slot}`] = item;
        catalog.push([item.name, slot, item.school, item.level, item.stats, item.sockets, item.noAuction, {
          pinSockets: item.pinSockets, spellCount: item.spellCount, deckLimits: item.deckLimits
        }]);
      });
      window.schoolRecommendedGearCatalogData = catalog;
    }
    if (activeSchool === "storm") {
      window.schoolRecommendedGearCatalogData = Object.entries(gearItems)
        .filter(([id]) => id.startsWith("thunderous-sinek-"))
        .map(([id, item]) => {
          const slots = {
            helmet: "hat", carapace: "robe", greaves: "boots", staff: "wand",
            fang: "athame", band: "ring", gem: "amulet", deck: "deck"
          };
          return [item.name, slots[id.slice("thunderous-sinek-".length)], item.school, item.level,
            item.stats, item.sockets, item.noAuction, {
              pinSockets: item.pinSockets, spellCount: item.spellCount, deckLimits: item.deckLimits
            }];
        });
    }
    const gorgonCatalog = window.schoolRecommendedGearCatalogData || [];
    Object.entries(gorgonSet.slots).forEach(([slot, itemId]) => {
      const item = gearItems[itemId];
      if (!item) {
        throw new Error(`Level 100 Gorgon gear item ${itemId} is unavailable`);
      }
      gorgonCatalog.push([item.name, slot, item.school, item.level, item.stats, item.sockets, item.noAuction, {
        pinSockets: item.pinSockets, spellCount: item.spellCount, deckLimits: item.deckLimits
      }]);
    });
    window.schoolRecommendedGearCatalogData = gorgonCatalog;

    const level100Checkpoint = document.querySelector('.gear-checkpoint[data-checkpoint="100"]');
    const level100GearList = level100Checkpoint?.querySelector(".gear-list");
    const level100BaseGrid = level100Checkpoint?.querySelector('.gear-grid[data-gear-set-index="0"]')
      || level100Checkpoint?.querySelector(".gear-grid");
    if (!level100Checkpoint || !level100GearList || !level100BaseGrid) {
      throw new Error(`Level 100 gear checkpoint is unavailable for ${activeSchool}`);
    }
    if (!level100BaseGrid.dataset.gearSetIndex) {
      level100BaseGrid.dataset.gearSetIndex = "0";
    }
    level100BaseGrid.dataset.gearSetTitle = "Castle Darkmoor Set";
    level100BaseGrid.setAttribute("aria-label", "Castle Darkmoor Set gear");
    level100Checkpoint.querySelector(".gear-set-name").textContent = "Castle Darkmoor Set";
    if (galleriesSet) {
      level100Checkpoint.querySelectorAll(".gear-grid").forEach((grid) => {
        if (grid !== level100BaseGrid) {
          grid.remove();
        }
      });
      const deck = level100BaseGrid.querySelector('.gear-card[data-equipment-slot="deck"]');
      deck.dataset.itemId = galleriesSet.slots.deck;
      deck.removeAttribute("data-bazaar-guidance");
      deck.classList.add("gear-card--catalog");
      deck.classList.remove("gear-card--missing");
      Object.entries(galleriesSet.slots).forEach(([slot, itemId]) => {
        const item = gearItems[itemId];
        gorgonCatalog.push([item.name, slot, item.school, item.level, item.stats, item.sockets, item.noAuction]);
      });
    }
    const level100Grids = [...level100Checkpoint.querySelectorAll(".gear-grid")];
    const level100ExtraSets = [gorgonSet, galleriesSet].filter(Boolean);
    level100ExtraSets.forEach((gearSet, index) => {
      const grid = level100BaseGrid.cloneNode(true);
      grid.dataset.gearSetIndex = String(level100Grids.length + index);
      grid.dataset.gearSetTitle = gearSet.title;
      grid.setAttribute("aria-label", `${gearSet.title} gear`);
      grid.hidden = true;
      grid.querySelectorAll(".gear-card[data-equipment-slot]").forEach((card) => {
        const itemId = gearSet.slots[card.dataset.equipmentSlot];
        if (!itemId) {
          throw new Error(`Level 100 ${gearSet.title} gear is missing ${card.dataset.equipmentSlot} for ${activeSchool}`);
        }
        card.dataset.itemId = itemId;
        card.removeAttribute("data-bazaar-guidance");
        delete card.dataset.assumedHealth;
        card.querySelectorAll("p").forEach((paragraph) => paragraph.remove());
        card.classList.add("gear-card--catalog");
        card.classList.remove("gear-card--missing");
      });
      level100GearList.append(grid);
    });

    let gearSetHeader = level100GearList.querySelector(".gear-list__header");
    if (!gearSetHeader) {
      gearSetHeader = document.createElement("div");
      gearSetHeader.className = "gear-list__header";
      const position = document.createElement("span");
      position.className = "gear-list__set-position";
      position.dataset.gearSetPosition = "";
      position.setAttribute("aria-live", "polite");
      gearSetHeader.append(position);
      const controls = document.createElement("div");
      controls.className = "gear-set-controls";
      controls.setAttribute("role", "group");
      controls.setAttribute("aria-label", "Gear sets");
      [-1, 1].forEach((direction) => {
        const button = document.createElement("button");
        button.className = "gear-set-controls__button";
        button.type = "button";
        button.dataset.gearSetDirection = String(direction);
        button.setAttribute("aria-label", direction < 0 ? "Previous gear set" : "Next gear set");
        button.title = button.getAttribute("aria-label");
        button.textContent = direction < 0 ? "←" : "→";
        controls.append(button);
      });
      gearSetHeader.append(controls);
      level100GearList.prepend(gearSetHeader);
    }
    gearSetHeader.querySelector("[data-gear-set-position]").textContent =
      `Set 1 of ${level100Grids.length + level100ExtraSets.length}`;

    const level130Checkpoint = document.querySelector('.gear-checkpoint[data-checkpoint="130"]');
    const level130GearList = level130Checkpoint?.querySelector(".gear-list");
    const level130BaseGrid = level130GearList?.querySelector('.gear-grid[data-gear-set-index="0"]')
      || level130GearList?.querySelector(".gear-grid");
    const deityRecords = window.level130DeityGear?.filter((record) => record[2] === activeSchoolName);
    if (!level130BaseGrid || deityRecords?.length !== 6) {
      throw new Error(`Level 130 Deity gear is unavailable for ${activeSchool}`);
    }
    const deitySlots = {};
    deityRecords.forEach(([name, slot, school, level, stats, sockets, noAuction]) => {
      const id = `level-130-deity-${activeSchool}-${slot}`;
      if (deitySlots[slot]) {
        throw new Error(`Duplicate Level 130 Deity ${slot} for ${activeSchool}`);
      }
      deitySlots[slot] = id;
      gearItems[id] = {
        name, slot, school, level, stats, sockets, noAuction,
        wikiUrl: `https://wizard404.com/gear?search=${encodeURIComponent(name)}`
      };
      gorgonCatalog.push([name, slot, school, level, stats, sockets, noAuction]);
    });
    const deityGrid = level130BaseGrid.cloneNode(true);
    deityGrid.dataset.gearSetIndex = "1";
    deityGrid.dataset.gearSetTitle = "Deity Set";
    deityGrid.setAttribute("aria-label", "Deity Set gear");
    deityGrid.hidden = true;
    deityGrid.querySelectorAll(".gear-card[data-equipment-slot]").forEach((card) => {
      const slot = card.dataset.equipmentSlot;
      if (slot !== "amulet" && slot !== "deck") {
        if (!deitySlots[slot]) {
          throw new Error(`Level 130 Deity gear is missing ${slot} for ${activeSchool}`);
        }
        card.dataset.itemId = deitySlots[slot];
      }
      card.removeAttribute("data-bazaar-guidance");
      delete card.dataset.assumedHealth;
      card.querySelectorAll("p").forEach((paragraph) => paragraph.remove());
      card.classList.add("gear-card--catalog");
      card.classList.remove("gear-card--missing");
    });
    level130GearList.querySelectorAll(".gear-grid").forEach((grid) => {
      if (grid !== level130BaseGrid) grid.remove();
    });
    level130GearList.append(deityGrid);
    if (!level130GearList.querySelector(".gear-list__header")) {
      level130GearList.prepend(gearSetHeader.cloneNode(true));
    }
    level130GearList.querySelector("[data-gear-set-position]").textContent = "Set 1 of 2";

    checkpoints.forEach((checkpoint) => {
      const setTitle = checkpoint.querySelector(".gear-set-name");
      if (setTitle) {
        setTitle.hidden = checkpoint.querySelectorAll(".gear-grid").length < 2;
      }
    });
    const selectedGearByCard = new WeakMap();
    const originalGearByCard = new WeakMap();
    const robeBaselineByCard = new WeakMap();
    const originalEmptyLabelByCard = new WeakMap();
    const searchPreviousGearByCard = new WeakMap();
    const gearMetadataCache = new Map();
    const itemSpellCache = new Map();
    const exactSpellItems = new WeakSet();
    const recipeMetadataCache = new Map();
    let gearSpellCatalogPromise = null;
    const powerPipGemCache = new Map();
    const accuracyGemCache = new Map();
    const healthGemCache = new Map();
    const verifiedRecipeVendors = new Map([
      ["4611686019112957889", { name: "Zasha EmberForge", url: "https://wizard404.com/npc/1479543" }],
      ["4611686020176589928", { name: "Zasha EmberForge", url: "https://wizard404.com/npc/1479543" }],
      ["4611686019089393379", { name: "Zasha EmberForge", url: "https://wizard404.com/npc/1479543" }]
    ]);
    let wizSpellSitemapPromise;
    let gearCatalogLoadPromise;
    let socketCatalogLoadPromise;
    const petPickerTemplate = document.querySelector("#pet-picker-template");
    const petPickers = [];
    const assumedPetStats = { damage: 33, resist: 0, pierce: 0 };
    const percentStats = new Set(["damage", "resist", "power-pip", "accuracy", "pierce"]);
    let selectedPet = "quint";
    let setBonusStats = [{ amount: "", stat: "" }];
    let customPetStats = [null];
    let customPetGemTalent = null;
    let customPetGemLookup = 0;
    const maxPetAttributes = { Strength: 255, Intellect: 250, Agility: 260, Will: 260, Power: 250 };
    const customPetAttributes = Object.fromEntries(
      Object.entries(maxPetAttributes).map(([name, value]) => [name, String(value)])
    );
    const customPetGemSlot = {
      itemName: "Custom Pet",
      socketType: "SOCKETTYPE_STAR",
      slotNumber: 1,
      effects: [],
      selectedGem: null,
      searchResults: [],
      searchRequestId: 0
    };
    const gemSlotsByCheckpoint = {};
    const pinSlotsByCheckpoint = {};
    const pinSearchCache = new Map();
    const stormBaseStatsByCheckpoint = {
      "0": { health: 0, "power-pip": 0 },
      "30": { health: 893, "power-pip": 25 },
      "60": { health: 1363, "power-pip": 40 },
      "100": { health: 2133, "power-pip": 40 },
      "130": { health: 2673, "power-pip": 40 },
      "150": { health: 3033, "power-pip": 40 },
      "160": { health: 3213, "power-pip": 40 },
      "170": { health: 3413, "power-pip": 40 },
      "180": { health: 3625, "power-pip": 40 },
      "190": { health: 3835, "power-pip": 40 }
    };
    // Gear baselines include assumed empty-slot health and match set 1; other sets apply gear deltas.
    const stormRecommendedGearTotalsByCheckpoint = {
      "0": { health: 0, "power-pip": 0 },
      "30": { health: 657, "power-pip": 10 },
      "60": { health: 1131, "power-pip": 37 },
      "100": { health: 1906, "power-pip": 53 },
      "130": { health: 3460, "power-pip": 54 },
      "150": { health: 4438, "power-pip": 57 },
      "160": { health: 4898, "power-pip": 59 },
      "170": { health: 5110, "power-pip": 59 },
      "180": { health: 5470, "power-pip": 59 }
    };
    const schoolBaseStatsByCheckpoint = {
      fire: {
        "0": { health: 0, "power-pip": 0 },
        "30": { health: 1057, "power-pip": 25 },
        "60": { health: 1738, "power-pip": 40 },
        "100": { health: 2720, "power-pip": 40 },
        "130": { health: 3245, "power-pip": 40 },
        "150": { health: 3843, "power-pip": 40 },
        "160": { health: 4063, "power-pip": 40 },
        "170": { health: 4303, "power-pip": 40 },
        "180": { health: 4557, "power-pip": 40 },
        "190": { health: 4807, "power-pip": 40 }
      },
      ice: {
        "0": { health: 0, "power-pip": 0 },
        "30": { health: 1399, "power-pip": 25 },
        "60": { health: 2329, "power-pip": 40 },
        "100": { health: 3569, "power-pip": 40 },
        "130": { health: 4499, "power-pip": 40 },
        "150": { health: 5119, "power-pip": 40 },
        "160": { health: 5429, "power-pip": 40 },
        "170": { health: 5699, "power-pip": 40 },
        "180": { health: 5982, "power-pip": 40 },
        "190": { health: 6262, "power-pip": 40 }
      },
      life: {
        "0": { health: 0, "power-pip": 0 },
        "30": { health: 1359, "power-pip": 25 },
        "60": { health: 2280, "power-pip": 40 },
        "100": { health: 3167, "power-pip": 40 },
        "130": { health: 3988, "power-pip": 40 },
        "150": { health: 4980, "power-pip": 40 },
        "160": { health: 5280, "power-pip": 40 },
        "170": { health: 5580, "power-pip": 40 },
        "180": { health: 5697, "power-pip": 40 },
        "190": { health: 5815, "power-pip": 40 }
      },
      death: {
        "0": { health: 0, "power-pip": 0 },
        "30": { health: 1233, "power-pip": 25 },
        "60": { health: 2044, "power-pip": 40 },
        "100": { health: 3124, "power-pip": 40 },
        "130": { health: 3934, "power-pip": 40 },
        "150": { health: 4474, "power-pip": 40 },
        "160": { health: 4744, "power-pip": 40 },
        "170": { health: 4994, "power-pip": 40 },
        "180": { health: 5257, "power-pip": 40 },
        "190": { health: 5522, "power-pip": 40 }
      },
      myth: {
        "0": { health: 0, "power-pip": 0 },
        "30": { health: 1092, "power-pip": 25 },
        "60": { health: 1720, "power-pip": 40 },
        "100": { health: 2597, "power-pip": 40 },
        "130": { health: 3255, "power-pip": 40 },
        "150": { health: 3753, "power-pip": 40 },
        "160": { health: 3973, "power-pip": 40 },
        "170": { health: 4183, "power-pip": 40 },
        "180": { health: 4404, "power-pip": 40 },
        "190": { health: 4624, "power-pip": 40 }
      },
      balance: {
        "0": { health: 0, "power-pip": 0 },
        "30": { health: 1292, "power-pip": 25 },
        "60": { health: 2123, "power-pip": 40 },
        "100": { health: 3203, "power-pip": 40 },
        "130": { health: 3955, "power-pip": 40 },
        "150": { health: 4593, "power-pip": 40 },
        "160": { health: 4873, "power-pip": 40 },
        "170": { health: 5133, "power-pip": 40 },
        "180": { health: 5407, "power-pip": 40 },
        "190": { health: 5682, "power-pip": 40 }
      }
    };
    const getSelectedGear = (card) => selectedGearByCard.has(card)
      ? selectedGearByCard.get(card)
      : (card.dataset.itemId ? gearItems[card.dataset.itemId] : null);
    const getGemSlotsKey = (checkpoint) => {
      const activeGrid = checkpoint.querySelector(".gear-grid:not([hidden])");
      return `${checkpoint.dataset.checkpoint}:${activeGrid?.dataset.gearSetIndex || "0"}`;
    };
    const getPinSocketTypes = (item, equipmentSlot) => {
      if (!item || !["hat", "robe", "boots"].includes(equipmentSlot)) {
        return [];
      }
      const name = item.name || item[0];
      const level = item.level ?? item[3];
      if (!name || !Number.isFinite(Number(level))) {
        return [];
      }
      const key = `${name}|${equipmentSlot}|${Number(level)}`;
      const socketTypes = item.pinSockets || window.gearPinSocketData[key];
      if (!socketTypes) {
        return [];
      }
      const normalized = socketTypes.map((type) => `SOCKETTYPE_PINSQUARE${type.toUpperCase()}`);
      if (normalized.some((type) => !pinSocketLabels[type])) {
        throw new Error(`Unknown pin socket type in extracted gear data for ${name}`);
      }
      return normalized;
    };
    const statLabels = [
      ["health", "Health"],
      ["damage", "Damage"],
      ["resist", "Resist"],
      ["power-pip", "Power Pip"],
      ["accuracy", "Accuracy"],
      ["critical", "Critical"],
      ["critical-block", "Critical Block"],
      ["pierce", "Pierce"]
    ];
    const statIconBase = "assets/symbols/stats/";
    const statIcons = {
      health: ["max-health.png"],
      damage: ["symbol-review/images/Root/GUI/Icons/Type_Damage.png"],
      resist: ["resist.png"],
      "power-pip": ["power-pips.png"],
      accuracy: ["accuracy.png"],
      critical: ["critical.png"],
      "critical-block": ["critical-block.png"],
      pierce: ["armor-piercing.png"]
    };
    const checkpointProgressPath = document.querySelector(".checkpoint-picker__track-progress");
    const checkpointBasePath = document.querySelector(".checkpoint-picker__track-base");
    const checkpointTrack = checkpointProgressPath.ownerSVGElement;
    const checkpointIconCount = 10;
    const checkpointTrackStroke = 7;
    const checkpointIconClearance = 40;
    const svgNamespace = "http://www.w3.org/2000/svg";
    const checkpointClip = document.createElementNS(svgNamespace, "clipPath");
    checkpointClip.id = "checkpoint-progress-clip";
    const checkpointClipRect = document.createElementNS(svgNamespace, "rect");
    checkpointClipRect.setAttribute("x", "0");
    checkpointClipRect.setAttribute("y", "-100");
    checkpointClipRect.setAttribute("width", "1000");
    checkpointClipRect.setAttribute("height", "300");
    checkpointClipRect.style.transformOrigin = "0 0";
    checkpointClipRect.style.transition = "transform 620ms cubic-bezier(0.22, 1, 0.36, 1)";
    checkpointClipRect.style.transform = "scaleX(0)";
    checkpointClip.append(checkpointClipRect);
    checkpointTrack.prepend(checkpointClip);
    checkpointProgressPath.setAttribute("clip-path", "url(#checkpoint-progress-clip)");

    // Dashes with round caps leave a circular gap around each icon instead of a hard cut.
    const layoutCheckpointTrack = () => {
      const width = checkpointTrack.getBoundingClientRect().width;
      if (!width) {
        return;
      }
      const total = checkpointBasePath.getTotalLength();
      const lengthAtX = (x) => {
        let low = 0;
        let high = total;
        for (let step = 0; step < 24; step += 1) {
          const mid = (low + high) / 2;
          if (checkpointBasePath.getPointAtLength(mid).x < x) {
            low = mid;
          } else {
            high = mid;
          }
        }
        return low;
      };
      const stops = Array.from({ length: checkpointIconCount }, (_, index) => lengthAtX(50 + 100 * index));
      const clearance = checkpointIconClearance * 1000 / width;
      const dashes = [];
      for (let index = 0; index < checkpointIconCount - 1; index += 1) {
        const segment = stops[index + 1] - stops[index];
        dashes.push(Math.max(segment - 2 * clearance - checkpointTrackStroke, 0.1), 2 * clearance + checkpointTrackStroke);
      }
      [checkpointBasePath, checkpointProgressPath].forEach((path) => {
        path.style.strokeDasharray = dashes.join(" ");
        path.style.strokeDashoffset = String(-(clearance + checkpointTrackStroke / 2));
      });
    };
    layoutCheckpointTrack();
    new ResizeObserver(layoutCheckpointTrack).observe(checkpointTrack);
    const gearStatLabels = {
      MaxHealth: "Max Health",
      MaxMana: "Max Mana",
      StormDamage: "Storm Damage",
      AllDamage: "Damage",
      PowerPip: "Power Pip",
      StormAccuracy: "Storm Accuracy",
      AllAccuracy: "Accuracy",
      LifeHealing: "Life Healing",
      IncHealing: "Incoming Healing",
      AllReduceDamage: "Universal Resist",
      FireReduceDamage: "Fire Resist",
      IceReduceDamage: "Ice Resist",
      StormCriticalHit: "Storm Critical",
      AllBlock: "Universal Critical Block",
      StormArmorPiercing: "Storm Pierce",
      ShadowDamage: "Shadow Damage",
      AllArmorPiercing: "Armor Piercing",
      ShadowPipRating: "Shadow Pip",
      StormBlock: "Storm Critical Block",
      LifeDamage: "Life Damage",
      LifeBlock: "Life Critical Block",
      DeathBlock: "Death Critical Block",
      MythBlock: "Myth Critical Block",
      MaxEnergy: "Max Energy",
      IncHealing: "Incoming Healing",
      AllCriticalHit: "Universal Critical",
      Pip: "Pip",
      PowerPipCount: "Power Pip"
    };
    const gearStatIcons = {
      MaxHealth: ["max-health.png"],
      MaxMana: ["max-mana.png"],
      StormDamage: ["storm-school.png", "symbol-review/images/Root/GUI/Icons/Type_Damage.png"],
      AllDamage: ["symbol-review/images/Root/GUI/Icons/Type_Damage.png"],
      PowerPip: ["power-pips.png"],
      PowerPipCount: ["symbol-review/images/GUI/Icons/Type_PowerPips.png"],
      StormAccuracy: ["storm-school.png", "accuracy.png"],
      AllAccuracy: ["accuracy.png"],
      LifeHealing: ["healing-heart.png", "symbol-review/images/GUI/Icons/Icon_Outgoing.png"],
      IncHealing: ["healing-heart.png", "symbol-review/images/GUI/Icons/Icon_Incoming.png"],
      AllReduceDamage: ["resist.png"],
      FireReduceDamage: ["fire-school.png", "resist.png"],
      IceReduceDamage: ["ice-school.png", "resist.png"],
      StormCriticalHit: ["storm-school.png", "critical.png"],
      AllBlock: ["critical-block.png"],
      StormArmorPiercing: ["storm-school.png", "armor-piercing.png"],
      ShadowDamage: ["symbol-review/images/GUI/Icons/Icon_Shadow_Pip.png", "symbol-review/images/Root/GUI/Icons/Type_Damage.png"],
      AllArmorPiercing: ["armor-piercing.png"],
      ShadowPipRating: ["symbol-review/images/GUI/Icons/Icon_Shadow_Pip.png"],
      StormBlock: ["storm-school.png", "critical-block.png"],
      LifeDamage: ["life-school.png", "symbol-review/images/Root/GUI/Icons/Type_Damage.png"],
      LifeBlock: ["life-school.png", "critical-block.png"],
      DeathBlock: ["symbol-review/images/GUI/Icons/Icon_SM_Death.png", "critical-block.png"],
      MythBlock: ["symbol-review/images/GUI/Icons/Icon_SM_Myth.png", "critical-block.png"],
      MaxEnergy: ["symbol-review/images/GUI/Icons/Type_MaxEnergy.png"],
      AllCriticalHit: ["critical.png"],
      Pip: ["symbol-review/images/GUI/Icons/Type_Pip.png"]
    };
    const gearPercentStats = new Set([
      "PowerPip",
      "StormDamage",
      "AllDamage",
      "StormAccuracy",
      "AllAccuracy",
      "LifeHealing",
      "IncHealing",
      "AllReduceDamage",
      "FireReduceDamage",
      "IceReduceDamage",
      "StormArmorPiercing",
      "ShadowDamage",
      "AllArmorPiercing",
      "LifeDamage"
    ]);
    const gearStatSuffixes = {
      MaxHealth: "MAX",
      MaxMana: "MAX",
      PowerPip: "CHANCE",
      StormCriticalHit: "RATING",
      AllCriticalHit: "RATING",
      AllBlock: "RATING",
      StormBlock: "RATING",
      LifeBlock: "RATING",
      DeathBlock: "RATING",
      MythBlock: "RATING",
      ShadowPipRating: "RATING"
    };
    const socketLabels = {
      SOCKETTYPE_TEAR: "Tear",
      SOCKETTYPE_CIRCLE: "Circle",
      SOCKETTYPE_SQUARE: "Square",
      SOCKETTYPE_TRIANGLE: "Triangle",
      SOCKETTYPE_POWER: "Power",
      SOCKETTYPE_STAR: "Star"
    };
    const gemSocketIcons = {
      SOCKETTYPE_TEAR: "socket-tear.png",
      SOCKETTYPE_CIRCLE: "socket-circle.png",
      SOCKETTYPE_SQUARE: "socket-square.png",
      SOCKETTYPE_TRIANGLE: "socket-triangle.png",
      SOCKETTYPE_POWER: "octagon.png",
      SOCKETTYPE_STAR: "../pets/pet-empty-star.png"
    };
    const gemSocketAssetShapes = {
      SOCKETTYPE_TEAR: "Tear",
      SOCKETTYPE_CIRCLE: "Circle",
      SOCKETTYPE_SQUARE: "Square",
      SOCKETTYPE_TRIANGLE: "Triangle"
    };
    const gemSocketFilters = {
      SOCKETTYPE_TEAR: "TearJewel",
      SOCKETTYPE_CIRCLE: "CircleJewel",
      SOCKETTYPE_SQUARE: "SquareJewel",
      SOCKETTYPE_TRIANGLE: "TriangleJewel",
      SOCKETTYPE_POWER: "PowerJewel",
      SOCKETTYPE_STAR: "PetJewel"
    };
    const pinSocketLabels = {
      SOCKETTYPE_PINSQUARESWORD: "Sword",
      SOCKETTYPE_PINSQUARESHIELD: "Shield",
      SOCKETTYPE_PINSQUAREPIP: "Pip"
    };
    const pinSocketAdjectives = {
      SOCKETTYPE_PINSQUARESWORD: "PinSquareSword",
      SOCKETTYPE_PINSQUARESHIELD: "PinSquareShield",
      SOCKETTYPE_PINSQUAREPIP: "PinSquarePip"
    };
    const pinAssetTypes = {
      SOCKETTYPE_PINSQUARESWORD: "Sword",
      SOCKETTYPE_PINSQUARESHIELD: "Shield",
      SOCKETTYPE_PINSQUAREPIP: "Pip"
    };
    const spellImages = {
      "Minor Fire Scorch": {
        imageUrl: "https://www.wizspells.com/images/03/Wand-Fire-T4-Blade-005-item-card-background.png",
        pageUrl: "https://www.wizspells.com/spell/3066/minor-fire-scorch/"
      },
      "Shadow Trap": {
        imageUrl: "https://www.wizspells.com/images/14/Shadow-Trap-Amulet-item-card-background.png",
        pageUrl: "https://www.wizspells.com/spell/14146/shadow-trap/"
      },
      "Shadow Shield": {
        imageUrl: "https://www.wizspells.com/images/15/Shadow-Shield-Amulet-item-card-background.png",
        pageUrl: "https://www.wizspells.com/spell/15873/shadow-shield/"
      },
      "Galvanic Field": {
        imageUrl: "https://www.wizspells.com/images/16/Galvanic-Field-Amulet-item-card-background.png",
        pageUrl: "https://www.wizspells.com/spell/16522/galvanic-field/"
      }
    };

    const createStatSymbols = (iconFiles, className, label) => {
      const symbols = document.createElement("span");
      symbols.className = className;
      symbols.setAttribute("aria-hidden", "true");

      iconFiles.forEach((iconFile) => {
        const icon = document.createElement("img");
        icon.src = iconFile.includes("/") ? iconFile : `${statIconBase}${iconFile}`;
        icon.alt = "";
        icon.title = label;
        symbols.append(icon);
      });

      return symbols;
    };

    const renderStatPanelSymbols = () => {
      document.querySelectorAll(".stat-list dt").forEach((label) => {
        const statName = label.nextElementSibling.dataset.stat;
        const iconFiles = statIcons[statName];
        const statLabel = label.dataset.label || statLabels.find(([name]) => name === statName)?.[1];
        if (!iconFiles || !statLabel) {
          throw new Error(`Missing stat icon or label for ${statName}`);
        }

        label.replaceChildren();
        const accessibleLabel = document.createElement("span");
        accessibleLabel.className = "visually-hidden";
        accessibleLabel.textContent = statLabel;
        label.append(accessibleLabel, createStatSymbols(iconFiles, "stat-symbol-group", statLabel));
      });
    };

    const gemEffectDefinitions = [
      { suffix: "MaxHealth", stat: "health", label: "Health", icon: "max-health.png" },
      { suffix: "MaxMana", stat: "", label: "Max Mana", icon: "max-mana.png" },
      { suffix: "PowerPipRating", stat: "power-pip", label: "Power Pip", percent: true, icon: "power-pips.png" },
      { suffix: "PowerPip", stat: "power-pip", label: "Power Pip", percent: true, icon: "power-pips.png" },
      { suffix: "ArmorPiercing", stat: "pierce", label: "Pierce", percent: true, icon: "armor-piercing.png" },
      { suffix: "ReduceDamage", stat: "resist", label: "Resist", percent: true, icon: "resist.png" },
      { suffix: "Accuracy", stat: "accuracy", label: "Accuracy", percent: true, icon: "accuracy.png" },
      { suffix: "CriticalBlock", stat: "critical-block", label: "Critical Block", icon: "critical-block.png" },
      { suffix: "CriticalHit", stat: "critical", label: "Critical", icon: "critical.png" },
      { suffix: "Block", stat: "critical-block", label: "Critical Block", icon: "critical-block.png" },
      { suffix: "FlatDamage", stat: "flat-damage", label: "Flat Damage", icon: "symbol-review/images/GUI/Icons/Type_Damage_Flat.png" },
      { suffix: "Damage", stat: "damage", label: "Damage", percent: true, icon: "symbol-review/images/Root/GUI/Icons/Type_Damage.png" }
    ];
    const gemSchoolIcons = {
      Balance: "symbol-review/images/GUI/Icons/Icon_SM_Balance.png",
      Death: "symbol-review/images/GUI/Icons/Icon_SM_Death.png",
      Fire: "assets/symbols/stats/fire-school.png",
      Ice: "assets/symbols/stats/ice-school.png",
      Life: "assets/symbols/stats/life-school.png",
      Myth: "symbol-review/images/GUI/Icons/Icon_SM_Myth.png",
      Storm: "assets/symbols/stats/storm-school.png"
    };
    const gemStatSearchTerms = [
      { stat: "critical-block", pattern: /\b(?:critical[\s-]*block|block(?:ing)?)\b/i },
      { stat: "power-pip", pattern: /\b(?:power[\s-]*pips?|pip[\s-]*chance)\b/i },
      { stat: "critical", pattern: /\b(?:critical|crit)\b/i },
      { stat: "pierce", pattern: /\b(?:armor[\s-]*piercing|piercing|pierce)\b/i },
      { stat: "health", pattern: /\b(?:max[\s-]*)?health\b/i },
      { stat: "resist", pattern: /\b(?:resist(?:ance)?|reduction)\b/i },
      { stat: "accuracy", pattern: /\baccuracy\b/i },
      { stat: "damage", pattern: /\bdamage\b/i },
      { stat: "max-mana", pattern: /\b(?:max[\s-]*)?mana\b/i }
    ];

    const getGemEffects = (item) => Object.entries(item.gear_search_stats || {}).flatMap(([rawKey, rawAmount]) => {
      const key = rawKey.replace(/^Canonical/, "");
      const definition = gemEffectDefinitions.find(({ suffix }) => key.endsWith(suffix));
      const amount = Number(rawAmount);
      if (!Number.isFinite(amount)) {
        return [];
      }

      const scope = definition ? key.slice(0, -definition.suffix.length) : "";
      const school = scope && scope !== "All" ? scope : "";
      const statName = definition?.label || key.replace(/([a-z])([A-Z])/g, "$1 $2");
      const iconFiles = [
        ...(school && gemSchoolIcons[school] ? [gemSchoolIcons[school]] : []),
        ...(definition?.icon ? [definition.icon] : [])
      ];
      return [{
        stat: definition && (!school || school === activeSchoolName) ? definition.stat : "",
        kind: definition?.stat || "",
        school,
        amount,
        label: `${school ? `${school} ` : ""}${statName}`,
        percent: definition?.percent
          || (!key.endsWith("FlatDamage") && /(?:Damage|ArmorPiercing|Accuracy|ReduceDamage|PowerPip)(?:Rating)?$/.test(key)),
        iconFiles
      }];
    });
    const getPinEffects = (item) => Object.entries(item.gear_search_stats || {}).flatMap(([rawKey, rawAmount]) => {
      const statKey = rawKey.replace(/^Canonical/, "");
      const amount = Number(rawAmount);
      if (!Number.isFinite(amount)) {
        return [];
      }

      const details = getGearStatDetails(statKey);
      return [{
        statKey,
        amount,
        label: details.label,
        iconFiles: details.icons,
        percent: details.percent
      }];
    });

    const formatGemAmount = (amount) => {
      const formatted = Number.isInteger(amount) ? String(amount) : String(Number(amount.toFixed(2)));
      return amount > 0 ? `+${formatted}` : formatted;
    };

    const getGemBaseName = (item) => item.displayName.replace(/\s+[+-]?\d+(?:\.\d+)?%?$/, "");

    const formatGemName = (item, effects) => {
      const name = getGemBaseName(item);
      if (!effects.length) {
        return name;
      }
      const summary = effects.map(({ amount, label, percent }) =>
        `${formatGemAmount(amount)}${percent ? "%" : ""} ${label}`
      ).join(", ");
      return `${name} (${summary})`;
    };

    const createGemEffectDisplay = (effect) => {
      const display = document.createElement("span");
      display.className = "gem-effect-display";
      display.setAttribute("role", "img");
      display.setAttribute(
        "aria-label",
        `${formatGemAmount(effect.amount)}${effect.percent ? "%" : ""} ${effect.label}`
      );
      const amount = document.createElement("span");
      amount.className = "gem-effect-display__amount";
      amount.textContent = `${formatGemAmount(effect.amount)}${effect.percent ? "%" : ""}`;
      display.append(amount, createStatSymbols(effect.iconFiles, "stat-symbol-group", effect.label));
      return display;
    };

    const renderGemEffects = (container, effects) => {
      container.replaceChildren();
      effects.forEach((effect) => container.append(createGemEffectDisplay(effect)));
    };

    const parseGemSearchQuery = (query) => {
      let remaining = query;
      const statMatch = gemStatSearchTerms.find(({ pattern }) => pattern.test(remaining));
      if (!statMatch) {
        const amountMatch = remaining.match(/[+-]?\d+(?:\.\d+)?/);
        const name = amountMatch ? remaining.replace(amountMatch[0], "").replace(/%/g, "").trim() : remaining;
        if (amountMatch && !name) {
          return {
            apiQuery: "",
            stat: "",
            amount: Number(amountMatch[0]),
            school: "",
            nameTerms: []
          };
        }
        return { apiQuery: query, stat: "", amount: null, school: "", nameTerms: [] };
      }

      const schoolMatch = remaining.match(/\b(balance|death|fire|ice|life|myth|storm)\b/i);
      const school = schoolMatch ? schoolMatch[1].toLowerCase() : "";
      const amountMatch = remaining.match(/[+-]?\d+(?:\.\d+)?/);
      const amount = amountMatch ? Number(amountMatch[0]) : null;
      remaining = remaining.replace(statMatch.pattern, " ");
      if (schoolMatch) {
        remaining = remaining.replace(schoolMatch[0], " ");
      }
      if (amountMatch) {
        remaining = remaining.replace(amountMatch[0], " ");
      }
      remaining = remaining.replace(/%/g, " ").replace(/\s+/g, " ").trim();
      const nameTerms = remaining ? remaining.split(" ") : [];
      return {
        apiQuery: query.replace(schoolMatch?.[0] || "", " ").replace(/\s+/g, " ").trim(),
        stat: statMatch.stat,
        amount,
        school,
        nameTerms
      };
    };

    const gemMatchesSearch = (item, effects, search) => {
      if (search.stat && !effects.some((effect) =>
        (effect.kind === search.stat || (search.stat === "damage" && effect.kind === "flat-damage"))
        && (!search.school || effect.school.toLowerCase() === search.school)
        && (search.amount === null || Math.abs(effect.amount - search.amount) < 0.001))) {
        return false;
      }
      if (!search.stat && search.amount !== null
        && !effects.some((effect) => Math.abs(effect.amount - search.amount) < 0.001)) {
        return false;
      }
      const name = item.displayName.toLowerCase();
      return search.nameTerms.every((term) => name.includes(term.toLowerCase()));
    };

    const gemMatchesSocketRestrictions = (item, socketType, checkpointLevel) => {
      if (!["SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE"].includes(socketType)) {
        return true;
      }

      const level = Number(item.level);
      if (item.level == null || item.level === "" || !Number.isFinite(level)
        || level > Number(checkpointLevel)) {
        return false;
      }

      const school = typeof item.school === "string" ? item.school.trim().toLowerCase() : "";
      return !school || ["all", "universal", activeSchool].includes(school);
    };

    const loadSocketCatalog = () => {
      if (!socketCatalogLoadPromise) {
        socketCatalogLoadPromise = (async () => {
          const response = await fetch("assets/jewel-catalog.json");
          if (!response.ok) {
            throw new Error(`Local jewel catalog returned HTTP ${response.status}`);
          }
          const catalog = await response.json();
          if (!catalog || !Array.isArray(catalog.jewels) || !Array.isArray(catalog.pins)) {
            throw new Error("Local jewel catalog did not contain jewel and pin arrays");
          }
          return catalog;
        })();
        socketCatalogLoadPromise.catch(() => {
          socketCatalogLoadPromise = null;
        });
      }
      return socketCatalogLoadPromise;
    };

    const loadLocalGemCandidates = async (socketType) => {
      const adjective = gemSocketFilters[socketType];
      if (!["TearJewel", "CircleJewel", "SquareJewel", "TriangleJewel"].includes(adjective)) {
        throw new Error(`No local jewel data is available for ${socketLabels[socketType] || socketType} sockets`);
      }
      const catalog = await loadSocketCatalog();
      return catalog.jewels.filter((item) => item.adjectives?.includes(adjective));
    };

    const getGemTotal = (checkpoint, statName) => {
      const equippedGemTotal = (gemSlotsByCheckpoint[getGemSlotsKey(checkpoint)] || []).reduce((total, slot) => {
        const gemValue = slot.effects.reduce((subtotal, effect) =>
          effect.stat === statName ? subtotal + effect.amount : subtotal, 0);
        const includedValue = slot.includedEffects.reduce((subtotal, effect) =>
          effect.stat === statName ? subtotal + effect.amount : subtotal, 0);
        return total + gemValue - includedValue;
      }, 0);
      const directPetGemTotal = selectedPet === "custom" && customPetGemSlot.selectedGem
        && !/^Jewel-ST-Talent-/.test(customPetGemSlot.selectedGem.objectName || customPetGemSlot.selectedGem.object_name || "")
        ? customPetGemSlot.effects.reduce((total, effect) => total + (effect.stat === statName ? effect.amount : 0), 0)
        : 0;
      return equippedGemTotal + directPetGemTotal;
    };
    const getPinStatTotal = (checkpoint, statName) => (pinSlotsByCheckpoint[getGemSlotsKey(checkpoint)] || [])
      .reduce((total, slot) => total + slot.effects.reduce((subtotal, effect) => {
        const school = ["Balance", "Death", "Fire", "Ice", "Life", "Myth", "Storm", "Shadow"]
          .find((name) => effect.statKey.startsWith(name));
        const isActiveSchoolOrUniversal = !school || school === activeSchoolName;
        return isActiveSchoolOrUniversal && gearStatTotals[effect.statKey] === statName
          ? subtotal + effect.amount
          : subtotal;
      }, 0), 0);

    const findHealthGem = (checkpointLevel, socketType = "SOCKETTYPE_TEAR") => {
      const cacheKey = `${checkpointLevel}:${socketType}`;
      if (healthGemCache.has(cacheKey)) {
        return healthGemCache.get(cacheKey);
      }

      const request = (async () => {
        const candidates = await loadLocalGemCandidates(socketType);
        const eligible = candidates.flatMap((item) => {
          const level = Number(item.level);
          if (item.level == null || item.level === "" || !Number.isFinite(level)
            || level > Number(checkpointLevel) || /^test\b/i.test(item.displayName || "")
            || !gemMatchesSocketRestrictions(item, socketType, checkpointLevel)) {
            return [];
          }
          const effect = getGemEffects(item).find((candidate) =>
            candidate.stat === "health" && candidate.amount > 0);
          return effect ? [{ item, level, amount: effect.amount }] : [];
        });
        eligible.sort((left, right) =>
          right.amount - left.amount || right.level - left.level
          || left.item.displayName.localeCompare(right.item.displayName));
        if (!eligible.length) {
          throw new Error(
            `No level-appropriate health jewel is available for ${socketLabels[socketType].toLowerCase()} socket at level ${checkpointLevel}`
          );
        }
        return eligible[0].item;
      })();
      healthGemCache.set(cacheKey, request);
      request.catch(() => healthGemCache.delete(cacheKey));
      return request;
    };

    const maybeAutoFillHealthGems = (checkpoint) => {
      const slots = gemSlotsByCheckpoint[getGemSlotsKey(checkpoint)] || [];
      const panel = checkpoint.querySelector(".gem-socket-groups");
      const checkpointLevel = Number(checkpoint.dataset.checkpoint);
      slots.forEach((slot, index) => {
        const shouldAutoFill = slot.socketType === "SOCKETTYPE_TEAR"
          || (checkpointLevel === 190 && slot.socketType === "SOCKETTYPE_SQUARE");
        if (checkpointLevel < 100
          || !shouldAutoFill
          || slot.autoHealthDismissed
          || slot.autoFilledHealthGem
          || slot.autoHealthLoading
          || slot.selectedGem) {
          return;
        }
        slot.autoHealthLoading = true;
        const row = panel.querySelector(`[data-gem-slot-index="${index}"]`);
        const status = row?.querySelector(".gem-search-status");
        if (status) {
          status.textContent = "Finding a level-appropriate health jewel…";
        }
        findHealthGem(checkpoint.dataset.checkpoint, slot.socketType).then((gem) => {
          const currentSlots = gemSlotsByCheckpoint[getGemSlotsKey(checkpoint)] || [];
          slot.autoHealthLoading = false;
          if (!currentSlots.includes(slot) || slot.autoHealthDismissed || slot.selectedGem) {
            return;
          }
          slot.selectedGem = gem;
          slot.effects = getGemEffects(gem);
          slot.defaultGemName = getGemBaseName(gem);
          slot.autoFilledHealthGem = true;
          if (status) {
            status.textContent = "";
          }
          updateGemSlotVisual(panel, slot, index);
          updatePetTotals();
        }).catch((error) => {
          slot.autoHealthLoading = false;
          if (slot.selectedGem || slot.autoHealthDismissed) {
            return;
          }
          if (status) {
            status.textContent = `Automatic health gem could not be loaded: ${error.message}`;
          }
          console.error("Unable to load the level-appropriate health jewel", error);
        });
      });
    };

    const findPowerPipGem = (checkpointLevel) => {
      if (powerPipGemCache.has(checkpointLevel)) {
        return powerPipGemCache.get(checkpointLevel);
      }

      const request = (async () => {
        const candidates = await loadLocalGemCandidates("SOCKETTYPE_TRIANGLE");
        const eligible = candidates.flatMap((item) => {
          const level = Number(item.level);
          if (!Number.isFinite(level) || level > Number(checkpointLevel) || /^test\b/i.test(item.displayName || "")) {
            return [];
          }
          if (!/\bPIP\s+Opal\b/i.test(item.displayName || "")) {
            return [];
          }
          const effect = getGemEffects(item).find((candidate) =>
            candidate.kind === "power-pip" && candidate.amount > 0);
          return effect ? [{ item, effect, level }] : [];
        });
        eligible.sort((left, right) =>
          right.effect.amount - left.effect.amount
          || right.level - left.level
          || left.item.displayName.localeCompare(right.item.displayName));
        if (!eligible.length) {
          throw new Error(`No level-appropriate Power Pip opal is available for level ${checkpointLevel}`);
        }
        return eligible[0].item;
      })();
      powerPipGemCache.set(checkpointLevel, request);
      request.catch(() => powerPipGemCache.delete(checkpointLevel));
      return request;
    };

    const findAccuracyGem = (checkpointLevel) => {
      if (accuracyGemCache.has(checkpointLevel)) {
        return accuracyGemCache.get(checkpointLevel);
      }

      const request = (async () => {
        const candidates = await loadLocalGemCandidates("SOCKETTYPE_TRIANGLE");
        const eligible = candidates.flatMap((item) => {
          const level = Number(item.level);
          if (!Number.isFinite(level) || level > Number(checkpointLevel)
            || /^test\b/i.test(item.displayName || "")) {
            return [];
          }
          const effect = getGemEffects(item).find((candidate) =>
            candidate.kind === "accuracy"
            && candidate.school === activeSchoolName
            && candidate.amount > 0);
          return effect ? [{ item, effect, level }] : [];
        });
        eligible.sort((left, right) =>
          right.effect.amount - left.effect.amount
          || right.level - left.level
          || left.item.displayName.localeCompare(right.item.displayName));
        if (!eligible.length) {
          throw new Error(`No level-appropriate Accuracy jewel is available for level ${checkpointLevel}`);
        }
        return eligible[0].item;
      })();
      accuracyGemCache.set(checkpointLevel, request);
      request.catch(() => accuracyGemCache.delete(checkpointLevel));
      return request;
    };

    const maybeAutoFillTriangleGems = (checkpoint) => {
      if (Number(checkpoint.dataset.checkpoint) < 100) {
        return;
      }
      const slots = gemSlotsByCheckpoint[getGemSlotsKey(checkpoint)] || [];
      const panel = checkpoint.querySelector(".gem-socket-groups");
      const powerPipStat = checkpoint.querySelector('[data-stat="power-pip"] .stat-total__value');
      const currentPowerPip = Number.parseFloat(powerPipStat?.textContent || "0");
      for (const [index, slot] of slots.entries()) {
        if (slot.socketType !== "SOCKETTYPE_TRIANGLE"
          || slot.autoPowerPipDismissed
          || slot.autoFilledPowerPip
          || slot.autoFilledAccuracy
          || slot.autoPowerPipLoading
          || slot.selectedGem) {
          continue;
        }
        slot.autoPowerPipLoading = true;
        const shouldUseAccuracy = currentPowerPip >= 100;
        const row = panel.querySelector(`[data-gem-slot-index="${index}"]`);
        const status = row?.querySelector(".gem-search-status");
        if (status) {
          status.textContent = shouldUseAccuracy
            ? `Finding the best level-appropriate ${activeSchoolName} Accuracy jewel…`
            : "Finding the best level-appropriate Power Pip opal…";
        }
        const findGem = shouldUseAccuracy ? findAccuracyGem : findPowerPipGem;
        findGem(checkpoint.dataset.checkpoint).then((gem) => {
          const currentSlots = gemSlotsByCheckpoint[getGemSlotsKey(checkpoint)] || [];
          slot.autoPowerPipLoading = false;
          if (!currentSlots.includes(slot) || slot.autoPowerPipDismissed || slot.selectedGem) {
            return;
          }
          slot.selectedGem = gem;
          slot.effects = getGemEffects(gem);
          slot.defaultGemName = getGemBaseName(gem);
          slot.autoFilledPowerPip = !shouldUseAccuracy;
          slot.autoFilledAccuracy = shouldUseAccuracy;
          if (status) {
            status.textContent = "";
          }
          updateGemSlotVisual(panel, slot, index);
          updatePetTotals();
        }).catch((error) => {
          slot.autoPowerPipLoading = false;
          if (slot.selectedGem || slot.autoPowerPipDismissed) {
            return;
          }
          if (status) {
            status.textContent = `Automatic ${shouldUseAccuracy ? "Accuracy" : "Power Pip"} opal could not be loaded: ${error.message}`;
          }
          console.error(`Unable to load the best level-appropriate ${shouldUseAccuracy ? "Accuracy" : "Power Pip"} opal`, error);
        });
        return;
      }
    };

    const updateGemCopyButtons = (panel) => {
      const checkpoint = panel.closest(".gear-checkpoint");
      if (!panel.matches(".gem-socket-groups")) {
        return;
      }
      const slots = gemSlotsByCheckpoint[getGemSlotsKey(checkpoint)] || [];
      panel.querySelectorAll(".gem-socket-group").forEach((group) => {
        const rows = [...group.querySelectorAll(".gem-socket-row")];
        rows.forEach((row, position) => {
          const button = row.querySelector("[data-copy-gem]");
          const current = slots[Number(row.dataset.gemSlotIndex)];
          const previous = position > 0 ? slots[Number(rows[position - 1].dataset.gemSlotIndex)] : null;
          button.hidden = !previous?.selectedGem || Boolean(current.selectedGem || current.effects.length);
          if (!button.hidden) {
            button.setAttribute("aria-label", `Copy ${getGemBaseName(previous.selectedGem)} from the socket above to ${current.itemName}`);
          }
        });
      });
    };

    const updateGemSlotVisual = (panel, slot, index) => {
      const row = panel.querySelector(`[data-gem-slot-index="${index}"]`);
      const symbol = row.querySelector(".gem-socket-symbol");
      const search = row.querySelector(".gem-socket-row__search");
      const equipped = row.querySelector(".gem-equipped-gem");
      const isFilled = Boolean(slot.selectedGem) || slot.effects.length > 0;
      const gemName = slot.selectedGem
        ? getGemBaseName(slot.selectedGem)
        : isFilled ? slot.defaultGemName : "";
      const shape = row.querySelector(".gem-socket-symbol__shape");
      const assetShape = gemSocketAssetShapes[slot.socketType];
      const selectedSchool = slot.selectedGem?.school;
      const effectSchool = slot.effects.find((effect) => effect.school)?.school;
      const assetSchool = selectedSchool && selectedSchool !== "All"
        ? selectedSchool
        : effectSchool || "Prismatic";
      shape.src = isFilled && row.dataset.customPetGem === "true"
        ? "assets/symbols/pets/pet-filled-star.png"
        : isFilled && assetShape
          ? `assets/symbols/gems/filled/Jewel_${assetShape}_${assetSchool}.png`
          : `assets/symbols/gems/${gemSocketIcons[slot.socketType]}`;
      row.querySelector(".gem-socket-row__controls").classList.toggle("gem-socket-row__controls--equipped", isFilled);
      search.disabled = isFilled;
      search.setAttribute("aria-hidden", String(isFilled));
      search.tabIndex = isFilled ? -1 : 0;
      equipped.setAttribute("aria-hidden", String(!isFilled));
      equipped.querySelector(".gem-equipped-gem__name").textContent = gemName;
      renderGemEffects(equipped.querySelector(".gem-equipped-gem__effects"), slot.effects);
      const clearButton = equipped.querySelector(".gem-equipped-gem__remove");
      clearButton.setAttribute("aria-label", `Remove ${gemName || "gem"} from ${slot.itemName} ${socketLabels[slot.socketType]} socket ${slot.slotNumber}`);
      symbol.setAttribute(
        "aria-label",
        `${isFilled ? `Filled ${socketLabels[slot.socketType]} socket with ${slot.selectedGem ? formatGemName(slot.selectedGem, slot.effects) : gemName}` : `Open ${socketLabels[slot.socketType]} socket`}`
      );
      updateGemCopyButtons(panel);
    };

    const renderGemPanel = (checkpoint) => {
      const panel = checkpoint.querySelector(".gem-socket-groups");
      const emptyState = "No sockets on listed equipment.";
      const typeCounts = new Map();
      const gemSlots = [];

      const slotsKey = getGemSlotsKey(checkpoint);
      const previousSlots = gemSlotsByCheckpoint[slotsKey] || [];
      const previousSlotsByKey = new Map(previousSlots.map((slot) => [
        `${slot.itemName}|${slot.socketType}|${slot.itemSocketIndex}`,
        slot
      ]));
      checkpoint.querySelectorAll(".gear-grid:not([hidden]) .gear-card[data-equipment-slot]").forEach((card) => {
        const item = getSelectedGear(card);
        if (!item) {
          return;
        }
        const itemSocketCounts = new Map();
        item.sockets.forEach((socketType) => {
          if (!socketLabels[socketType] || !gemSocketIcons[socketType] || !gemSocketFilters[socketType]) {
            throw new Error(`Missing gem socket icon or label for ${socketType}`);
          }
          const itemSocketIndex = itemSocketCounts.get(socketType) || 0;
          itemSocketCounts.set(socketType, itemSocketIndex + 1);
          const index = typeCounts.get(socketType) || 0;
          typeCounts.set(socketType, index + 1);
          const defaultEffects = [];
          const slot = {
            itemName: item.name,
            socketType,
            slotNumber: index + 1,
            itemSocketIndex,
            effects: [...defaultEffects],
            defaultGemName: "",
            includedEffects: [],
            selectedGem: null,
            autoFilledPowerPip: false,
              autoFilledAccuracy: false,
            autoPowerPipDismissed: false,
            autoPowerPipLoading: false,
            autoFilledHealthGem: false,
            autoHealthDismissed: false,
            searchResults: [],
            searchRequestId: 0
          };
          const previous = previousSlotsByKey.get(`${slot.itemName}|${slot.socketType}|${slot.itemSocketIndex}`);
          if (previous) {
            slot.effects = previous.effects;
            slot.defaultGemName = previous.defaultGemName;
            slot.includedEffects = previous.includedEffects;
            slot.selectedGem = previous.selectedGem;
            slot.autoFilledPowerPip = previous.autoFilledPowerPip;
            slot.autoFilledAccuracy = previous.autoFilledAccuracy;
            slot.autoPowerPipDismissed = previous.autoPowerPipDismissed;
            slot.autoPowerPipLoading = previous.autoPowerPipLoading;
            slot.autoFilledHealthGem = previous.autoFilledHealthGem;
            slot.autoHealthDismissed = previous.autoHealthDismissed;
          }
          gemSlots.push(slot);
        });
      });
      gemSlotsByCheckpoint[slotsKey] = gemSlots;

      panel.replaceChildren();
      if (!gemSlots.length) {
        panel.textContent = emptyState;
      }
      Object.keys(socketLabels).forEach((socketType) => {
        const slots = gemSlots
          .map((slot, index) => ({ slot, index }))
          .filter(({ slot }) => slot.socketType === socketType);
        if (!slots.length) {
          return;
        }

        const group = document.createElement("section");
        group.className = "gem-socket-group";
        const heading = document.createElement("h4");
        heading.textContent = `${socketLabels[socketType]} Sockets`;
        group.append(heading);
        const rows = document.createElement("div");
        rows.className = "gem-socket-group__rows";

        slots.forEach(({ slot, index }) => {
          const row = document.createElement("div");
          row.className = "gem-socket-row";
          row.dataset.gemSlotIndex = String(index);
          const symbol = document.createElement("span");
          symbol.className = "gem-socket-symbol";
          symbol.setAttribute("role", "img");
          const shape = document.createElement("img");
          shape.className = "gem-socket-symbol__shape";
          shape.src = `assets/symbols/gems/${gemSocketIcons[socketType]}`;
          shape.alt = "";
          shape.setAttribute("aria-hidden", "true");
          symbol.append(shape);

          const fieldLabel = `${slot.itemName}, ${socketLabels[socketType]} socket ${slot.slotNumber}`;
          const controls = document.createElement("div");
          controls.className = "gem-socket-row__controls";
          const search = document.createElement("input");
          search.className = "gem-socket-row__search";
          search.type = "search";
          search.placeholder = "Search Gems...";
          search.autocomplete = "off";
          search.setAttribute("aria-label", `${fieldLabel} gem name`);
          search.setAttribute("aria-expanded", "false");
          search.setAttribute("aria-autocomplete", "list");
          const results = document.createElement("div");
          results.className = "gem-search-results";
          results.setAttribute("role", "listbox");
          results.hidden = true;
          const status = document.createElement("span");
          status.className = "gem-search-status";
          status.setAttribute("role", "status");
          status.setAttribute("aria-live", "polite");
          const copy = document.createElement("button");
          copy.className = "gem-copy-button";
          copy.type = "button";
          copy.dataset.copyGem = "";
          copy.textContent = "+";
          copy.title = "Copy gem from the socket above";
          copy.hidden = true;
          const equipped = document.createElement("div");
          equipped.className = "gem-equipped-gem";
          const equippedName = document.createElement("span");
          equippedName.className = "gem-equipped-gem__name";
          const equippedEffects = document.createElement("span");
          equippedEffects.className = "gem-equipped-gem__effects";
          const remove = document.createElement("button");
          remove.className = "gem-equipped-gem__remove";
          remove.type = "button";
          remove.textContent = "×";
          remove.setAttribute("aria-label", `Remove gem from ${fieldLabel}`);
          equipped.append(equippedName, equippedEffects, remove);
          controls.append(search, results, status, equipped);
          row.append(symbol, controls, copy);
          rows.append(row);
        });

        group.append(rows);
        panel.append(group);
        slots.forEach(({ slot, index }) => updateGemSlotVisual(panel, slot, index));
      });

      panel.addEventListener("input", updateGemFromControl);
      panel.addEventListener("click", updateGemFromControl);
      panel.addEventListener("keydown", updateGemFromControl);
    };

    const getPinArtSchool = (slot) => {
      const effectSchool = slot.effects.map(({ statKey }) =>
        ["Balance", "Death", "Fire", "Ice", "Life", "Myth", "Storm", "Shadow"]
          .find((school) => statKey.startsWith(school))
      ).find(Boolean);
      const availableSchools = new Set(["Balance", "Death", "Fire", "Ice", "Life", "Myth", "Storm"]);
      if (effectSchool && availableSchools.has(effectSchool)) {
        return effectSchool;
      }
      const itemSchool = slot.selectedPin?.school;
      return itemSchool && availableSchools.has(itemSchool) ? itemSchool : "Prismatic";
    };

    const renderPinSlotVisual = (row, slot) => {
      const image = row.querySelector(".gem-socket-symbol__shape");
      const schoolName = slot.selectedPin ? getPinArtSchool(slot) : "Empty";
      image.src = `assets/symbols/pins/Pins_Square_${pinAssetTypes[slot.socketType]}_${schoolName}.png`;
      image.alt = "";
      const symbol = row.querySelector(".gem-socket-symbol");
      symbol.setAttribute(
        "aria-label",
        slot.selectedPin
          ? `Filled ${pinSocketLabels[slot.socketType]} pin socket: ${slot.selectedPin.displayName}`
          : `Open ${pinSocketLabels[slot.socketType]} pin socket`
      );
      const controls = row.querySelector(".gem-socket-row__controls");
      controls.classList.toggle("gem-socket-row__controls--equipped", Boolean(slot.selectedPin));
      const equippedName = row.querySelector(".gem-equipped-gem__name");
      equippedName.textContent = slot.selectedPin?.displayName || "";
      const effects = row.querySelector(".gem-equipped-gem__effects");
      renderGemEffects(effects, slot.effects);
      row.querySelector(".gem-equipped-gem__remove").hidden = !slot.selectedPin;
    };

    const renderPinPanel = (checkpoint) => {
      const panel = checkpoint.querySelector(".pin-socket-groups");
      const slotsKey = getGemSlotsKey(checkpoint);
      const previousSlots = pinSlotsByCheckpoint[slotsKey] || [];
      const previousSlotsByKey = new Map(previousSlots.map((slot) => [
        `${slot.itemName}|${slot.socketType}|${slot.itemSocketIndex}`,
        slot
      ]));
      const pinSlots = [];
      checkpoint.querySelectorAll(".gear-grid:not([hidden]) .gear-card[data-equipment-slot]").forEach((card) => {
        const equipmentSlot = card.dataset.equipmentSlot;
        const item = getSelectedGear(card);
        const socketCounts = new Map();
        getPinSocketTypes(item, equipmentSlot).forEach((socketType) => {
          const itemSocketIndex = socketCounts.get(socketType) || 0;
          socketCounts.set(socketType, itemSocketIndex + 1);
          const slot = {
            itemName: item.name || item.displayName,
            equipmentSlot,
            socketType,
            itemSocketIndex,
            slotNumber: pinSlots.length + 1,
            effects: [],
            selectedPin: null,
            searchResults: [],
            searchRequestId: 0
          };
          const previous = previousSlotsByKey.get(`${slot.itemName}|${socketType}|${itemSocketIndex}`);
          if (previous) {
            slot.effects = previous.effects;
            slot.selectedPin = previous.selectedPin;
          }
          pinSlots.push(slot);
        });
      });
      pinSlotsByCheckpoint[slotsKey] = pinSlots;
      panel.replaceChildren();
      if (!pinSlots.length) {
        panel.textContent = "No pin sockets on listed equipment.";
      }

      const groupedSlots = new Map();
      pinSlots.forEach((slot, index) => {
        if (!groupedSlots.has(slot.equipmentSlot)) {
          groupedSlots.set(slot.equipmentSlot, []);
        }
        groupedSlots.get(slot.equipmentSlot).push({ slot, index });
      });

      groupedSlots.forEach((slots, equipmentSlot) => {
        const group = document.createElement("section");
        group.className = "gem-socket-group";
        const heading = document.createElement("h4");
        heading.textContent = `${equipmentSlot[0].toUpperCase()}${equipmentSlot.slice(1)} Pins`;
        group.append(heading);
        const rows = document.createElement("div");
        rows.className = "gem-socket-group__rows";
        slots.forEach(({ slot, index }) => {
          const row = document.createElement("div");
          row.className = "gem-socket-row pin-socket-row";
          row.dataset.pinSlotIndex = String(index);
          const symbol = document.createElement("span");
          symbol.className = "gem-socket-symbol";
          symbol.setAttribute("role", "img");
          const shape = document.createElement("img");
          shape.className = "gem-socket-symbol__shape";
          shape.src = `assets/symbols/pins/Pins_Square_${pinAssetTypes[slot.socketType]}_Empty.png`;
          shape.alt = "";
          shape.setAttribute("aria-hidden", "true");
          symbol.append(shape);
          const fieldLabel = `${slot.itemName}, ${pinSocketLabels[slot.socketType]} pin ${slot.itemSocketIndex + 1}`;
          const controls = document.createElement("div");
          controls.className = "gem-socket-row__controls";
          const search = document.createElement("input");
          search.className = "gem-socket-row__search";
          search.type = "search";
          search.placeholder = "Search...";
          search.autocomplete = "off";
          search.setAttribute("aria-label", `${fieldLabel} name`);
          search.setAttribute("aria-expanded", "false");
          search.setAttribute("aria-autocomplete", "list");
          const results = document.createElement("div");
          results.className = "gem-search-results pin-search-results";
          results.setAttribute("role", "listbox");
          results.hidden = true;
          const status = document.createElement("span");
          status.className = "gem-search-status";
          status.setAttribute("role", "status");
          status.setAttribute("aria-live", "polite");
          const equipped = document.createElement("div");
          equipped.className = "gem-equipped-gem";
          const equippedName = document.createElement("span");
          equippedName.className = "gem-equipped-gem__name";
          const equippedEffects = document.createElement("span");
          equippedEffects.className = "gem-equipped-gem__effects";
          const remove = document.createElement("button");
          remove.className = "gem-equipped-gem__remove";
          remove.type = "button";
          remove.textContent = "×";
          remove.setAttribute("aria-label", `Remove pin from ${fieldLabel}`);
          equipped.append(equippedName, equippedEffects, remove);
          controls.append(search, results, status, equipped);
          row.append(symbol, controls);
          rows.append(row);
          renderPinSlotVisual(row, slot);
        });
        group.append(rows);
        panel.append(group);
      });

      if (!panel.dataset.handlersAttached) {
        panel.addEventListener("input", updatePinFromControl);
        panel.addEventListener("click", updatePinFromControl);
        panel.addEventListener("keydown", updatePinFromControl);
        panel.dataset.handlersAttached = "true";
      }
    };

    const loadPinCandidates = (socketType) => {
      if (!pinSearchCache.has(socketType)) {
        const adjective = pinSocketAdjectives[socketType];
        if (!adjective) {
          throw new Error(`No local pin data is available for ${socketType}`);
        }
        const request = (async () => {
          const catalog = await loadSocketCatalog();
          return catalog.pins.filter((item) =>
            typeof item.displayName === "string"
            && typeof item.templateIdString === "string"
            && item.adjectives?.includes(adjective)
            && getPinEffects(item).length > 0
          );
        })();
        pinSearchCache.set(socketType, request);
        request.catch(() => pinSearchCache.delete(socketType));
      }
      return pinSearchCache.get(socketType);
    };

    const searchWizard404Pins = async (panel, row, slot, query, requestId) => {
      const status = row.querySelector(".gem-search-status");
      const results = row.querySelector(".gem-search-results");
      try {
        const candidates = await loadPinCandidates(slot.socketType);
        if (slot.searchRequestId !== requestId) {
          return;
        }
        const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
        slot.searchResults = candidates.filter((item) => {
          const effects = getPinEffects(item);
          const searchable = `${item.displayName} ${effects.map(({ label, amount }) => `${label} ${amount}`).join(" ")}`.toLowerCase();
          return terms.every((term) => searchable.includes(term));
        });
        results.replaceChildren();
        if (!slot.searchResults.length) {
          results.hidden = true;
          row.querySelector(".gem-socket-row__search").setAttribute("aria-expanded", "false");
          status.textContent = "No matching socketable pins found.";
          return;
        }

        slot.searchResults.forEach((item, index) => {
          const effects = getPinEffects(item);
          const option = document.createElement("button");
          option.className = "gem-search-result";
          option.type = "button";
          option.setAttribute("role", "option");
          option.setAttribute("aria-selected", "false");
          option.dataset.pinResultIndex = String(index);
          option.setAttribute("aria-label", `${item.displayName}: ${effects.map((effect) =>
            `${formatGemAmount(effect.amount)}${effect.percent ? "%" : ""} ${effect.label}`).join(", ")}`);
          const iconUrl = item.resolved_icon_url || item.icon_url;
          if (iconUrl) {
            const icon = document.createElement("img");
            icon.className = "gem-search-result__icon";
            icon.src = iconUrl;
            icon.alt = "";
            icon.setAttribute("aria-hidden", "true");
            option.append(icon);
          }
          const copy = document.createElement("span");
          copy.className = "gem-search-result__copy";
          const name = document.createElement("span");
          name.className = "gem-search-result__name";
          name.textContent = item.displayName;
          const effectSummary = document.createElement("span");
          effectSummary.className = "gem-search-result__effects";
          renderGemEffects(effectSummary, effects);
          const details = document.createElement("span");
          details.className = "gem-search-result__details";
          details.textContent = [
            item.level ? `Level ${item.level}+` : "",
            item.school && item.school !== "All" ? `${item.school} school requirement` : ""
          ].filter(Boolean).join(" · ");
          copy.append(name, effectSummary, details);
          option.append(copy);
          results.append(option);
        });
        results.hidden = false;
        row.querySelector(".gem-socket-row__search").setAttribute("aria-expanded", "true");
        status.textContent = `${slot.searchResults.length} matching pin${slot.searchResults.length === 1 ? "" : "s"}.`;
      } catch (error) {
        if (slot.searchRequestId !== requestId) {
          return;
        }
        results.replaceChildren();
        results.hidden = true;
        row.querySelector(".gem-socket-row__search").setAttribute("aria-expanded", "false");
        status.textContent = `Pin search failed: ${error.message}`;
      }
    };

    const resetPinSlot = (slot, row) => {
      slot.selectedPin = null;
      slot.effects = [];
      slot.searchResults = [];
      const search = row.querySelector(".gem-socket-row__search");
      search.value = "";
      search.setAttribute("aria-expanded", "false");
      row.querySelector(".gem-search-results").replaceChildren();
      row.querySelector(".gem-search-results").hidden = true;
      row.querySelector(".gem-search-status").textContent = "";
    };

    const updatePinFromControl = (event) => {
      const row = event.target.closest(".pin-socket-row");
      if (!row) {
        return;
      }
      const panel = row.closest(".pin-socket-groups");
      const checkpoint = row.closest(".gear-checkpoint");
      const index = Number(row.dataset.pinSlotIndex);
      const slot = pinSlotsByCheckpoint[getGemSlotsKey(checkpoint)]?.[index];
      if (!slot) {
        throw new Error(`Missing pin slot data for index ${index}`);
      }

      if (event.type === "input" && event.target.matches(".gem-socket-row__search")) {
        const query = event.target.value.trim();
        slot.searchRequestId += 1;
        const requestId = slot.searchRequestId;
        if (query.length < 2) {
          row.querySelector(".gem-search-results").replaceChildren();
          row.querySelector(".gem-search-results").hidden = true;
          event.target.setAttribute("aria-expanded", "false");
          row.querySelector(".gem-search-status").textContent = query
            ? "Type at least two characters to search Wizard404."
            : "";
          return;
        }
        row.querySelector(".gem-search-status").textContent = "Searching Wizard404...";
        searchWizard404Pins(panel, row, slot, query, requestId);
        return;
      }

      if (event.type === "click" && event.target.closest(".gem-equipped-gem__remove")) {
        slot.searchRequestId += 1;
        resetPinSlot(slot, row);
        renderPinSlotVisual(row, slot);
        updatePetTotals();
        row.querySelector(".gem-socket-row__search").focus();
        return;
      }

      if (event.type === "keydown" && event.target.matches(".gem-socket-row__search")) {
        if (event.key === "Escape") {
          row.querySelector(".gem-search-results").hidden = true;
          event.target.setAttribute("aria-expanded", "false");
        } else if (event.key === "Enter") {
          const firstResult = row.querySelector(".gem-search-result");
          if (firstResult) {
            event.preventDefault();
            firstResult.click();
          }
        }
        return;
      }

      if (event.type === "click") {
        const option = event.target.closest(".pin-search-results .gem-search-result");
        if (!option) {
          return;
        }
        const item = slot.searchResults[Number(option.dataset.pinResultIndex)];
        if (!item) {
          throw new Error(`Missing Wizard404 pin result for index ${option.dataset.pinResultIndex}`);
        }
        slot.selectedPin = item;
        slot.effects = getPinEffects(item);
        const search = row.querySelector(".gem-socket-row__search");
        search.value = "";
        search.setAttribute("aria-expanded", "false");
        row.querySelector(".gem-search-results").hidden = true;
        row.querySelector(".gem-search-status").textContent = "";
        renderPinSlotVisual(row, slot);
        updatePetTotals();
      }
    };

    const configureSocketTabs = (checkpoint) => {
      const panel = checkpoint.querySelector(".gem-panel");
      if (!panel || panel.dataset.tabsConfigured) {
        return;
      }
      panel.querySelectorAll("[data-socket-tab]").forEach((button) => {
        button.addEventListener("click", () => {
          const activeTab = button.dataset.socketTab;
          panel.querySelectorAll("[data-socket-panel]").forEach((socketPanel) => {
            socketPanel.hidden = socketPanel.dataset.socketPanel !== activeTab;
          });
          const activePanel = panel.querySelector(`[data-socket-panel="${activeTab}"]`);
          activePanel.classList.remove("checkpoint-entering");
          void activePanel.offsetWidth;
          activePanel.classList.add("checkpoint-entering");
          activePanel.addEventListener("animationend", () => {
            activePanel.classList.remove("checkpoint-entering");
          }, { once: true });
          panel.querySelectorAll("[data-socket-tab]").forEach((tabButton) => {
            tabButton.setAttribute("aria-pressed", String(tabButton === button));
          });
          panel.querySelector("[data-socket-tab-status]").textContent =
            activeTab === "pins" ? "Pins" : "Gems";
        });
      });
      panel.dataset.tabsConfigured = "true";
    };

    const searchWizard404Gems = async (panel, row, slot, query, requestId) => {
      const status = row.querySelector(".gem-search-status");
      const results = row.querySelector(".gem-search-results");
      const search = parseGemSearchQuery(query);

      try {
        let items;
        let total;
        let allResultsLoaded;
        if (["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_SQUARE", "SOCKETTYPE_TRIANGLE"].includes(slot.socketType)) {
          items = await loadLocalGemCandidates(slot.socketType);
          total = items.length;
          allResultsLoaded = true;
        } else {
          const isPetJewel = slot.socketType === "SOCKETTYPE_STAR";
          const endpoint = new URL(isPetJewel ? "/pet-jewels" : "https://wizard404.com/api/search", DROP_CATALOG_URL);
          if (isPetJewel) {
            endpoint.searchParams.set("q", query);
          } else {
            endpoint.searchParams.set("view", "items");
            endpoint.searchParams.set("type", "gear");
            endpoint.searchParams.set("sub_type", "jewel");
            endpoint.searchParams.set("adjective", gemSocketFilters[slot.socketType]);
            if (search.stat !== "accuracy" && search.apiQuery) endpoint.searchParams.set("q", search.apiQuery);
            endpoint.searchParams.set("per_page", "480");
          }
          const response = await fetchSiteData(endpoint, {
            headers: { Accept: "application/json" },
            credentials: "omit"
          });
          if (!response.ok) {
            throw new Error(`Wizard404 returned HTTP ${response.status}`);
          }
          const payload = await response.json();
          if (!Array.isArray(payload.data?.items) || !payload.data?.pagination) {
            throw new Error("Wizard404 returned an unexpected gem search response");
          }
          items = payload.data.items;
          if (!isPetJewel && (!search.apiQuery || search.stat === "accuracy")) {
            const pageCount = Number(payload.data.pagination.total_pages);
            if (!Number.isInteger(pageCount) || pageCount < 1 || pageCount > 20) {
              throw new Error("Wizard404 returned an invalid gem result page count");
            }
            const additionalPages = await Promise.all(Array.from({ length: pageCount - 1 }, async (_, index) => {
              const pageEndpoint = new URL(endpoint);
              pageEndpoint.searchParams.set("page", String(index + 2));
              const pageResponse = await fetchSiteData(pageEndpoint, {
                headers: { Accept: "application/json" },
                credentials: "omit"
              });
              if (!pageResponse.ok) {
                throw new Error(`Wizard404 returned HTTP ${pageResponse.status} for gem results`);
              }
              const pagePayload = await pageResponse.json();
              if (!Array.isArray(pagePayload.data?.items)) {
                throw new Error("Wizard404 returned an invalid gem results page");
              }
              return pagePayload.data.items;
            }));
            items = [...items, ...additionalPages.flat()];
          }
          total = Number(payload.data.pagination.total);
          if (!Number.isFinite(total)) {
            throw new Error("Wizard404 returned an invalid gem match count");
          }
          allResultsLoaded = isPetJewel
            ? Number(payload.data.pagination.total_pages) <= 1
            : !search.apiQuery || search.stat === "accuracy";
        }
        if (slot.searchRequestId !== requestId) {
          return;
        }

        slot.searchResults = items.filter((item) =>
          typeof item.displayName === "string"
          && !/^test\b/i.test(item.displayName)
          && typeof item.templateIdString === "string"
          && (getGemEffects(item).length > 0
            || (slot.socketType === "SOCKETTYPE_STAR" && item.adjectives?.includes("PetJewel")))
          && gemMatchesSocketRestrictions(item, slot.socketType, row.closest(".gear-checkpoint").dataset.checkpoint)
          && gemMatchesSearch(item, getGemEffects(item), search)
        );
        results.replaceChildren();
        if (!slot.searchResults.length) {
          results.hidden = true;
          row.querySelector(".gem-socket-row__search").setAttribute("aria-expanded", "false");
          status.textContent = "No matching socketable gems found.";
          return;
        }

        slot.searchResults.forEach((item, index) => {
          const effects = getGemEffects(item);
          const option = document.createElement("button");
          option.className = "gem-search-result";
          option.type = "button";
          option.setAttribute("role", "option");
          option.setAttribute("aria-selected", "false");
          option.dataset.gemResultIndex = String(index);
          option.setAttribute("aria-label", formatGemName(item, effects));
          const iconUrl = item.resolved_icon_url || item.icon_url;
          if (iconUrl) {
            const icon = document.createElement("img");
            icon.className = "gem-search-result__icon";
            icon.src = iconUrl;
            icon.alt = "";
            icon.setAttribute("aria-hidden", "true");
            option.append(icon);
          }
          const copy = document.createElement("span");
          copy.className = "gem-search-result__copy";
          const name = document.createElement("span");
          name.className = "gem-search-result__name";
          name.textContent = getGemBaseName(item);
          const effectSummary = document.createElement("span");
          effectSummary.className = "gem-search-result__effects";
          renderGemEffects(effectSummary, effects);
          const details = document.createElement("span");
          details.className = "gem-search-result__details";
          details.textContent = [
            item.level ? `Level ${item.level}+` : "",
            item.school && item.school !== "All" ? `${item.school} school` : ""
          ].filter(Boolean).join(" · ");
          copy.append(name, effectSummary, details);
          option.append(copy);
          results.append(option);
        });

        results.hidden = false;
        row.querySelector(".gem-socket-row__search").setAttribute("aria-expanded", "true");
        const shown = slot.searchResults.length;
        status.textContent = !allResultsLoaded && total > shown
          ? `Showing ${shown} matches. Add more search terms to narrow results.`
          : `${shown} matching gem${shown === 1 ? "" : "s"}.`;
      } catch (error) {
        if (slot.searchRequestId !== requestId) {
          return;
        }
        results.replaceChildren();
        results.hidden = true;
        row.querySelector(".gem-socket-row__search").setAttribute("aria-expanded", "false");
        status.textContent = `Gem search failed: ${error.message}`;
      }
    };

    const resetGemSlot = (slot, row) => {
      slot.selectedGem = null;
      slot.effects = [];
      slot.autoFilledPowerPip = false;
      slot.autoFilledHealthGem = false;
      slot.searchResults = [];
      const search = row.querySelector(".gem-socket-row__search");
      search.value = "";
      search.setAttribute("aria-expanded", "false");
      row.querySelector(".gem-search-results").replaceChildren();
      row.querySelector(".gem-search-results").hidden = true;
      row.querySelector(".gem-search-status").textContent = "";
    };

    const updateGemFromControl = (event) => {
      const row = event.target.closest(".gem-socket-row");
      if (!row) {
        return;
      }
      const isCustomPetGem = row.dataset.customPetGem === "true";
      const panel = isCustomPetGem
        ? row.closest(".custom-pet__stat-rows")
        : row.closest(".gem-socket-groups");
      const checkpoint = row.closest(".gear-checkpoint");
      const petPicker = isCustomPetGem ? row.closest(".pet-picker") : null;
      const index = Number(row.dataset.gemSlotIndex);
      const slot = isCustomPetGem
        ? customPetGemSlot
        : gemSlotsByCheckpoint[getGemSlotsKey(checkpoint)]?.[index];
      if (!slot) {
        throw new Error(`Missing gem slot data for index ${index}`);
      }

      if (event.type === "click" && event.target.closest("[data-copy-gem]")) {
        const previousRow = row.previousElementSibling;
        const previousSlot = previousRow && gemSlotsByCheckpoint[getGemSlotsKey(checkpoint)]?.[Number(previousRow.dataset.gemSlotIndex)];
        if (!previousSlot?.selectedGem || slot.selectedGem || slot.effects.length
          || previousSlot.socketType !== slot.socketType) {
          throw new Error("Cannot copy a gem from the preceding socket");
        }
        slot.searchRequestId += 1;
        window.clearTimeout(slot.searchTimer);
        slot.selectedGem = previousSlot.selectedGem;
        slot.effects = getGemEffects(slot.selectedGem);
        slot.defaultGemName = getGemBaseName(slot.selectedGem);
        slot.autoFilledPowerPip = false;
        slot.autoFilledAccuracy = false;
        slot.autoFilledHealthGem = false;
        slot.autoPowerPipDismissed = false;
        slot.autoHealthDismissed = false;
        const search = row.querySelector(".gem-socket-row__search");
        search.value = "";
        search.setAttribute("aria-expanded", "false");
        row.querySelector(".gem-search-results").hidden = true;
        row.querySelector(".gem-search-status").textContent = "";
        updateGemSlotVisual(panel, slot, index);
        updatePetTotals();
        return;
      }

      if (event.type === "input" && event.target.matches(".gem-socket-row__search")) {
        const query = event.target.value;
        const trimmedQuery = query.trim();
        if (!isCustomPetGem && checkpoint.dataset.checkpoint === "190"
          && slot.socketType === "SOCKETTYPE_SQUARE" && trimmedQuery) {
          slot.autoHealthDismissed = true;
        }
        slot.searchRequestId += 1;
        const requestId = slot.searchRequestId;
        window.clearTimeout(slot.searchTimer);
        if (trimmedQuery.length < 2) {
          row.querySelector(".gem-search-results").replaceChildren();
          row.querySelector(".gem-search-results").hidden = true;
          event.target.setAttribute("aria-expanded", "false");
          row.querySelector(".gem-search-status").textContent = trimmedQuery
            ? "Type at least two characters to search Wizard404."
            : "";
          return;
        }
        row.querySelector(".gem-search-status").textContent = "Searching Wizard404…";
        slot.searchTimer = window.setTimeout(() => {
          searchWizard404Gems(panel, row, slot, trimmedQuery, requestId);
        }, 250);
        return;
      }

      if (event.type === "click" && event.target.closest(".gem-equipped-gem__remove")) {
        if (slot.autoFilledPowerPip || slot.autoPowerPipLoading) {
          slot.autoPowerPipDismissed = true;
        }
        if (slot.socketType === "SOCKETTYPE_TEAR"
          || (!isCustomPetGem && checkpoint.dataset.checkpoint === "190" && slot.socketType === "SOCKETTYPE_SQUARE")) {
          slot.autoHealthDismissed = true;
        }
        slot.searchRequestId += 1;
        window.clearTimeout(slot.searchTimer);
        resetGemSlot(slot, row);
        if (isCustomPetGem) {
          customPetGemLookup += 1;
          customPetGemTalent = null;
        }
        updateGemSlotVisual(panel, slot, index);
        if (isCustomPetGem) {
          renderPetSelection();
        }
        updatePetTotals();
        (isCustomPetGem
          ? petPicker?.querySelector(".custom-pet__star-gem-row .gem-socket-row__search")
          : row.querySelector(".gem-socket-row__search"))?.focus();
        return;
      }

      if (event.type === "keydown" && event.target.matches(".gem-socket-row__search")) {
        if (event.key === "Escape") {
          row.querySelector(".gem-search-results").hidden = true;
          event.target.setAttribute("aria-expanded", "false");
        } else if (event.key === "Enter") {
          const firstResult = row.querySelector(".gem-search-result");
          if (firstResult) {
            event.preventDefault();
            firstResult.click();
          }
        }
        return;
      }

      if (event.type === "click") {
        const option = event.target.closest(".gem-search-result");
        if (option) {
          const item = slot.searchResults[Number(option.dataset.gemResultIndex)];
          if (!item) {
            throw new Error(`Missing Wizard404 gem result for index ${option.dataset.gemResultIndex}`);
          }
          const effects = getGemEffects(item);
          slot.selectedGem = item;
          slot.effects = effects;
          slot.autoFilledPowerPip = false;
          slot.autoPowerPipDismissed = false;
          slot.autoFilledHealthGem = false;
          slot.autoHealthDismissed = false;
          const search = row.querySelector(".gem-socket-row__search");
          search.value = "";
          search.setAttribute("aria-expanded", "false");
          row.querySelector(".gem-search-results").hidden = true;
          row.querySelector(".gem-search-status").textContent = "";
          updateGemSlotVisual(panel, slot, index);
          if (isCustomPetGem) {
            renderPetSelection();
            if (/^Jewel-ST-Talent-/.test(item.objectName || item.object_name || "") || !effects.length) {
              resolveCustomPetGemTalent(item);
            }
          }
          updatePetTotals();
        }
      }
    };

    const updateGearSlotSymbol = (card) => {
      const symbolWrap = card.parentElement.querySelector(".gear-slot-symbol-wrap");
      const symbol = symbolWrap.querySelector(".gear-slot-symbol");
      const item = getSelectedGear(card);
      symbolWrap.replaceChildren();

      if (item?.wikiUrl) {
        const link = document.createElement("a");
        link.className = "gear-slot-link";
        const wikiUrl = new URL(item.wikiUrl, window.location.href);
        if (wikiUrl.origin === "https://wizard404.com"
          && wikiUrl.pathname.replace(/\/$/, "") === "/gear"
          && wikiUrl.searchParams.has("search")) {
          wikiUrl.searchParams.delete("search");
          wikiUrl.searchParams.set("q", item.name);
        }
        link.href = wikiUrl.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `View ${item.name} on Wizard404 (opens in a new tab)`);
        symbol.alt = "";
        symbol.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.className = "gear-slot-link__label";
        label.setAttribute("aria-hidden", "true");
        label.textContent = "View on Wizard404";
        link.append(symbol, label);
        symbolWrap.append(link);
      } else {
        symbol.alt = `${card.dataset.equipmentSlot[0].toUpperCase()}${card.dataset.equipmentSlot.slice(1)} slot`;
        symbol.removeAttribute("aria-hidden");
        symbolWrap.append(symbol);
      }
      if (!card.querySelector(".gear-item-search")) {
        symbolWrap.append(createGearActionButton(card), createAltButton(card));
      }
      if (card.dataset.equipmentSlot === "robe" && card.closest(".gear-checkpoint").dataset.checkpoint === "190") {
        const button = document.createElement("button");
        const baseline = robeBaselineByCard.get(card);
        const nextChoice = baseline === hanamiRobe ? "Sinek" : "Hanami";
        button.className = "robe-swapper";
        button.type = "button";
        button.dataset.robeSwap = "";
        button.textContent = "⇄";
        button.title = `Switch to ${nextChoice} robe`;
        button.setAttribute("aria-label", button.title);
        symbolWrap.append(button);
      }
    };

    const renderEquipmentSymbols = () => {
      document.querySelectorAll(".gear-grid").forEach((grid) => {
        const topRowCount = Number.parseInt(getComputedStyle(grid).getPropertyValue("--gear-column-count"), 10);
        Array.from(grid.children).forEach((card, index) => {
          const slot = card.dataset.equipmentSlot;
          if (!slot) {
            throw new Error("Missing equipment slot for gear card");
          }

          const stack = document.createElement("div");
          stack.className = index < topRowCount
            ? "gear-card-stack"
            : "gear-card-stack gear-card-stack--bottom";
          card.replaceWith(stack);

          const symbol = document.createElement("img");
          symbol.className = "gear-slot-symbol";
          symbol.src = `assets/symbols/equipment_symbols/${slot}.png`;
          const symbolWrap = document.createElement("span");
          symbolWrap.className = "gear-slot-symbol-wrap";
          symbolWrap.append(symbol);

          if (index < topRowCount) {
            stack.append(symbolWrap, card);
          } else {
            stack.append(card, symbolWrap);
          }
          updateGearSlotSymbol(card);
        });
      });
    };

    const loadCatalogScript = (source) => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = source;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Unable to load ${source}`));
      document.head.append(script);
    });

    const getGearCatalogEntryKey = (item) =>
      `${String(item[0] || "").toLowerCase()}|${item[1]}|${String(item[2] || "").toLowerCase()}|${item[3]}`;

    const hasSameGearCatalogData = (left, right) => {
      const leftStats = left[4] || {};
      const rightStats = right[4] || {};
      return left[6] === right[6]
        && JSON.stringify(left[5] || []) === JSON.stringify(right[5] || [])
        && Object.keys(leftStats).length === Object.keys(rightStats).length
        && Object.entries(leftStats).every(([key, value]) => rightStats[key] === value);
    };

    const loadGearCatalog = () => {
      const fireCatalogLoaded = activeSchool !== "fire" || window.fireGearCatalogLoaded;
      const iceCatalogLoaded = activeSchool !== "ice" || window.iceGearCatalogLoaded;
      if (Array.isArray(window.gearCatalogData)
        && fireCatalogLoaded
        && iceCatalogLoaded
        && window.fullGearCatalogLoaded) {
        return Promise.resolve(window.gearCatalogData);
      }
      if (!gearCatalogLoadPromise) {
        gearCatalogLoadPromise = (async () => {
          if (!Array.isArray(window.gearCatalogData)) {
            await loadCatalogScript("assets/gear-catalog.js");
          }
          if (!Array.isArray(window.gearCatalogData)) {
            throw new Error("Gear catalog script loaded without catalog data");
          }
          if (activeSchool === "fire" && !window.fireGearCatalogLoaded) {
            if (!Array.isArray(window.fireGearCatalogData)) {
              await loadCatalogScript("assets/fire-gear-catalog.js");
            }
            if (!Array.isArray(window.fireGearCatalogData)) {
              throw new Error("Fire gear catalog script loaded without catalog data");
            }
            if (Array.isArray(window.fireGearCatalogExtraData)) {
              window.fireGearCatalogData.push(...window.fireGearCatalogExtraData);
            }
            window.gearCatalogData.push(...window.fireGearCatalogData);
            window.fireGearCatalogLoaded = true;
          }
          if (activeSchool === "ice" && !window.iceGearCatalogLoaded) {
            if (!Array.isArray(window.iceGearCatalogData)) {
              await loadCatalogScript("assets/ice-gear-catalog.js");
            }
            if (!Array.isArray(window.iceGearCatalogData)) {
              throw new Error("Ice gear catalog script loaded without catalog data");
            }
            window.gearCatalogData.push(...window.iceGearCatalogData);
            window.iceGearCatalogLoaded = true;
          }
          if (!window.fullGearCatalogLoaded) {
            const response = await fetch("assets/full-gear-catalog.json");
            if (!response.ok) {
              throw new Error(`Full gear catalog returned HTTP ${response.status}`);
            }
            const fullCatalog = await response.json();
            if (!Array.isArray(fullCatalog)) {
              throw new Error("Full gear catalog did not contain an array");
            }
            const existingByKey = new Map();
            const getGearCatalogVariantKey = (item) =>
              `${getGearCatalogEntryKey(item)}|${String(item[7]?.variantLabel || "").toLowerCase()}`;
            window.gearCatalogData.forEach((item) => {
              const key = getGearCatalogEntryKey(item);
              if (!existingByKey.has(key)) {
                existingByKey.set(key, []);
              }
              existingByKey.get(key).push(item);
            });
            const importedKeys = new Set(window.gearCatalogData.map(getGearCatalogVariantKey));
            fullCatalog.forEach((item) => {
              if (!Array.isArray(item) || typeof item[0] !== "string" || item.length < 7) {
                throw new Error("Full gear catalog contains an invalid entry");
              }
              const key = getGearCatalogEntryKey(item);
              const existingRecords = existingByKey.get(key) || [];
              const matchingRecord = existingRecords.find((existing) => hasSameGearCatalogData(existing, item));
              if (matchingRecord) {
                const incomingMetadata = item[7] || {};
                const existingMetadata = matchingRecord[7] || {};
                if (Object.keys(incomingMetadata).length) {
                  matchingRecord[7] = { ...incomingMetadata, ...existingMetadata };
                  if (incomingMetadata.crownItem || existingMetadata.crownItem) {
                    matchingRecord[7].crownItem = true;
                  }
                  importedKeys.add(getGearCatalogVariantKey(matchingRecord));
                }
                return;
              }
              const importKey = getGearCatalogVariantKey(item);
              if (!importedKeys.has(importKey) && (!existingRecords.length || item[7]?.variantLabel)) {
                window.gearCatalogData.push(item);
                existingRecords.push(item);
                existingByKey.set(key, existingRecords);
                importedKeys.add(importKey);
              }
            });
            window.fullGearCatalogLoaded = true;
          }
          if (Array.isArray(window.schoolRecommendedGearCatalogData)) {
            const catalogKeys = new Set(window.gearCatalogData.map(getGearCatalogEntryKey));
            window.schoolRecommendedGearCatalogData.forEach((item) => {
              const key = getGearCatalogEntryKey(item);
              if (!catalogKeys.has(key)) {
                window.gearCatalogData.push(item);
                catalogKeys.add(key);
              }
            });
          }
          return window.gearCatalogData;
        })();
        gearCatalogLoadPromise.catch(() => {
          gearCatalogLoadPromise = null;
        });
      }
      return gearCatalogLoadPromise;
    };

    const getGearStatDetails = (key) => {
      if (gearStatLabels[key] && gearStatIcons[key]) {
        return {
          label: gearStatLabels[key],
          icons: gearStatIcons[key],
          percent: gearPercentStats.has(key),
          suffix: gearStatSuffixes[key] || ""
        };
      }

      const school = ["Balance", "Death", "Fire", "Ice", "Life", "Myth", "Storm", "Shadow"]
        .find((name) => key.startsWith(name));
      const isUniversal = !school && /^All[A-Z]/.test(key);
      const statName = school ? key.slice(school.length) : isUniversal ? key.slice(3) : key;
      const statLabelsBySuffix = {
        Accuracy: "Accuracy",
        Archmastery: "Archmastery",
        ArmorPiercing: "Armor Piercing",
        Block: "Critical Block",
        CriticalHit: "Critical",
        Damage: "Damage",
        FlatDamage: "Flat Damage",
        FlatReduceDamage: "Flat Resist",
        FishingLuck: "Fishing Luck",
        Healing: "Outgoing Healing",
        IncomingHealing: "Incoming Healing",
        Mastery: "Mastery",
        OutgoingHealing: "Outgoing Healing",
        PipConversion: "Pip Conversion",
        ReduceDamage: "Resist",
        StunResistance: "Stun Resistance"
      };
      const iconBySuffix = {
        Accuracy: "accuracy.png",
        Archmastery: "power-pips.png",
        ArmorPiercing: "armor-piercing.png",
        Block: "critical-block.png",
        CriticalHit: "critical.png",
        Damage: "symbol-review/images/Root/GUI/Icons/Type_Damage.png",
        FlatDamage: "symbol-review/images/GUI/Icons/Type_Damage_Flat.png",
        FlatReduceDamage: "resist.png",
        FishingLuck: "accuracy.png",
        Healing: ["healing-heart.png", "symbol-review/images/GUI/Icons/Icon_Outgoing.png"],
        IncomingHealing: ["healing-heart.png", "symbol-review/images/GUI/Icons/Icon_Incoming.png"],
        OutgoingHealing: ["healing-heart.png", "symbol-review/images/GUI/Icons/Icon_Outgoing.png"],
        PipConversion: "symbol-review/images/GUI/Icons/Icon_Pip_Conversion.png",
        ReduceDamage: "resist.png",
        StunResistance: "critical-block.png"
      };
      const isHealing = ["Healing", "OutgoingHealing", "IncomingHealing", "IncHealing"].includes(statName);
      const schoolIcon = school && !isHealing && gemSchoolIcons[school] ? [gemSchoolIcons[school]] : [];
      const statIcon = iconBySuffix[statName];
      const statIcons = Array.isArray(statIcon) ? statIcon : statIcon ? [statIcon] : [];
      const label = `${school ? `${school} ` : isUniversal ? "Universal " : ""}${statLabelsBySuffix[statName] || statName.replace(/([a-z])([A-Z])/g, "$1 $2")}`;
      const percent = /(?:Accuracy|Damage|ArmorPiercing|Healing|ReduceDamage|PowerPip|StunResistance)$/.test(statName)
        && !statName.startsWith("Flat");
      const suffix = key === "MaxHealth" ? "MAX"
        : key === "MaxMana" ? "MAX"
          : key === "PowerPip" ? "CHANCE"
            : /(?:CriticalHit|Block|Archmastery|PipConversion|ShadowPipRating)$/.test(key) ? "RATING"
              : "";
      return {
        label,
        icons: [...schoolIcon, ...statIcons],
        percent,
        suffix
      };
    };

    const createGearActionButton = (card) => {
      const hasItem = Boolean(getSelectedGear(card));
      const actionButton = document.createElement("button");
      actionButton.className = `gear-slot-action${hasItem ? "" : " gear-slot-action--add"}`;
      actionButton.type = "button";
      actionButton.dataset.gearAction = "";
      actionButton.textContent = hasItem ? "−" : "+";
      actionButton.setAttribute(
        "aria-label",
        hasItem
          ? `Remove ${card.dataset.equipmentSlot} item`
          : `Add ${card.dataset.equipmentSlot} gear`
      );
      return actionButton;
    };

    const createAltButton = (card) => {
      const button = document.createElement("button");
      button.className = "gear-slot-alt";
      button.type = "button";
      button.dataset.altAction = "";
      button.textContent = "⇅";
      button.title = "Popular alternative pieces";
      button.setAttribute("aria-label", `Show popular alternative ${card.dataset.equipmentSlot} pieces`);
      return button;
    };

    const thumbIcon = '<img class="gear-vote__icon" src="assets/symbols/ui/thumbs-up.png" alt="" aria-hidden="true">';

    const findCatalogLevel = (name, slot) => {
      const record = (window.gearCatalogData || []).find((candidate) => candidate[1] === slot
        && candidate[0].toLowerCase() === String(name).toLowerCase());
      return record?.[3] || 0;
    };

    const createVoteButton = (name, level = 0) => {
      const button = document.createElement("button");
      button.dataset.voteLevel = String(level || 0);
      button.className = "gear-vote";
      button.type = "button";
      button.dataset.voteToggle = "";
      button.dataset.voteName = name;
      button.innerHTML = `${thumbIcon}<span class="gear-vote__count" aria-hidden="true"></span>`;
      return button;
    };

    const refreshVoteButton = (card, button) => {
      const votes = window.GearVotes;
      const checkpoint = card.closest(".gear-checkpoint").dataset.checkpoint;
      const slot = card.dataset.equipmentSlot;
      const name = button.dataset.voteName;
      const count = votes.getScore(activeSchool, checkpoint, slot, name);
      const voted = votes.hasVoted(activeSchool, checkpoint, slot, name);
      const level = Number(button.dataset.voteLevel) || findCatalogLevel(name, slot);
      const tooHigh = level > Number(checkpoint) + 9;
      button.setAttribute("aria-pressed", String(voted));
      button.disabled = !votes.configured || (tooHigh && !voted);
      button.title = !votes.configured
        ? "Voting isn't set up yet"
        : tooHigh && !voted
          ? `Only gear up to level ${Number(checkpoint) + 9} can be suggested at this checkpoint`
          : voted ? "Remove your suggestion" : "Suggest as an alternative";
      button.setAttribute(
        "aria-label",
        `${voted ? "Remove suggestion for" : "Suggest"} ${name} as an alternative ${slot}. ${count} suggestion${count === 1 ? "" : "s"}`
      );
      button.querySelector(".gear-vote__count").textContent = count || "";
    };

    const refreshVoteButtons = () => {
      document.querySelectorAll(".gear-vote").forEach((button) => {
        const card = button.closest(".gear-card[data-equipment-slot]");
        if (card) {
          refreshVoteButton(card, button);
        }
      });
      document.querySelectorAll(".gear-alt").forEach((panel) => panel._renderAlternatives?.());
    };

    const loadCheckpointVotes = (checkpoint) => window.GearVotes.fetchScores(activeSchool, checkpoint.dataset.checkpoint)
      .then(refreshVoteButtons)
      .catch((error) => console.error(error));

    const renderGearSearch = (card, message = "Search the gear database by name.") => {
      const panel = document.createElement("div");
      panel.className = "item-stat-card gear-item-search";
      const header = document.createElement("div");
      header.className = "gear-item-search__header";
      const heading = document.createElement("h3");
      heading.className = "item-stat-card__name";
      heading.textContent = `${card.dataset.equipmentSlot} search`;
      const cancel = document.createElement("button");
      cancel.className = "gear-item-search__cancel";
      cancel.type = "button";
      cancel.dataset.cancelGearSearch = "";
      cancel.textContent = "×";
      cancel.setAttribute("aria-label", "Cancel gear search");
      header.append(heading, cancel);

      const input = document.createElement("input");
      input.className = "gear-item-search__input";
      input.type = "search";
      input.autocomplete = "off";
      input.placeholder = "Search...";
      input.setAttribute("aria-label", `Search ${card.dataset.equipmentSlot} gear database`);

      const status = document.createElement("p");
      status.className = "gear-item-search__status";
      status.setAttribute("aria-live", "polite");
      status.textContent = message;
      const results = document.createElement("ul");
      results.className = "gear-item-search__results";
      panel.append(header, input, status, results);
      card.replaceChildren(panel);
      card.classList.remove("gear-card--catalog");
      card.classList.add("gear-card--missing");
      return input;
    };

    const gearSearchRequestByCard = new WeakMap();

    const isCrownGearRecord = (item) => {
      const crownFlags = [
        item.isCrown,
        item.is_crown,
        item.crownShop,
        item.crown_shop,
        item.isCrownItem,
        item.is_crown_item,
        item.isPremium,
        item.is_premium
      ];
      if (crownFlags.some((value) => value === true || String(value).toLowerCase() === "true")) {
        return true;
      }
      const markers = [
        item.adjectives,
        item.tags,
        item.categories,
        item.source,
        item.sources,
        item.acquisition,
        item.shop,
        item.vendor
      ];
      return /\bcrown(?:s|item|shop|only|gear)?\b/i.test(JSON.stringify(markers));
    };

    const normalizeGearSearchItem = (item, slot) => {
      const name = item.displayName || item.display_name || item.name;
      if (typeof name !== "string" || /^test\b/i.test(name)) {
        return null;
      }
      const itemSlot = item.sub_type || item.subType || item.slot || item.equipmentSlot;
      if (itemSlot && String(itemSlot).toLowerCase() !== slot) {
        return null;
      }
      const schoolValue = item.school || item.schoolName || item.school_name;
      const schoolName = typeof schoolValue === "string"
        ? schoolValue
        : schoolValue?.name || schoolValue?.displayName || schoolValue?.display_name;
      const school = ["All", "Balance", "Death", "Fire", "Ice", "Life", "Myth", "Storm"]
        .find((candidate) => candidate.toLowerCase() === String(schoolName || "").toLowerCase()) || "All";
      const levelValue = item.level
        ?? item.levelRequirement
        ?? item.level_requirement
        ?? item.minLevel
        ?? item.min_level
        ?? item.requiredLevel;
      const level = Number(levelValue);
      const rawStats = item.stats || item.gear_search_stats || {};
      const stats = Object.fromEntries(Object.entries(rawStats)
        .map(([key, value]) => [String(key).replace(/^Canonical/, ""), Number(value)])
        .filter(([, value]) => Number.isFinite(value)));
      const rawSockets = item.sockets || item.socketTypes || item.socket_types;
      const sockets = Array.isArray(rawSockets) ? rawSockets.filter((socket) => typeof socket === "string") : [];
      const id = item.templateIdString || item.templateId || item.id;
      let wikiUrl = id ? `https://wizard404.com/gear/${encodeURIComponent(id)}` : "";
      if (item.href) {
        try {
          const resolvedUrl = new URL(item.href, "https://wizard404.com");
          if (resolvedUrl.hostname === "wizard404.com" && resolvedUrl.pathname.startsWith("/gear/")) {
            wikiUrl = resolvedUrl.href;
          }
        } catch (error) {
          console.warn(`Unable to resolve gear URL for ${name}`, error);
        }
      }
      return [
        name,
        slot,
        school,
        Number.isFinite(level) && level >= 0 ? level : 0,
        stats,
        sockets,
        Boolean(item.noAuction ?? item.no_auction),
        { wikiUrl, searchRecord: item, crownItem: Boolean(isCrownGearRecord(item)) }
      ];
    };

    const renderGearSearchMatches = (card, matches, query, remote = false) => {
      const panel = card.querySelector(".gear-item-search");
      const status = panel.querySelector(".gear-item-search__status");
      const results = panel.querySelector(".gear-item-search__results");
      results.replaceChildren();
      if (!matches.length) {
        status.textContent = "No matching equipment found.";
        return;
      }
      const displayedMatches = matches.slice(0, 100);
      status.textContent = matches.length > displayedMatches.length
        ? `Showing ${displayedMatches.length} of ${matches.length} matches; refine your search.`
        : `${matches.length} match${matches.length === 1 ? "" : "es"}:`;
      displayedMatches.forEach((record, index) => {
        const option = document.createElement("li");
        const button = document.createElement("button");
        button.className = "gear-item-search__result";
        button.type = "button";
        button.dataset.gearResult = String(index);
        const name = document.createElement("strong");
        name.textContent = record[0];
        const detail = document.createElement("small");
        detail.textContent = [
          record[2],
          record[3] > 0 ? `Level ${record[3]}+` : "",
          record[7]?.variantLabel || ""
        ]
          .filter(Boolean)
          .join(" · ");
        button.append(name, detail);
        option.append(button);
        results.append(option);
      });
      panel._gearMatches = displayedMatches;
      panel.dataset.query = query;
    };

    const updateGearSearchResults = async (card, query) => {
      const panel = card.querySelector(".gear-item-search");
      if (!panel) {
        return;
      }
      const status = panel.querySelector(".gear-item-search__status");
      const normalizedQuery = query.trim().toLowerCase();
      const requestId = (gearSearchRequestByCard.get(card) || 0) + 1;
      gearSearchRequestByCard.set(card, requestId);
      panel._gearMatches = [];
      panel.querySelector(".gear-item-search__results").replaceChildren();
      if (!Array.isArray(window.gearCatalogData)) {
        status.textContent = "The gear database is unavailable. Reopen search to retry.";
        return;
      }
      if (!normalizedQuery) {
        status.textContent = "Type at least two characters to search.";
        return;
      }
      if (normalizedQuery.length < 2) {
        status.textContent = "Type one more character to search.";
        return;
      }

      const checkpointLevel = Number(card.closest(".gear-checkpoint").dataset.checkpoint);
      const compareMatches = (left, right) => {
        const leftLevel = Number(left[3]);
        const rightLevel = Number(right[3]);
        const leftExact = leftLevel > 0 && leftLevel === checkpointLevel;
        const rightExact = rightLevel > 0 && rightLevel === checkpointLevel;
        const leftStarts = left[0].toLowerCase().startsWith(normalizedQuery);
        const rightStarts = right[0].toLowerCase().startsWith(normalizedQuery);
        const leftSortLevel = leftLevel > 0 ? leftLevel : Infinity;
        const rightSortLevel = rightLevel > 0 ? rightLevel : Infinity;
        return Number(rightExact) - Number(leftExact)
          || Number(rightStarts) - Number(leftStarts)
          || leftSortLevel - rightSortLevel
          || left[0].localeCompare(right[0])
          || String(left[7]?.variantLabel || "").localeCompare(String(right[7]?.variantLabel || ""));
      };
      const localMatches = window.gearCatalogData
        .filter((item) => {
          const itemSchool = String(item[2] || "").toLowerCase();
          return item[1] === card.dataset.equipmentSlot
            && (!itemSchool || itemSchool === "all" || itemSchool === activeSchool)
            && item[0].toLowerCase().includes(normalizedQuery);
        })
        .sort(compareMatches);
      renderGearSearchMatches(card, localMatches, query);

      await new Promise((resolve) => window.setTimeout(resolve, 250));
      if (gearSearchRequestByCard.get(card) !== requestId || !card.contains(panel)) {
        return;
      }
      try {
        const endpoint = new URL("https://wizard404.com/api/search");
        endpoint.searchParams.set("view", "items");
        endpoint.searchParams.set("type", "gear");
        endpoint.searchParams.set("sub_type", card.dataset.equipmentSlot);
        endpoint.searchParams.set("q", query.trim());
        endpoint.searchParams.set("per_page", "480");
        const response = await fetchWithTimeout(endpoint, {
          headers: { Accept: "application/json" },
          credentials: "omit"
        });
        if (!response.ok) {
          throw new Error(`Wizard404 gear search returned HTTP ${response.status}`);
        }
        const payload = await response.json();
        const items = Array.isArray(payload.data?.items)
          ? payload.data.items
          : payload.results?.gear;
        if (!Array.isArray(items)) {
          throw new Error("Wizard404 returned an unexpected gear search response");
        }
        const pageCount = Number(payload.data?.pagination?.total_pages ?? 1);
        if (!Number.isInteger(pageCount) || pageCount < 0 || (pageCount === 0 && items.length)) {
          throw new Error("Wizard404 returned an invalid gear result page count");
        }
        if (pageCount > 20) {
          throw new Error("Too many online results; refine your search");
        }
        for (let page = 2; page <= pageCount; page += 1) {
          if (gearSearchRequestByCard.get(card) !== requestId || !card.contains(panel)) {
            return;
          }
          const pageEndpoint = new URL(endpoint);
          pageEndpoint.searchParams.set("page", String(page));
          const pageResponse = await fetchWithTimeout(pageEndpoint, {
            headers: { Accept: "application/json" },
            credentials: "omit"
          });
          if (!pageResponse.ok) {
            throw new Error(`Wizard404 gear search page ${page} returned HTTP ${pageResponse.status}`);
          }
          const pagePayload = await pageResponse.json();
          if (!Array.isArray(pagePayload.data?.items)) {
            throw new Error(`Wizard404 returned an invalid gear search page ${page}`);
          }
          items.push(...pagePayload.data.items);
        }
        const onlineMatches = items
          .map((item) => normalizeGearSearchItem(item, card.dataset.equipmentSlot))
          .filter(Boolean)
          .filter((record) => catalogMatchesSchool(record));
        const uniqueMatches = new Map();
        const localMatchesByKey = new Map();
        localMatches.forEach((record) => {
          const baseKey = getGearCatalogEntryKey(record);
          if (!localMatchesByKey.has(baseKey)) {
            localMatchesByKey.set(baseKey, []);
          }
          localMatchesByKey.get(baseKey).push(record);
          const key = `${baseKey}|${String(record[7]?.variantLabel || "").toLowerCase()}`;
          uniqueMatches.set(key, record);
        });
        onlineMatches.forEach((record) => {
          const baseKey = getGearCatalogEntryKey(record);
          const localCandidates = localMatchesByKey.get(baseKey);
          if (localCandidates) {
            const exactRecord = localCandidates.find((candidate) =>
              hasSameGearCatalogData(candidate, record)
            );
            const matchingRecord = exactRecord || localCandidates[0];
            const onlineMetadata = { ...record[7] };
            delete onlineMetadata.wikiUrl;
            delete onlineMetadata.searchRecord;
            const localMetadata = matchingRecord[7] || {};
            matchingRecord[7] = {
              ...onlineMetadata,
              ...localMetadata,
              crownItem: Boolean(localMetadata.crownItem || onlineMetadata.crownItem),
              variantLabel: localMetadata.variantLabel || onlineMetadata.variantLabel
            };
            return;
          }
          const key = `${baseKey}|${String(record[7]?.variantLabel || "").toLowerCase()}`;
          const existing = uniqueMatches.get(key);
          if (!existing) {
            uniqueMatches.set(key, record);
          } else {
            uniqueMatches.set(key, [
              ...existing.slice(0, 6),
              Boolean(existing[6] || record[6]),
              { ...record[7], ...existing[7], crownItem: Boolean(existing[7]?.crownItem || record[7]?.crownItem) }
            ]);
          }
        });
        if (gearSearchRequestByCard.get(card) === requestId && card.contains(panel)) {
          const matches = [...uniqueMatches.values()].sort(compareMatches);
          renderGearSearchMatches(card, matches, query, true);
        }
      } catch (error) {
        if (gearSearchRequestByCard.get(card) === requestId && card.contains(panel)) {
          renderGearSearchMatches(card, localMatches, query);
          const localMatchSummary = localMatches.length > 100
            ? `Showing the first 100 of ${localMatches.length} local matches; refine your search.`
            : `Showing ${localMatches.length} local match${localMatches.length === 1 ? "" : "es"}.`;
          status.textContent = `Online search failed: ${error.message}. ${localMatchSummary}`;
        }
        console.error("Unable to search Wizard404 gear", error);
      }
    };

    const catalogMatchesSchool = (record) => {
      const recordSchool = String(record[2] || "").toLowerCase();
      return !recordSchool || recordSchool === "all" || recordSchool === activeSchool;
    };

    const renderAlternativesPanel = (card) => {
      const slot = card.dataset.equipmentSlot;
      const checkpoint = card.closest(".gear-checkpoint").dataset.checkpoint;
      const panel = document.createElement("div");
      panel.className = "item-stat-card gear-item-search gear-alt";
      const header = document.createElement("div");
      header.className = "gear-item-search__header";
      const heading = document.createElement("h3");
      heading.className = "item-stat-card__name";
      heading.textContent = `Popular ${slot} alternatives`;
      const cancel = document.createElement("button");
      cancel.className = "gear-item-search__cancel";
      cancel.type = "button";
      cancel.dataset.cancelGearSearch = "";
      cancel.textContent = "×";
      cancel.setAttribute("aria-label", "Close alternative pieces");
      header.append(heading, cancel);

      const input = document.createElement("input");
      input.className = "gear-item-search__input gear-alt__input";
      input.type = "search";
      input.autocomplete = "off";
      input.placeholder = "Search...";
      input.setAttribute("aria-label", `Search alternative ${slot} pieces`);
      const status = document.createElement("p");
      status.className = "gear-item-search__status";
      status.setAttribute("aria-live", "polite");
      const list = document.createElement("ul");
      list.className = "gear-alt__list";
      panel.append(header, input, status, list);

      panel._renderAlternatives = () => {
        const query = input.value.trim().toLowerCase();
        const catalog = Array.isArray(window.gearCatalogData) ? window.gearCatalogData : [];
        const recordsByName = new Map();
        catalog.forEach((record) => {
          if (record[1] === slot && catalogMatchesSchool(record)) {
            recordsByName.set(record[0].toLowerCase(), record);
          }
        });
        const entries = window.GearVotes.getRanked(activeSchool, checkpoint, slot)
          .map((entry, index) => ({ ...entry, rank: index + 1 }));
        const known = new Set(entries.map((entry) => entry.name.toLowerCase()));
        let shown = entries.filter((entry) => !query || entry.name.toLowerCase().includes(query));
        if (query.length >= 2) {
          const extras = [...recordsByName.values()]
            .filter((record) => record[0].toLowerCase().includes(query) && !known.has(record[0].toLowerCase()))
            .sort((left, right) => Number(right[0].toLowerCase().startsWith(query))
              - Number(left[0].toLowerCase().startsWith(query)) || left[0].localeCompare(right[0]))
            .slice(0, 25)
            .map((record) => ({ name: record[0], votes: 0, rank: null }));
          shown = shown.concat(extras);
        }

        const scrollTop = list.scrollTop;
        list.replaceChildren();
        shown.forEach((entry) => {
          const item = document.createElement("li");
          const medal = { 1: "gold", 2: "silver", 3: "bronze" }[entry.rank];
          item.className = `gear-alt__entry${medal ? ` gear-alt__entry--${medal}` : ""}`;
          if (medal) {
            const bookmark = document.createElement("span");
            bookmark.className = `gear-alt__bookmark gear-alt__bookmark--${medal}`;
            bookmark.textContent = `#${entry.rank}`;
            bookmark.setAttribute("aria-label", `Ranked number ${entry.rank}`);
            item.append(bookmark);
          }
          const pick = document.createElement("button");
          pick.className = "gear-alt__pick";
          pick.type = "button";
          pick.dataset.altPick = entry.name;
          const name = document.createElement("strong");
          name.textContent = entry.name;
          const detail = document.createElement("small");
          const record = recordsByName.get(entry.name.toLowerCase());
          detail.textContent = [
            entry.rank && entry.rank > 3 ? `#${entry.rank}` : "",
            record?.[3] > 0 ? `Level ${record[3]}+` : ""
          ].filter(Boolean).join(" · ");
          pick.append(name, detail);
          const vote = createVoteButton(entry.name, record?.[3]);
          item.append(pick, vote);
          list.append(item);
          refreshVoteButton(card, vote);
        });
        list.scrollTop = scrollTop;

        if (shown.length) {
          status.textContent = query ? `${shown.length} piece${shown.length === 1 ? "" : "s"} found:` : "Most suggested first:";
        } else if (query) {
          status.textContent = query.length < 2 ? "Type one more character to search." : "No matching equipment found.";
        } else {
          status.textContent = window.GearVotes.configured
            ? "No suggestions yet. Search to find a piece and suggest it."
            : "Voting isn't set up yet. Search to find a piece.";
        }
      };

      card.replaceChildren(panel);
      card.classList.remove("gear-card--catalog");
      card.classList.add("gear-card--missing");
      panel._renderAlternatives();
      return input;
    };

    const renderGearCard = (card, item, emptyLabel = "No item selected") => {
      card.replaceChildren();
      card.classList.toggle("gear-card--catalog", Boolean(item));
      card.classList.toggle("gear-card--missing", !item);
      if (!item) {
        const empty = document.createElement("p");
        empty.className = "gear-card__empty";
        if (card.hasAttribute("data-bazaar-guidance")) {
          empty.classList.add("gear-card__empty--bazaar-guidance");
          const icon = document.createElement("img");
          icon.src = "assets/symbols/stats/max-health.png";
          icon.alt = "";
          icon.setAttribute("aria-hidden", "true");
          const guidance = document.createElement("span");
          guidance.textContent = "Buy Bazaar gear every 5 levels for max HP";
          empty.append(icon, guidance);
        } else if (card.dataset.assumedHealth) {
          empty.textContent = "Negligible";
          const assumedHealth = document.createElement("span");
          assumedHealth.textContent = "+100 HP assumed";
          empty.append(assumedHealth);
        } else {
          empty.textContent = emptyLabel;
        }
        card.append(empty);
        return;
      }

      const panel = document.createElement("div");
      panel.className = "item-stat-card";
      const header = document.createElement("div");
      header.className = "item-stat-card__header";
      const name = document.createElement("h3");
      name.className = "item-stat-card__name";
      name.textContent = item.name || item[0];
      header.append(name, createVoteButton(item.name || item[0], item.level));
      panel.append(header);

      const stats = document.createElement("ul");
      stats.className = "item-stat-card__stats";

      if (item.deckLimits) {
        Object.entries(item.deckLimits).forEach(([label, value]) => {
          const limit = document.createElement("li");
          limit.textContent = `${label}: ${value}`;
          stats.append(limit);
        });
      }
      Object.entries(item.stats).forEach(([key, value]) => {
        const { label, icons, percent, suffix } = getGearStatDetails(key);
        const stat = document.createElement("li");
        const formattedValue = `+${value}${percent ? "%" : ""}`;
        stat.setAttribute("aria-label", `${formattedValue} ${label}${suffix ? ` ${suffix}` : ""}`);
        const visibleValue = document.createElement("span");
        visibleValue.setAttribute("aria-hidden", "true");
        visibleValue.textContent = formattedValue;
        stat.append(visibleValue, createStatSymbols(icons, "stat-symbol-group", label));
        if (suffix) {
          const visibleSuffix = document.createElement("span");
          visibleSuffix.setAttribute("aria-hidden", "true");
          visibleSuffix.textContent = suffix;
          stat.append(visibleSuffix);
        }
        stats.append(stat);
      });
      panel.append(stats);

      if (Array.isArray(item.spells) && item.spells.length) {
        const spells = document.createElement("section");
        spells.className = "item-stat-card__spells";
        const heading = document.createElement("h4");
        heading.textContent = "Spells";
        const spellList = document.createElement("ul");
        const spellEntries = Array.isArray(item.spellCards) && item.spellCards.length
          ? item.spellCards
          : item.spells.map((name) => ({ name, ...spellImages[name] }));
        spellEntries.forEach((spellImage) => {
          const spellName = spellImage.name;
          const spell = document.createElement("li");
          if (spellImage?.imageUrl && spellImage?.pageUrl) {
            const link = document.createElement("a");
            link.className = "item-stat-card__spell-link";
            link.href = spellImage.pageUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            const imageHost = spellImage.pageUrl.startsWith("https://www.wizspells.com/") ? "WizSpells" : "Wizard404";
            link.setAttribute("aria-label", `View ${spellName} item card on ${imageHost} (opens in a new tab)`);
            const image = document.createElement("img");
            image.className = "item-stat-card__spell-image";
            image.src = spellImage.imageUrl;
            image.alt = `${spellName} item card`;
            image.loading = "lazy";
            image.decoding = "async";
            image.addEventListener("load", () => image.classList.add("is-loaded"));
            image.addEventListener("error", () => {
              if (spellImage.fallbackImageUrl && image.src !== spellImage.fallbackImageUrl) {
                image.src = spellImage.fallbackImageUrl;
                return;
              }
              const fallback = document.createElement("span");
              fallback.className = "item-stat-card__spell-fallback";
              fallback.textContent = `${spellName} card unavailable`;
              link.replaceChildren(fallback);
              console.error(`Unable to load spell card image for ${spellName}`);
            });
            link.append(image);
            spell.append(link);
          } else {
            const fallback = document.createElement("span");
            fallback.className = "item-stat-card__spell-fallback";
            fallback.textContent = `${spellName} card art unavailable`;
            spell.append(fallback);
          }
          if (spellImage.count > 1) {
            const count = document.createElement("span");
            count.className = "item-stat-card__spell-count";
            count.textContent = `x${spellImage.count}`;
            spell.append(count);
          }
          spellList.append(spell);
        });
        spells.append(heading, spellList);
        if (item.spellLookupError) {
          const status = document.createElement("p");
          status.className = "item-stat-card__spell-status";
          status.textContent = `Spell card lookup failed: ${item.spellLookupError}`;
          spells.append(status);
        }
        panel.append(spells);
      } else if (item.spellCount || item.spellLookupError || item.spellLookupPending) {
        const spells = document.createElement("section");
        spells.className = "item-stat-card__spells";
        const heading = document.createElement("h4");
        heading.textContent = "Spells";
        spells.append(heading);
        if (item.spellCount) {
          const note = document.createElement("p");
          note.textContent = item.spellCountSource
            ? `${item.spellCount} shown on ${item.spellCountSource}; names not available.`
            : `${item.spellCount} shown in source image; names not available.`;
          spells.append(note);
        }
        if (item.spellLookupError) {
          const status = document.createElement("p");
          status.className = "item-stat-card__spell-status";
          status.textContent = `Spell card lookup failed: ${item.spellLookupError}`;
          spells.append(status);
        }
        if (item.spellLookupPending) {
          const status = document.createElement("p");
          status.className = "item-stat-card__spell-status";
          status.textContent = "Looking up spell cards...";
          spells.append(status);
        }
        panel.append(spells);
      }

      const pinSockets = getPinSocketTypes(item, card.dataset.equipmentSlot);
      if (item.sockets.length || pinSockets.length) {
        const sockets = document.createElement("div");
        sockets.className = "item-stat-card__sockets";
        const heading = document.createElement("h4");
        heading.textContent = "Sockets";
        sockets.append(heading);
        const socketList = document.createElement("ul");
        item.sockets.forEach((socketType) => {
          if (!socketLabels[socketType]) {
            return;
          }
          const socket = document.createElement("li");
          const socketLock = document.createElement("img");
          socketLock.className = "item-stat-card__socket-lock";
          socketLock.src = "assets/symbols/stats/slot-lock.png";
          socketLock.alt = "";
          socketLock.setAttribute("aria-hidden", "true");
          socket.setAttribute("aria-label", `Locked ${socketLabels[socketType]} socket`);
          const socketName = document.createElement("span");
          socketName.setAttribute("aria-hidden", "true");
          socketName.textContent = `(${socketLabels[socketType]})`;
          socket.append(socketLock, socketName);
          socketList.append(socket);
        });
        pinSockets.forEach((socketType) => {
          const socket = document.createElement("li");
          const name = socketType === "SOCKETTYPE_PINSQUAREPIP" ? "Power" : pinSocketLabels[socketType];
          const icon = document.createElement("img");
          icon.className = "item-stat-card__pin-socket";
          icon.src = `assets/symbols/pins/Pins_Square_${pinAssetTypes[socketType]}_Empty.png`;
          icon.alt = "";
          const socketName = document.createElement("span");
          socketName.setAttribute("aria-hidden", "true");
          socketName.textContent = `(${name})`;
          socket.setAttribute("aria-label", `${name} pin socket`);
          socket.append(icon, socketName);
          socketList.append(socket);
        });
        if (socketList.childElementCount) {
          sockets.append(socketList);
          panel.append(sockets);
        }
      }

      const details = document.createElement("ul");
      details.className = "item-stat-card__details";
      const schoolName = item.school || item[2] || "All";
      if (schoolName.toLowerCase() === "all") {
        const school = document.createElement("li");
        school.textContent = "All Schools";
        details.append(school);
      } else {
        const school = document.createElement("li");
        const symbol = document.createElement("img");
        symbol.className = "item-stat-card__school-symbol";
        const schoolSymbolName = ["Balance", "Death", "Fire", "Ice", "Life", "Myth", "Storm"]
          .find((name) => name.toLowerCase() === schoolName.toLowerCase());
        if (schoolSymbolName) {
          symbol.src = `symbol-review/images/GUI/Icons/Icon_SM_${schoolSymbolName}.png`;
          symbol.alt = schoolSymbolName;
        } else {
          symbol.hidden = true;
          symbol.alt = "";
        }
        const restriction = document.createElement("span");
        restriction.textContent = "School Only";
        school.append(symbol, " ", restriction);
        details.append(school);
      }
      const levelValue = item.level ?? item[3];
      if (levelValue > 0) {
        const level = document.createElement("li");
        level.textContent = `Level ${levelValue}+`;
        details.append(level);
      }
      if (item.variantLabel) {
        const variant = document.createElement("li");
        variant.textContent = `Variant: ${item.variantLabel}`;
        details.append(variant);
      }
      if (item.noAuction || item[6]) {
        const restriction = document.createElement("li");
        const flag = document.createElement("img");
        flag.className = "item-stat-card__no-auction";
        flag.src = "assets/symbols/ui/no-auction.png";
        flag.alt = "No Auction";
        flag.title = "No Auction";
        restriction.append(flag);
        details.append(restriction);
      }
      if (item.crownItem) {
        const crown = document.createElement("li");
        const symbol = document.createElement("img");
        symbol.className = "item-stat-card__crown-gear";
        symbol.src = "assets/symbols/ui/crowns-only.png";
        symbol.alt = "Crowns item";
        symbol.title = "Crowns item";
        crown.append(symbol);
        details.append(crown);
      }
      if (details.childElementCount) {
        panel.append(details);
      }
      card.append(panel);
    };

    const renderGearCards = () => {
      document.querySelectorAll(".gear-card[data-equipment-slot]").forEach((card) => {
        const item = getSelectedGear(card);
        originalGearByCard.set(card, item);
        selectedGearByCard.set(card, item);
        const emptyLabel = card.querySelector("p")?.innerText || "No item selected";
        originalEmptyLabelByCard.set(card, emptyLabel);
        renderGearCard(card, item, emptyLabel);
      });
    };

    const gearStatTotals = {
      MaxHealth: "health",
      AllDamage: "damage",
      [activeSchoolDamageStat]: "damage",
      PowerPip: "power-pip",
      [`${activeSchoolName}Accuracy`]: "accuracy",
      AllAccuracy: "accuracy",
      [`${activeSchoolName}ReduceDamage`]: "resist",
      AllReduceDamage: "resist",
      [`${activeSchoolName}CriticalHit`]: "critical",
      AllCriticalHit: "critical",
      [`${activeSchoolName}Block`]: "critical-block",
      AllBlock: "critical-block",
      [`${activeSchoolName}ArmorPiercing`]: "pierce",
      AllArmorPiercing: "pierce",
    };

    const getGearStatTotal = (item, statName) => {
      if (!item) {
        return 0;
      }
      const stats = item.stats || {};
      return Object.entries(gearStatTotals).reduce((total, [gearStat, totalStat]) =>
        totalStat === statName ? total + Number(stats[gearStat] || 0) : total, 0);
    };

    const getGearCardStatTotal = (card, item, statName) => getGearStatTotal(item, statName)
      + (!item && statName === "health" ? Number(card.dataset.assumedHealth || 0) : 0);

    const getStatBaseline = (checkpoint, statName, fallbackValue) => {
      if (activeSchool !== "storm" || checkpoint.dataset.checkpoint === "190") {
        const baseStats = activeSchool === "storm" ? stormBaseStatsByCheckpoint : schoolBaseStatsByCheckpoint[activeSchool];
        const characterValue = baseStats?.[checkpoint.dataset.checkpoint]?.[statName] || 0;
        const baseGrid = checkpoint.querySelector('.gear-grid[data-gear-set-index="0"]')
          || checkpoint.querySelector(".gear-grid");
        const gearValue = baseGrid
          ? [...baseGrid.querySelectorAll(".gear-card[data-equipment-slot]")].reduce((total, card) =>
            total + getGearCardStatTotal(card, robeBaselineByCard.get(card) || originalGearByCard.get(card), statName), 0)
          : 0;
        const petValue = assumedPetStats[statName] || 0;
        const value = characterValue + gearValue + petValue;
        return { value, hasValue: value !== 0 || fallbackValue !== 0 };
      }
      if (statName !== "health" && statName !== "power-pip") {
        const baseValue = checkpoint.querySelector(`[data-stat="${statName}"]`)?.dataset.baseValue;
        return { value: fallbackValue, hasValue: Boolean(baseValue?.trim()) };
      }
      const characterValue = stormBaseStatsByCheckpoint[checkpoint.dataset.checkpoint]?.[statName];
      if (!Number.isFinite(characterValue)) {
        return { value: fallbackValue, hasValue: fallbackValue !== 0 };
      }
      const gearValue = stormRecommendedGearTotalsByCheckpoint[checkpoint.dataset.checkpoint]?.[statName];
      if (!Number.isFinite(gearValue)) {
        return { value: fallbackValue, hasValue: fallbackValue !== 0 };
      }
      return {
        value: characterValue + gearValue,
        hasValue: characterValue > 0 || gearValue !== 0
      };
    };

    const getGearSetBaseAdjustment = (checkpoint, statName) => {
      const activeGrid = checkpoint.querySelector(".gear-grid:not([hidden])");
      const baseGrid = checkpoint.querySelector('.gear-grid[data-gear-set-index="0"]') || activeGrid;
      if (!activeGrid || !baseGrid || activeGrid === baseGrid) {
        return 0;
      }

      const baseCardsBySlot = new Map([...baseGrid.querySelectorAll(".gear-card[data-equipment-slot]")]
        .map((card) => [card.dataset.equipmentSlot, card]));
      return [...activeGrid.querySelectorAll(".gear-card[data-equipment-slot]")].reduce((total, card) => {
        const baseCard = baseCardsBySlot.get(card.dataset.equipmentSlot);
        const activeBaseline = getGearCardStatTotal(card, originalGearByCard.get(card), statName);
        const baseBaseline = baseCard
          ? getGearCardStatTotal(baseCard, originalGearByCard.get(baseCard), statName)
          : 0;
        return total + activeBaseline - baseBaseline;
      }, 0);
    };

    const getGearStatAdjustment = (checkpoint, statName) => {
      const activeGrid = checkpoint.querySelector(".gear-grid:not([hidden])");
      if (!activeGrid) {
        return 0;
      }

      return [...activeGrid.querySelectorAll(".gear-card[data-equipment-slot]")].reduce((total, card) => {
        const currentTotal = getGearCardStatTotal(card, getSelectedGear(card), statName);
        const baselineTotal = getGearCardStatTotal(card, robeBaselineByCard.get(card) || originalGearByCard.get(card), statName);
        return total + currentTotal - baselineTotal;
      }, 0);
    };

    const createGearItemFromCatalogRecord = (record) => ({
      name: record[0],
      school: record[2],
      level: record[3] ?? null,
      stats: record[4],
      sockets: record[5],
      noAuction: record[6],
      ...record[7]
    });

    const getGearSearchUrl = (item) => {
      const url = new URL("https://wizard404.com/gear");
      url.searchParams.set("q", item.name);
      return url.href;
    };

    const DROP_CATALOG_URL = "https://dropdata.zytuber2273.workers.dev";
    const catalogItemCache = new Map();
    const catalogSourceCache = new Map();

    const resolveCatalogItem = (item, slot) => {
      const key = [item.name, slot, item.school || "", item.level || ""].join("|").toLocaleLowerCase();
      if (catalogItemCache.has(key)) {
        return catalogItemCache.get(key);
      }
      const url = new URL("/resolve", DROP_CATALOG_URL);
      url.searchParams.set("name", item.name);
      url.searchParams.set("slot", slot);
      if (item.school) url.searchParams.set("school", item.school);
      if (Number(item.level) > 0) url.searchParams.set("level", String(item.level));
      const request = fetchWithTimeout(url, { credentials: "omit" }).then(async (response) => {
        if (!response.ok) {
          throw new Error(`Drop catalog item lookup returned HTTP ${response.status}`);
        }
        const data = await response.json();
        if (!data || !("item" in data)
          || (data.item !== null && (!Number.isSafeInteger(data.item.id) || data.item.id <= 0))) {
          throw new Error("Drop catalog returned an invalid item");
        }
        return data.item;
      });
      catalogItemCache.set(key, request);
      request.catch(() => catalogItemCache.delete(key));
      return request;
    };

    const getCatalogSources = (ids) => {
      const key = [...new Set(ids)].sort((a, b) => a - b).join(",");
      if (catalogSourceCache.has(key)) {
        return catalogSourceCache.get(key);
      }
      const url = new URL("/sources", DROP_CATALOG_URL);
      url.searchParams.set("ids", key);
      const request = fetchWithTimeout(url, { credentials: "omit" }).then(async (response) => {
        if (!response.ok) {
          throw new Error(`Drop catalog returned HTTP ${response.status}`);
        }
        const data = await response.json();
        if (!data?.sources || !data.progress || typeof data.progress.complete !== "boolean") {
          throw new Error("Drop catalog returned invalid sources");
        }
        return data;
      });
      catalogSourceCache.set(key, request);
      request.then(() => {
        window.setTimeout(() => {
          if (catalogSourceCache.get(key) === request) catalogSourceCache.delete(key);
        }, 300000);
      }, () => catalogSourceCache.delete(key));
      return request;
    };

    const findGearWikiUrl = async (item, slot) => {
      try {
        const resolved = await resolveCatalogItem(item, slot);
        if (resolved) {
          return `https://wizard404.com/gear/${resolved.id}`;
        }
      } catch (error) {
        console.error(`Unable to resolve catalog item ${item.name}`, error);
      }
      return getGearSearchUrl(item);
    };

    const getExactItemSpells = (id) => {
      if (itemSpellCache.has(id)) return itemSpellCache.get(id);
      const url = new URL("/item-spells", DROP_CATALOG_URL);
      url.searchParams.set("id", String(id));
      const request = fetchWithTimeout(url, { credentials: "omit" }).then(async (response) => {
        if (response.status === 404) throw new Error("Spell lookup requires the updated dropdata Worker");
        if (!response.ok) throw new Error(`Spell lookup returned HTTP ${response.status}`);
        const data = await response.json();
        if (data?.itemId !== id || !Array.isArray(data.spells)
          || data.spells.some((spell) => !Number.isSafeInteger(spell.id) || spell.id <= 0
            || typeof spell.name !== "string" || !spell.name.trim()
            || !Number.isSafeInteger(spell.count) || spell.count <= 0)) {
          throw new Error("Drop catalog returned invalid spell data");
        }
        return data.spells.map((spell) => ({
          ...spell,
          imageUrl: `https://wizard404.com/resolve-spell-card/${spell.id}?is_item_card=true`,
          pageUrl: `https://wizard404.com/spell/${spell.id}`
        }));
      });
      itemSpellCache.set(id, request);
      request.catch(() => itemSpellCache.delete(id));
      return request;
    };

    const normalizeSpellName = (value) => String(value || "")
      .replace(/Wizard101 Spell Image$/i, "")
      .replace(/-item-card-background(?:\.[a-z0-9]+)?$/i, "")
      .replace(/\s+(?:amulet|wand|athame|ring|deck|robe|hat|boots?|shoe)(?:\s+\d+)?$/i, "")
      .replace(/[_-]+/g, " ")
      .replace(/[^a-z0-9]+/gi, " ")
      .trim()
      .toLocaleLowerCase();

    const normalizeGearSpellItemName = (value) => String(value || "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/gi, " ")
      .trim()
      .toLocaleLowerCase();

    const loadGearSpellCatalog = () => {
      if (gearSpellCatalogPromise) {
        return gearSpellCatalogPromise;
      }
      gearSpellCatalogPromise = fetchWithTimeout("assets/gear-spell-catalog.json", { credentials: "omit" })
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Local gear spell catalog returned HTTP ${response.status}`);
          }
          return response.json();
        })
        .then((catalog) => {
          if (catalog?.schemaVersion !== 1 || !Array.isArray(catalog.items)) {
            throw new Error("Local gear spell catalog has an unsupported format");
          }
          const byNameAndSlot = new Map();
          catalog.items.forEach((record) => {
            if (!record?.name || !record.slot
              || !(Array.isArray(record.spells) && record.spells.length)
                && !(Array.isArray(record.spellCandidates) && record.spellCandidates.length)) {
              return;
            }
            const key = `${normalizeGearSpellItemName(record.name)}|${record.slot}`;
            if (!byNameAndSlot.has(key)) {
              byNameAndSlot.set(key, []);
            }
            byNameAndSlot.get(key).push(record);
          });
          return byNameAndSlot;
        })
        .catch((error) => {
          gearSpellCatalogPromise = null;
          throw error;
        });
      return gearSpellCatalogPromise;
    };

    const getLocalGearSpellMetadata = async (item, slot) => {
      if (!item?.name || !slot) {
        return { spells: [], candidates: [] };
      }
      const catalog = await loadGearSpellCatalog();
      const key = `${normalizeGearSpellItemName(item.name)}|${slot}`;
      const candidates = catalog.get(key) || [];
      if (!candidates.length) {
        return { spells: [], candidates: [] };
      }

      const school = normalizeGearSpellItemName(item.school);
      const level = Number(item.level);
      const matchingRecords = (records) => {
        const bySpellList = new Map();
        records.forEach((record) => {
          const spellKey = JSON.stringify([record.spells || [], record.spellCandidates || []]);
          if (!bySpellList.has(spellKey)) {
            bySpellList.set(spellKey, {
              spells: record.spells || [],
              candidates: record.spellCandidates || []
            });
          }
        });
        return bySpellList.size === 1 ? [...bySpellList.values()][0] : null;
      };
      const schoolMatches = school
        ? candidates.filter((record) => normalizeGearSpellItemName(record.school) === school)
        : candidates;
      const levelMatches = Number.isFinite(level) && level > 0
        ? candidates.filter((record) => Number(record.level) === level)
        : candidates;
      const exactMatches = school
        ? levelMatches.filter((record) => normalizeGearSpellItemName(record.school) === school)
        : levelMatches;
      return matchingRecords(exactMatches)
        || matchingRecords(schoolMatches)
        || matchingRecords(levelMatches)
        || matchingRecords(candidates)
        || { spells: [], candidates: [] };
    };

    const WIZSPELLS_PROXY_URL = "https://wizard101-data-proxy.zytuber2273.workers.dev";

    const fetchSiteData = (input, options = {}) => {
      const sourceUrl = input instanceof URL ? new URL(input.href) : new URL(input, window.location.href);
      if (sourceUrl.origin !== "https://www.wizspells.com") {
        return fetch(input, options);
      }
      const proxyUrl = new URL(WIZSPELLS_PROXY_URL);
      proxyUrl.searchParams.set("url", sourceUrl.href);
      return fetch(proxyUrl, options);
    };

    const fetchWithTimeout = async (input, options = {}) => {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 20000);
      try {
        return await fetchSiteData(input, { ...options, signal: controller.signal });
      } finally {
        window.clearTimeout(timeoutId);
      }
    };

    const getWizSpellImageIndex = () => {
      if (wizSpellSitemapPromise) {
        return wizSpellSitemapPromise;
      }
      wizSpellSitemapPromise = (async () => {
        const indexUrl = "https://www.wizspells.com/image-sitemap-v2-index.xml";
        const indexResponse = await fetchWithTimeout(indexUrl, { credentials: "omit" });
        if (!indexResponse.ok) {
          throw new Error(`WizSpells sitemap index returned HTTP ${indexResponse.status}`);
        }
        const parser = new DOMParser();
        const indexDocument = parser.parseFromString(await indexResponse.text(), "application/xml");
        if (indexDocument.querySelector("parsererror")) {
          throw new Error("WizSpells returned an invalid sitemap index");
        }
        const shardUrls = [...indexDocument.getElementsByTagNameNS("*", "sitemap")]
          .map((sitemap) => [...sitemap.children].find((child) => child.localName === "loc")?.textContent.trim())
          .filter(Boolean)
          .map((url) => new URL(url, indexUrl))
          .filter((url) => url.hostname === "www.wizspells.com");
        if (!shardUrls.length) {
          throw new Error("WizSpells sitemap index did not contain any image shards");
        }

        const shardResults = await Promise.allSettled(shardUrls.map(async (url) => {
          const response = await fetchWithTimeout(url, { credentials: "omit" });
          if (!response.ok) {
            throw new Error(`WizSpells image sitemap returned HTTP ${response.status}`);
          }
          const document = parser.parseFromString(await response.text(), "application/xml");
          if (document.querySelector("parsererror")) {
            throw new Error(`WizSpells returned an invalid image sitemap at ${url.href}`);
          }
          return [...document.getElementsByTagNameNS("*", "url")].flatMap((entry) => {
            const pageUrl = [...entry.children].find((child) => child.localName === "loc")?.textContent.trim();
            return [...entry.getElementsByTagNameNS("*", "image")].flatMap((image) => {
              const imageUrl = [...image.children].find((child) => child.localName === "loc")?.textContent.trim();
              if (!imageUrl || !/-item-card-background\.(?:png|webp)$/i.test(imageUrl)) {
                return [];
              }
              const safeImageUrl = new URL(imageUrl, url.href);
              const safePageUrl = pageUrl ? new URL(pageUrl, url.href) : null;
              if (safeImageUrl.hostname !== "www.wizspells.com"
                || (safePageUrl && safePageUrl.hostname !== "www.wizspells.com")) {
                return [];
              }
              const imageTitle = [...image.children].find((child) => child.localName === "title")?.textContent.trim();
              const imageCaption = [...image.children].find((child) => child.localName === "caption")?.textContent.trim();
              const name = normalizeSpellName(imageTitle || imageCaption || imageUrl.split("/").pop());
              if (!name) {
                return [];
              }
              return [{ name, imageUrl: safeImageUrl.href, pageUrl: safePageUrl?.href || "" }];
            });
          });
        }));
        const entries = [];
        const failures = shardResults.filter((result) => result.status === "rejected");
        shardResults.forEach((result) => {
          if (result.status === "fulfilled") {
            entries.push(...result.value);
          }
        });
        if (failures.length) {
          console.error(`${failures.length} WizSpells image sitemap shard(s) could not be loaded`);
        }
        if (!entries.length) {
          throw new Error("No WizSpells item-card images could be loaded");
        }
        return new Map(entries.map((entry) => [entry.name, entry]));
      })();
      wizSpellSitemapPromise.catch(() => {
        wizSpellSitemapPromise = null;
      });
      return wizSpellSitemapPromise;
    };

    const resolveSpellCards = async (spellNames, references, itemName, candidateNames = []) => {
      const requestedSpellNames = [...new Set(spellNames.filter(Boolean))];
      const uniqueCandidates = [...new Set(candidateNames.filter(Boolean))];
      if (!requestedSpellNames.length && !uniqueCandidates.length) {
        return { spellError: "", spellCards: [] };
      }
      let imageIndex = new Map();
      let spellError = "";
      if (uniqueCandidates.length
        || requestedSpellNames.some((name) => !spellImages[name])) {
        try {
          imageIndex = await getWizSpellImageIndex();
        } catch (error) {
          spellError = error.message;
          console.error(`Unable to resolve WizSpells artwork for ${itemName}`, error);
        }
      }
      const uniqueSpellNames = [...new Set([
        ...requestedSpellNames,
        ...uniqueCandidates.filter((name) => (
          spellImages[name] || imageIndex.has(normalizeSpellName(name))
        ))
      ])];
      const referenceByName = new Map(
        references.map((spell) => [normalizeSpellName(spell.name), spell])
      );
      return {
        spellError,
        spellCards: uniqueSpellNames.map((name) => {
          const reference = referenceByName.get(normalizeSpellName(name));
          const wizSpellImage = spellImages[name] || imageIndex.get(normalizeSpellName(name));
          return {
            name,
            imageUrl: wizSpellImage?.imageUrl || reference?.fallbackImageUrl || "",
            pageUrl: wizSpellImage?.pageUrl || reference?.pageUrl || "",
            fallbackImageUrl: reference?.fallbackImageUrl || ""
          };
        })
      };
    };

    const loadGearMetadata = async (item, slot) => {
      let localSpellMetadata = { spells: [], candidates: [] };
      if (!(Array.isArray(item.spells) && item.spells.length)) {
        try {
          localSpellMetadata = await getLocalGearSpellMetadata(item, slot);
        } catch (error) {
          console.error(`Unable to load local spell data for ${item.name}`, error);
        }
      }
      let wikiUrl = "";
      try {
        wikiUrl = await findGearWikiUrl(item, slot);
      } catch (error) {
        console.error(`Unable to find Wizard404 gear data for ${item.name}`, error);
        wikiUrl = item.wikiUrl || getGearSearchUrl(item);
      }
      item.wikiUrl = wikiUrl;
      if (!/^https:\/\/wizard404\.com\/gear\/\d+\/?$/i.test(wikiUrl)) {
        const spellMetadata = await resolveSpellCards([
          ...(Array.isArray(item.spells) ? item.spells : []),
          ...localSpellMetadata.spells
        ], [], item.name, localSpellMetadata.candidates);
        return { wikiUrl, sources: [], ...spellMetadata };
      }
      if (gearMetadataCache.has(wikiUrl)) {
        return gearMetadataCache.get(wikiUrl);
      }

      const request = (async () => {
        const response = await fetchWithTimeout(wikiUrl, { credentials: "omit" });
        if (!response.ok) {
          throw new Error(`Wizard404 gear page returned HTTP ${response.status}`);
        }
        const document = new DOMParser().parseFromString(await response.text(), "text/html");
        const sources = [...document.querySelectorAll(".drop-category-section")].flatMap((section) => {
          const categoryLabel = section.dataset.category || section.querySelector(".category-title")?.textContent.trim() || "Drop sources";
          const category = String(categoryLabel).toLocaleLowerCase().includes("craft")
            ? "crafted-by"
            : String(categoryLabel).toLocaleLowerCase().includes("scene")
              ? "scene-objects"
              : String(categoryLabel).toLocaleLowerCase().includes("drop")
                ? "dropped-by"
                : String(categoryLabel).toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          return [...section.querySelectorAll(".drop-item-link")].flatMap((link) => {
            const sourceName = link.dataset.itemName || link.textContent.trim();
            const href = link.getAttribute("href");
            if (!sourceName || !href) {
              return [];
            }
            const sourceUrl = new URL(href, wikiUrl);
            return sourceUrl.hostname === "wizard404.com"
              ? [{ category, name: sourceName, url: sourceUrl.href }]
              : [];
          });
        });
        const expandedSources = [];
        const sourcesWithChestBoss = sources.flatMap((source) => {
          if (item.name === "Aphrodite's Storm of Thorns"
            && source.category === "scene-objects"
            && source.name === "Chest"
            && source.url === "https://wizard404.com/scene-object/1233894") {
            return [{
              category: "dropped-by",
              name: "Death Tendril",
              url: "https://wizard404.com/mob/1233737"
            }];
          }
          return [source];
        });
        for (const source of sourcesWithChestBoss) {
          if (source.category !== "crafted-by") {
            expandedSources.push(source);
            continue;
          }
          let recipeData = recipeMetadataCache.get(source.url);
          if (!recipeData) {
            const recipeRequest = (async () => {
              const recipeResponse = await fetchWithTimeout(source.url, { credentials: "omit" });
              if (!recipeResponse.ok) {
                throw new Error(`Wizard404 recipe page returned HTTP ${recipeResponse.status}`);
              }
              const recipeDocument = new DOMParser().parseFromString(await recipeResponse.text(), "text/html");
              const crafters = [...recipeDocument.querySelectorAll(".recipe-block-npcs .recipe-chip-title")].flatMap((link) => {
                const name = link.textContent.trim();
                const href = link.getAttribute("href");
                if (!name || !href) {
                  return [];
                }
                const npcUrl = new URL(href, source.url);
                return npcUrl.hostname === "wizard404.com"
                  ? [{ name, url: npcUrl.href }]
                  : [];
              });
              return crafters;
            })();
            recipeMetadataCache.set(source.url, recipeRequest);
            recipeRequest.catch(() => recipeMetadataCache.delete(source.url));
            recipeData = recipeRequest;
          }
          try {
            const crafters = await recipeData;
            const recipeId = new URL(source.url).pathname.match(/\/recipe\/(\d+)/)?.[1];
            const recipeVendors = recipeId && verifiedRecipeVendors.has(recipeId)
              ? [verifiedRecipeVendors.get(recipeId)]
              : crafters;
            if (recipeVendors.length) {
              recipeVendors.forEach((crafter) => expandedSources.push({
                ...source,
                category: "crafted",
                recipeName: source.name,
                crafterName: crafter.name,
                crafterUrl: crafter.url
              }));
            } else {
              expandedSources.push({
                ...source,
                category: "crafted",
                recipeName: source.name,
                crafterName: "",
                crafterUrl: ""
              });
            }
          } catch (error) {
            console.error(`Unable to resolve recipe vendor for ${source.name}`, error);
            const recipeId = new URL(source.url).pathname.match(/\/recipe\/(\d+)/)?.[1];
            const verifiedVendor = recipeId ? verifiedRecipeVendors.get(recipeId) : null;
            expandedSources.push({
              ...source,
              category: "crafted",
              recipeName: source.name,
              crafterName: verifiedVendor?.name || "",
              crafterUrl: verifiedVendor?.url || ""
            });
          }
        }
        const spellLinks = [...document.querySelectorAll("#item-cards-dynamic-content a.spell-card-item-container")];
        const spellCards = [];
        for (const link of spellLinks) {
          const spellId = link.getAttribute("href")?.match(/\/spell\/(\d+)/)?.[1];
          if (!spellId) {
            continue;
          }
          const spellUrl = `https://wizard404.com/spell/${spellId}`;
          let spellName = link.textContent.trim();
          try {
            const spellResponse = await fetchWithTimeout(spellUrl, { credentials: "omit" });
            if (!spellResponse.ok) {
              throw new Error(`Wizard404 spell page returned HTTP ${spellResponse.status}`);
            }
            const spellDocument = new DOMParser().parseFromString(await spellResponse.text(), "text/html");
            spellName = spellDocument.querySelector("h1")?.textContent.trim() || spellName;
          } catch (error) {
            console.error(`Unable to resolve spell name from ${spellUrl}`, error);
          }
          if (!spellName) {
            continue;
          }
          spellCards.push({
            name: spellName,
            pageUrl: spellUrl,
            fallbackImageUrl: `https://wizard404.com/resolve-spell-card/${spellId}?is_item_card=true`
          });
        }

        const useLocalSpellMetadata = spellCards.length === 0;
        const spellNames = [...new Set([
          ...(Array.isArray(item.spells) ? item.spells : []),
          ...(useLocalSpellMetadata ? localSpellMetadata.spells : []),
          ...spellCards.map((spell) => spell.name)
        ])];
        const spellMetadata = await resolveSpellCards(
          spellNames,
          spellCards,
          item.name,
          useLocalSpellMetadata ? localSpellMetadata.candidates : []
        );
        return { wikiUrl, sources: expandedSources, ...spellMetadata };
      })();
      const resilientRequest = request.catch(async (error) => {
        gearMetadataCache.delete(wikiUrl);
        if (!localSpellMetadata.spells.length
          && !localSpellMetadata.candidates.length
          && !(Array.isArray(item.spells) && item.spells.length)) {
          throw error;
        }
        console.error(`Unable to load Wizard404 details for ${item.name}; using local spell data`, error);
        const spellMetadata = await resolveSpellCards([
          ...(Array.isArray(item.spells) ? item.spells : []),
          ...localSpellMetadata.spells
        ], [], item.name, localSpellMetadata.candidates);
        return { wikiUrl, sources: [], ...spellMetadata };
      });
      gearMetadataCache.set(wikiUrl, resilientRequest);
      resilientRequest.catch(() => gearMetadataCache.delete(wikiUrl));
      return resilientRequest;
    };

    const hydrateGearCard = (card, item, lookupExactSpells = false) => {
      if (lookupExactSpells) exactSpellItems.add(item);
      lookupExactSpells = exactSpellItems.has(item);
      const knownWikiUrl = /^https:\/\/wizard404\.com\/gear\/\d+\/?$/i.test(item.wikiUrl || "")
        ? item.wikiUrl : "";
      item.wikiUrl = knownWikiUrl || getGearSearchUrl(item);
      updateGearSlotSymbol(card);
      const wikiRequest = knownWikiUrl
        ? Promise.resolve(knownWikiUrl)
        : lookupExactSpells
          ? resolveCatalogItem(item, card.dataset.equipmentSlot).then((resolved) => {
            if (!resolved) throw new Error("No unique Wizard404 item was found");
            return `https://wizard404.com/gear/${resolved.id}`;
          })
          : findGearWikiUrl(item, card.dataset.equipmentSlot);
      wikiRequest.then((wikiUrl) => {
        if (getSelectedGear(card) !== item) {
          return;
        }
        item.wikiUrl = wikiUrl;
        renderGearCard(card, item);
        updateGearSlotSymbol(card);
        renderPinPanel(card.closest(".gear-checkpoint"));
        updatePetTotals();
      }).catch((error) => {
        console.error(`Unable to load Wizard404 item data for ${item.name}`, error);
      });
      if (lookupExactSpells) {
        item.spells = [];
        item.spellCards = [];
        item.spellLookupError = "";
        item.spellLookupPending = true;
        renderGearCard(card, item);
        wikiRequest.then(async (wikiUrl) => {
          const match = wikiUrl.match(/^https:\/\/wizard404\.com\/gear\/(\d+)\/?$/i);
          const id = match ? Number(match[1]) : 0;
          if (!Number.isSafeInteger(id) || id <= 0) {
            throw new Error("No unique Wizard404 item was found");
          }
          return getExactItemSpells(id);
        }).then((spells) => {
          if (getSelectedGear(card) !== item) return;
          item.spellCards = spells;
          item.spells = spells.map((spell) => spell.name);
          item.spellCount = 0;
          item.spellLookupPending = false;
          renderGearCard(card, item);
        }).catch((error) => {
          console.error(`Unable to load exact spell cards for ${item.name}`, error);
          if (getSelectedGear(card) !== item) return;
          item.spellLookupPending = false;
          item.spellLookupError = error.message;
          renderGearCard(card, item);
        });
        return;
      }
      loadGearMetadata(item, card.dataset.equipmentSlot).then((metadata) => {
        if (getSelectedGear(card) !== item || exactSpellItems.has(item)) {
          return;
        }
        item.wikiUrl = metadata.wikiUrl;
        if (metadata.spellCards.length) {
          item.spellCards = metadata.spellCards;
          item.spells = metadata.spellCards.map((spell) => spell.name);
        }
        item.spellLookupError = metadata.spellError || "";
        renderGearCard(card, item);
        updateGearSlotSymbol(card);
        renderPinPanel(card.closest(".gear-checkpoint"));
        updatePetTotals();
      }).catch((error) => {
        console.error(`Unable to load Wizard404 details for ${item.name}`, error);
      });
    };

    const hydrateActiveGearCards = (checkpoint) => {
      if (window.GearVotes.configured) {
        loadCheckpointVotes(checkpoint);
      }
      checkpoint.querySelectorAll(".gear-grid:not([hidden]) .gear-card[data-equipment-slot]").forEach((card) => {
        const item = getSelectedGear(card);
        if (item) {
          hydrateGearCard(card, item);
        }
      });
    };

    const reportRequestIds = new WeakMap();
    const refreshDropReport = async (checkpoint) => {
      const report = checkpoint.querySelector("[data-drop-report]");
      if (!report) {
        return;
      }
      const requestId = (reportRequestIds.get(report) || 0) + 1;
      reportRequestIds.set(report, requestId);
      const status = report.querySelector(".drop-report__status");
      const groupsContainer = report.querySelector(".drop-report__groups");
      groupsContainer.classList.remove("drop-report__groups--three-columns");
      const cards = [...checkpoint.querySelectorAll(".gear-grid:not([hidden]) .gear-card[data-equipment-slot]")];
      const equipped = cards.flatMap((card) => {
        const item = getSelectedGear(card);
        return item && item.name?.toLocaleLowerCase() !== "any deck with"
          ? [{ card, item, slot: card.dataset.equipmentSlot }]
          : [];
      });
      groupsContainer.replaceChildren();
      if (!equipped.length) {
        status.textContent = "Add gear to see where it drops.";
        return;
      }
      status.textContent = "Loading drop sources from Wizard404…";
      let progress = null;
      let results;
      try {
        const resolved = await Promise.all(equipped.map(async (entry) => {
          try {
            return { ...entry, catalogItem: await resolveCatalogItem(entry.item, entry.slot) };
          } catch (error) {
            console.error(`Unable to resolve catalog item ${entry.item.name}`, error);
            return { ...entry, catalogItem: null };
          }
        }));
        const ids = resolved.flatMap(({ catalogItem }) => catalogItem ? [catalogItem.id] : []);
        let sources = {};
        if (ids.length) {
          const catalog = await getCatalogSources(ids);
          progress = catalog.progress;
          sources = catalog.sources;
        }
        results = resolved.map(({ catalogItem, ...entry }) => ({
          ...entry,
          metadata: { sources: catalogItem ? (sources[catalogItem.id] || []) : [] }
        }));
      } catch (error) {
        console.error("Unable to load shared drop catalog; checking existing sources", error);
        results = await Promise.all(equipped.map(async ({ card, item, slot }) => {
          try {
            return { card, item, slot, metadata: await loadGearMetadata(item, slot) };
          } catch (metadataError) {
            console.error(`Unable to load drop sources for ${item.name}`, metadataError);
            return { card, item, slot, error: metadataError };
          }
        }));
      }
      if (reportRequestIds.get(report) !== requestId) {
        return;
      }

      const sourceGroups = new Map();
      let unavailableCount = 0;
      results.forEach(({ card, item, slot, metadata }) => {
        const addSource = (category, name, url, recipeName = "", crafterName = "", crafterUrl = "") => {
          const key = `${category}|${name}|${recipeName}|${crafterName}`.toLocaleLowerCase();
          if (!sourceGroups.has(key)) {
            sourceGroups.set(key, { category, name, url, recipeName, crafterName, crafterUrl, slots: new Set() });
          }
          sourceGroups.get(key).slots.add(slot);
        };
        const mobSources = (metadata?.sources || []).filter((source) =>
          source.category === "dropped-by" || source.category === "associated-mob"
        );
        if (!mobSources.length) {
          unavailableCount += 1;
          addSource("unavailable", item.name, item.wikiUrl || getGearSearchUrl(item));
          return;
        }
        mobSources.forEach((source) => {
          addSource("dropped-by", source.name, source.url);
        });
      });

      const categoryTitles = {
        "dropped-by": "Dropped By",
        crafted: "Crafted",
        "scene-objects": "From Scene Objects",
        "crafted-by": "Crafted By",
        "sold-by": "Sold By",
        unavailable: "Source Unavailable"
      };
      const categoryPrefixes = {
        "dropped-by": "Dropped by ",
        "scene-objects": "From ",
        "crafted-by": "Crafted by ",
        crafted: "Crafted by ",
        "sold-by": "Sold by ",
        unavailable: "No drop data for "
      };
      const groupsByCategory = new Map();
      sourceGroups.forEach((source) => {
        const category = source.category;
        if (!groupsByCategory.has(category)) {
          groupsByCategory.set(category, []);
        }
        groupsByCategory.get(category).push(source);
      });
      groupsContainer.classList.toggle("drop-report__groups--three-columns", sourceGroups.size > 30);

      [...groupsByCategory.entries()].sort(([left], [right]) => {
        const priority = { "dropped-by": 0, crafted: 1 };
        return (priority[left] ?? 2) - (priority[right] ?? 2) || left.localeCompare(right);
      }).forEach(([category, sources]) => {
        const group = document.createElement("section");
        group.className = "drop-report__group";
        const heading = document.createElement("h4");
        heading.textContent = categoryTitles[category] || category.replace(/-/g, " ");
        const entries = document.createElement("div");
        entries.className = "drop-report__entries";
        sources.forEach((source) => {
          const entry = document.createElement("div");
          entry.className = "drop-report__entry";
          if (category === "crafted") {
            entry.append("Crafted by ");
            const recipeLink = document.createElement("a");
            recipeLink.href = source.url;
            recipeLink.target = "_blank";
            recipeLink.rel = "noopener noreferrer";
            recipeLink.textContent = source.recipeName || source.name;
            entry.append(recipeLink, " at ");
            if (source.crafterName && source.crafterUrl) {
              const crafterLink = document.createElement("a");
              crafterLink.href = source.crafterUrl;
              crafterLink.target = "_blank";
              crafterLink.rel = "noopener noreferrer";
              crafterLink.textContent = source.crafterName;
              entry.append(crafterLink);
            } else {
              entry.append("NPC unavailable");
            }
          } else {
            entry.append(categoryPrefixes[category] || `${categoryTitles[category] || category}: `);
            const link = document.createElement("a");
            link.href = source.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = source.name;
            entry.append(link);
          }
          const symbols = document.createElement("span");
          symbols.className = "drop-report__symbols";
          symbols.setAttribute("aria-label", [...source.slots].map((slot) => `${slot} equipment`).join(", "));
          source.slots.forEach((slot) => {
            const image = document.createElement("img");
            image.src = `assets/symbols/equipment_symbols/${slot}.png`;
            image.alt = slot[0].toUpperCase() + slot.slice(1);
            symbols.append(image);
          });
          entry.append(symbols);
          entries.append(entry);
        });
        group.append(heading, entries);
        groupsContainer.append(group);
      });
      status.textContent = unavailableCount
        ? `Drop information is unavailable for ${unavailableCount} of ${equipped.length} equipped item(s); search links are shown instead.`
        : `Drop sources loaded for ${equipped.length} equipped item(s).`;
      if (progress) {
        status.textContent += progress.complete
          ? " Catalog includes associated mob drops; shared loot and chests may affect the source. Crafting and other sources are not included."
          : ` Catalog is still building (${progress.indexed} of ${progress.total} mobs indexed); results are incomplete and may include shared loot or chests.`;
      }
    };

    const openGearSearch = async (card) => {
      searchPreviousGearByCard.set(card, getSelectedGear(card));
      selectedGearByCard.set(card, null);
      const input = renderGearSearch(card, "Loading the gear database…");
      updateGearSlotSymbol(card);
      renderGemPanel(card.closest(".gear-checkpoint"));
      renderPinPanel(card.closest(".gear-checkpoint"));
      updatePetTotals();
      refreshDropReport(card.closest(".gear-checkpoint"));
      try {
        await loadGearCatalog();
        if (card.contains(input)) {
          card.querySelector(".gear-item-search__status").textContent = "Type at least two characters to search.";
          input.focus();
        }
      } catch (error) {
        gearCatalogLoadPromise = null;
        if (card.contains(input)) {
          card.querySelector(".gear-item-search__status").textContent = "Could not load the gear database.";
        }
        console.error(error);
      }
    };

    const openAlternatives = async (card) => {
      searchPreviousGearByCard.set(card, getSelectedGear(card));
      selectedGearByCard.set(card, null);
      const input = renderAlternativesPanel(card);
      const checkpoint = card.closest(".gear-checkpoint");
      updateGearSlotSymbol(card);
      renderGemPanel(checkpoint);
      renderPinPanel(checkpoint);
      updatePetTotals();
      refreshDropReport(checkpoint);
      input.focus();
      const [catalogResult] = await Promise.allSettled([loadGearCatalog(), loadCheckpointVotes(checkpoint)]);
      if (catalogResult.status === "rejected") {
        const status = card.querySelector(".gear-alt .gear-item-search__status");
        if (status) {
          status.textContent = "Could not load the gear database.";
        }
        console.error(catalogResult.reason);
        return;
      }
      card.querySelector(".gear-alt")?._renderAlternatives();
    };

    const equipGearItem = (card, selectedItem) => {
      selectedGearByCard.set(card, selectedItem);
      searchPreviousGearByCard.delete(card);
      renderGearCard(card, selectedItem);
      updateGearSlotSymbol(card);
      const checkpoint = card.closest(".gear-checkpoint");
      hydrateGearCard(card, selectedItem, true);
      renderGemPanel(checkpoint);
      renderPinPanel(checkpoint);
      updatePetTotals();
      refreshDropReport(checkpoint);
      refreshVoteButtons();
    };

    const equipGearRecord = (card, record) => equipGearItem(card, createGearItemFromCatalogRecord(record));

    const removeGearItem = (card) => {
      selectedGearByCard.set(card, null);
      searchPreviousGearByCard.delete(card);
      renderGearCard(card, null, originalEmptyLabelByCard.get(card));
      updateGearSlotSymbol(card);
      const checkpoint = card.closest(".gear-checkpoint");
      renderGemPanel(checkpoint);
      renderPinPanel(checkpoint);
      updatePetTotals();
      refreshDropReport(checkpoint);
      refreshVoteButtons();
    };

    document.querySelectorAll(".gear-grid").forEach((grid) => {
      grid.addEventListener("input", (event) => {
        if (event.target.matches(".gear-alt__input")) {
          event.target.closest(".gear-alt")._renderAlternatives();
          return;
        }
        if (!event.target.matches(".gear-item-search__input")) {
          return;
        }
        updateGearSearchResults(event.target.closest(".gear-card"), event.target.value);
      });

      grid.addEventListener("click", async (event) => {
        const gearAction = event.target.closest("[data-gear-action]");
        const altAction = event.target.closest("[data-alt-action]");
        const robeAction = event.target.closest("[data-robe-swap]");
        const stackAction = gearAction || altAction || robeAction;
        const card = stackAction
          ? stackAction.closest(".gear-card-stack")?.querySelector(".gear-card[data-equipment-slot]")
          : event.target.closest(".gear-card[data-equipment-slot]");
        if (!card) {
          return;
        }
        if (robeAction) {
          const item = robeBaselineByCard.get(card) === hanamiRobe ? originalGearByCard.get(card) : hanamiRobe;
          if (!item) {
            throw new Error("Level 190 Sinek robe is unavailable");
          }
          robeBaselineByCard.set(card, item);
          equipGearItem(card, item);
          card.parentElement.querySelector("[data-robe-swap]").focus();
          return;
        }
        const voteButton = event.target.closest("[data-vote-toggle]");
        if (voteButton) {
          try {
            await window.GearVotes.toggle(
              activeSchool,
              card.closest(".gear-checkpoint").dataset.checkpoint,
              card.dataset.equipmentSlot,
              voteButton.dataset.voteName
            );
          } catch (error) {
            console.error(error);
            const status = card.querySelector(".gear-item-search__status");
            if (status) {
              status.textContent = "Could not save your suggestion. Try again.";
            }
          }
          refreshVoteButtons();
          return;
        }
        if (event.target.closest("[data-cancel-gear-search]")) {
          const previousItem = searchPreviousGearByCard.get(card) || null;
          selectedGearByCard.set(card, previousItem);
          renderGearCard(card, previousItem, originalEmptyLabelByCard.get(card));
          updateGearSlotSymbol(card);
          const checkpoint = card.closest(".gear-checkpoint");
          renderGemPanel(checkpoint);
          renderPinPanel(checkpoint);
          updatePetTotals();
          refreshDropReport(checkpoint);
          refreshVoteButtons();
          return;
        }
        if (gearAction) {
          if (getSelectedGear(card)) {
            removeGearItem(card);
            card.parentElement.querySelector("[data-gear-action]")?.focus();
            return;
          }
          await openGearSearch(card);
          return;
        }
        if (altAction) {
          await openAlternatives(card);
          return;
        }
        const altPick = event.target.closest("[data-alt-pick]");
        if (altPick) {
          await loadGearCatalog().catch(() => null);
          const slot = card.dataset.equipmentSlot;
          const record = (window.gearCatalogData || []).find((candidate) => candidate[1] === slot
            && catalogMatchesSchool(candidate)
            && candidate[0].toLowerCase() === altPick.dataset.altPick.toLowerCase());
          if (!record) {
            card.querySelector(".gear-item-search__status").textContent = "That piece isn't in the gear database.";
            return;
          }
          equipGearRecord(card, record);
          return;
        }
        const resultButton = event.target.closest("[data-gear-result]");
        if (!resultButton) {
          return;
        }
        const matches = card.querySelector(".gear-item-search")._gearMatches || [];
        const record = matches[Number(resultButton.dataset.gearResult)];
        if (!record) {
          throw new Error("Selected gear search result is no longer available");
        }
        equipGearRecord(card, record);
      });
    });

    window.GearVotes.onChange(refreshVoteButtons);
    window.GearVotes.restoreSession().catch((error) => console.error(error));

    renderEquipmentSymbols();
    renderGearCards();

    const artavus = Object.values(gearItems).find((item) => item.name === "Queen's Guard Artavus");
    if (!artavus) {
      throw new Error(`Level 40 Queen's Guard Artavus is unavailable for ${activeSchool}`);
    }
    const harmonyVial = Object.values(gearItems).find((item) => item.name === "Dalai Lamba's Harmony Vial");
    if (activeSchool === "balance" && !harmonyVial) {
      throw new Error("Dalai Lamba's Harmony Vial is unavailable for balance");
    }
    const felledTitan = {
      name: "Blade of the Felled Titan",
      school: "All",
      level: 90,
      stats: { MaxHealth: 320, MaxMana: 210, PowerPip: 17, AllBlock: 15, AllDamage: 15, LifeHealing: 17 },
      sockets: ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE", "SOCKETTYPE_TRIANGLE"],
      noAuction: true
    };
    const alphaOmega = {
      name: "Alpha and Omega Ring",
      school: "All",
      level: 90,
      stats: { MaxHealth: 370, MaxMana: 135, PowerPip: 14, AllBlock: 30, AllDamage: 10, IncHealing: 17 },
      sockets: ["SOCKETTYPE_TEAR", "SOCKETTYPE_CIRCLE"],
      noAuction: true
    };
    const extraGear = [
      ...(activeSchool === "balance" ? [{
        level: 25,
        label: "Gear between levels 0 and 30",
        items: [[{
          ...harmonyVial,
          level: 25,
          spells: ["Feint", "Balanceblade"],
          spellCards: [
            { name: "Feint", imageUrl: "https://wizard404.com/resolve-spell-card/842771753?is_item_card=true", pageUrl: "https://wizard404.com/spell/842771753" },
            { name: "Balanceblade", imageUrl: "https://wizard404.com/resolve-spell-card/1538644858?is_item_card=true", pageUrl: "https://wizard404.com/spell/1538644858" }
          ]
        }, "amulet"]],
        groups: [{
          title: "Dropped By",
          prefix: "Dropped by ",
          sources: [["Master Tonkatsu", "Creature:Master_Tonkatsu", "amulet"]]
        }]
      }] : []),
      {
        level: 40,
        label: "Gear between levels 30 and 60",
        items: [[artavus, "athame"]],
        groups: [
          {
            title: "Quest Reward",
            prefix: "Reward from ",
            sources: [["The Son of Katzenstein", "Quest:The_Son_of_Katzenstein", "athame"]]
          }
        ]
      },
      {
        level: 90,
        label: "Gear between levels 60 and 100",
        items: [[felledTitan, "athame"], [alphaOmega, "ring"]],
        groups: [{
          title: "Dropped By",
          prefix: "Dropped by ",
          sources: [
            ["Cronus (Tartarus)", "Creature:Cronus_(Tartarus)", "athame"],
            ["Gladiator Dimachaerus", "Creature:Gladiator_Dimachaerus", "ring"]
          ]
        }]
      }
    ];
    const checkpointPicker = checkpointTimeline.closest(".checkpoint-picker");
    let activeExtra = null;
    let extraPinned = false;
    let extraCloseTimer;
    const extraExitTimers = new WeakMap();
    const finishExtraExit = (popup) => {
      if (!popup.classList.contains("checkpoint-extra--closing")) return;
      clearTimeout(extraExitTimers.get(popup));
      extraExitTimers.delete(popup);
      popup.hidden = true;
      popup.classList.remove("checkpoint-extra--closing");
      if (!activeExtra && !checkpointPicker.querySelector(".checkpoint-extra--closing")) {
        checkpointPicker.classList.remove("checkpoint-picker--extra-open");
      }
    };
    const hideExtra = () => {
      clearTimeout(extraCloseTimer);
      extraPinned = false;
      if (!activeExtra) return;
      const popup = activeExtra.popup;
      popup.classList.add("checkpoint-extra--closing");
      popup.inert = true;
      activeExtra.marker.setAttribute("aria-expanded", "false");
      activeExtra = null;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishExtraExit(popup);
      } else {
        extraExitTimers.set(popup, setTimeout(() => finishExtraExit(popup), 240));
      }
    };
    const positionExtra = () => {
      if (!activeExtra) return;
      const { marker: markerElement, popup } = activeExtra;
      const marker = markerElement.getBoundingClientRect();
      const picker = checkpointPicker.getBoundingClientRect();
      const scroller = checkpointTimeline.parentElement.getBoundingClientRect();
      if (marker.right <= scroller.left || marker.left >= scroller.right) {
        hideExtra();
        return;
      }
      const width = popup.offsetWidth;
      popup.style.left = `${Math.max(8, Math.min(marker.left + marker.width / 2 - picker.left - width / 2, picker.width - width - 8))}px`;
      popup.style.top = `${marker.bottom - picker.top - 1}px`;
    };
    const showExtra = (extra) => {
      clearTimeout(extraCloseTimer);
      if (activeExtra && activeExtra !== extra) hideExtra();
      activeExtra = extra;
      clearTimeout(extraExitTimers.get(extra.popup));
      extraExitTimers.delete(extra.popup);
      extra.popup.classList.remove("checkpoint-extra--closing");
      extra.popup.inert = false;
      extra.popup.hidden = false;
      checkpointPicker.classList.add("checkpoint-picker--extra-open");
      extra.marker.setAttribute("aria-expanded", "true");
      positionExtra();
    };
    const scheduleExtraClose = () => {
      clearTimeout(extraCloseTimer);
      extraCloseTimer = setTimeout(() => {
        if (activeExtra && !extraPinned && !activeExtra.popup.contains(document.activeElement)) {
          hideExtra();
        }
      }, 200);
    };
    extraGear.forEach(({ level, label, items, groups }) => {
      const marker = document.createElement("button");
      marker.type = "button";
      marker.className = `checkpoint-extra-marker checkpoint-extra-marker--${level}`;
      marker.setAttribute("aria-label", `${label}: ${items.map(([item]) => item.name).join(" and ")}`);
      marker.setAttribute("aria-expanded", "false");
      marker.setAttribute("aria-controls", `level-${level}-gear`);
      checkpointTimeline.append(marker);

      const popup = document.createElement("section");
      popup.id = `level-${level}-gear`;
      popup.className = `checkpoint-extra${items.length === 1 ? " checkpoint-extra--single" : ""}`;
      popup.setAttribute("aria-label", label);
      popup.hidden = true;
      popup.addEventListener("animationend", (event) => {
        if (event.target === popup && event.animationName === "checkpoint-extra-depart" && popup.classList.contains("checkpoint-extra--closing")) {
          finishExtraExit(popup);
        }
      });
      const cards = document.createElement("div");
      cards.className = "checkpoint-extra__cards";
      items.forEach(([item, slot]) => {
        const card = document.createElement("article");
        card.className = "gear-card";
        card.dataset.equipmentSlot = slot;
        renderGearCard(card, item);
        delete card.dataset.equipmentSlot;
        card.querySelector(".gear-vote")?.remove();
        cards.append(card);
      });
      const report = document.createElement("div");
      report.className = "drop-report";
      const reportHeading = document.createElement("h3");
      reportHeading.textContent = "Drop Report";
      const reportGroups = document.createElement("div");
      reportGroups.className = "drop-report__groups";
      groups.forEach(({ title, prefix, sources }) => {
        const group = document.createElement("section");
        group.className = "drop-report__group";
        const heading = document.createElement("h4");
        heading.textContent = title;
        const entries = document.createElement("div");
        entries.className = "drop-report__entries";
        sources.forEach(([name, path, slot]) => {
          const entry = document.createElement("div");
          entry.className = "drop-report__entry";
          const link = document.createElement("a");
          link.href = `https://wiki.wizard101central.com/wiki/${path}`;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = name;
          const symbols = document.createElement("span");
          symbols.className = "drop-report__symbols";
          symbols.setAttribute("aria-label", `${slot} equipment`);
          const image = document.createElement("img");
          image.src = `assets/symbols/equipment_symbols/${slot}.png`;
          image.alt = slot[0].toUpperCase() + slot.slice(1);
          symbols.append(image);
          entry.append(prefix, link, symbols);
          entries.append(entry);
        });
        group.append(heading, entries);
        reportGroups.append(group);
      });
      report.append(reportHeading, reportGroups);
      addDropReportInfo(report);
      popup.append(cards, report);
      checkpointPicker.append(popup);

      const extra = { marker, popup };
      marker.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "touch") showExtra(extra);
      });
      marker.addEventListener("pointerleave", scheduleExtraClose);
      popup.addEventListener("pointerenter", () => clearTimeout(extraCloseTimer));
      popup.addEventListener("pointerleave", scheduleExtraClose);
      popup.addEventListener("focusout", () => setTimeout(() => {
        if (activeExtra === extra && !extraPinned && !popup.contains(document.activeElement) && !marker.matches(":hover") && !popup.matches(":hover")) hideExtra();
      }, 0));
      marker.addEventListener("click", () => {
        if (activeExtra === extra && extraPinned) {
          hideExtra();
        } else {
          showExtra(extra);
          extraPinned = true;
        }
      });
    });
    document.addEventListener("pointerdown", (event) => {
      if (activeExtra && !activeExtra.marker.contains(event.target) && !activeExtra.popup.contains(event.target)) hideExtra();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && activeExtra) {
        const marker = activeExtra.marker;
        hideExtra();
        marker.focus();
      }
    });
    checkpointTimeline.parentElement.addEventListener("scroll", positionExtra);
    window.addEventListener("resize", positionExtra);

    checkpoints.forEach((checkpoint) => {
      if (checkpoint.querySelector(".gem-socket-groups")) {
        configureSocketTabs(checkpoint);
        renderGemPanel(checkpoint);
        renderPinPanel(checkpoint);
      }
    });
    const initialCheckpoint = [...checkpoints].find((checkpoint) => !checkpoint.hidden);
    if (initialCheckpoint) {
      hydrateActiveGearCards(initialCheckpoint);
      refreshDropReport(initialCheckpoint);
      refreshVoteButtons();
    }
    renderStatPanelSymbols();

    const updateCheckpointProgress = (selectedButton) => {
      const selectedIndex = [...levelButtons].indexOf(selectedButton);
      const progress = selectedIndex / Math.max(levelButtons.length - 1, 1);
      checkpointClipRect.style.transform = `scaleX(${(50 + 900 * progress) / 1000})`;
    };

    const getRowsTotal = (rows, statName) => rows.reduce((total, row) => {
      const amount = Number(row.amount);
      return row.stat === statName && Number.isFinite(amount) ? total + amount : total;
    }, 0);

    const createStatSelect = (selectedValue, label) => {
      const select = document.createElement("select");
      select.setAttribute("aria-label", label);
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.disabled = true;
      placeholder.selected = !selectedValue;
      placeholder.textContent = "Choose stat";
      select.append(placeholder);

      statLabels.forEach(([value, name]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = name;
        option.selected = value === selectedValue;
        select.append(option);
      });

      return select;
    };

    const renderRows = (container, rows, type) => {
      container.replaceChildren();

      rows.forEach((rowData, index) => {
        const row = document.createElement("div");
        row.className = `${type}__row`;

        const amount = document.createElement("input");
        amount.type = "number";
        amount.min = "0";
        amount.step = "any";
        amount.inputMode = "decimal";
        amount.placeholder = "Amount";
        amount.value = rowData.amount;
        amount.setAttribute("aria-label", `${type === "set-bonus" ? "Set bonus" : "Pet"} amount ${index + 1}`);

        const select = createStatSelect(rowData.stat, `${type === "set-bonus" ? "Set bonus" : "Pet"} stat ${index + 1}`);
        row.append(amount, select);

        if (index > 0) {
          const remove = document.createElement("button");
          remove.className = `${type}__remove`;
          remove.type = "button";
          remove.dataset.removeIndex = String(index);
          remove.setAttribute("aria-label", `Remove ${type === "set-bonus" ? "set bonus" : "pet stat"} ${index + 1}`);
          remove.textContent = "−";
          row.append(remove);
        }

        container.append(row);
      });
    };

    const renderAllRows = () => {
      petPickers.forEach((picker) => {
        renderRows(picker.querySelector(".set-bonus__rows"), setBonusStats, "set-bonus");
        picker.querySelector(".set-bonus__add").hidden = setBonusStats.length >= 6;
      });
      renderPetSelection();
    };

    const syncRows = () => {
      petPickers.forEach((picker) => {
        const container = picker.querySelector(".set-bonus__rows");
        [...container.children].forEach((row, index) => {
          if (!setBonusStats[index]) {
            return;
          }
          row.querySelector("input").value = setBonusStats[index].amount;
          row.querySelector("select").value = setBonusStats[index].stat;
        });
      });
    };

    const petStatProfiles = {
      quint: [
        { amount: 11, stat: activeSchoolDamageStat },
        { amount: 7, stat: activeSchoolDamageStat },
        { amount: 7, stat: "AllDamage" },
        { amount: 4, stat: activeSchoolDamageStat },
        { amount: 4, stat: "AllDamage" }
      ],
      "triple-double": [
        { amount: 7, stat: "AllDamage" },
        { amount: 11, stat: activeSchoolDamageStat },
        { amount: 7, stat: activeSchoolDamageStat },
        { amount: 11, stat: "AllReduceDamage" },
        { amount: 6, stat: "AllReduceDamage" }
      ],
      "triple-double-pierce": [
        { amount: 2, stat: "AllArmorPiercing" },
        { amount: 4, stat: "AllArmorPiercing" },
        { amount: 7, stat: "AllDamage" },
        { amount: 7, stat: activeSchoolDamageStat },
        { amount: 11, stat: activeSchoolDamageStat }
      ]
    };

    const talentStatRules = {
      Damage01: ["Strength", "Will", 0.0025],
      Damage02: ["Strength", "Will", 0.005],
      Damage03: ["Strength", "Will", 0.0075],
      ReduceDamage01: ["Strength", "Agility", 0.004],
      ReduceDamage02: ["Strength", "Agility", 0.008],
      ReduceDamage03: ["Strength", "Agility", 0.012],
      Accuracy01: ["Intellect", "Agility", 0.0025],
      Accuracy02: ["Intellect", "Agility", 0.005],
      Accuracy03: ["Intellect", "Agility", 0.0075],
      ArmorPiercing01: ["Strength", "Agility", 0.0015],
      ArmorPiercing02: ["Strength", "Agility", 0.0025],
      CriticalHit01: ["Agility", "Will", 0.02],
      CriticalHit02: ["Agility", "Will", 0.024],
      Block01: ["Intellect", "Will", 0.02],
      Block02: ["Intellect", "Will", 0.024]
    };
    const talentSearchCache = new Map();
    const fetchTalents = (query) => {
      const key = query.toLowerCase();
      if (!talentSearchCache.has(key)) {
        const url = new URL("/talents", DROP_CATALOG_URL);
        url.searchParams.set("q", query);
        const request = fetchWithTimeout(url, { credentials: "omit" }).then(async (response) => {
          if (response.status === 404) throw new Error("Talent search requires the updated dropdata Worker");
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const data = await response.json();
          if (!Array.isArray(data.talents)) throw new Error("Invalid talent data");
          return data.talents;
        });
        talentSearchCache.set(key, request);
        request.catch(() => talentSearchCache.delete(key));
      }
      return talentSearchCache.get(key);
    };
    const resolveCustomPetGemTalent = async (item) => {
      const lookup = ++customPetGemLookup;
      customPetGemTalent = null;
      try {
        const objectName = item.objectName || item.object_name || "";
        const talentObjectName = objectName.replace(/^Jewel-ST-/, "");
        const query = getGemBaseName(item).replace(/\s+\S+$/, "");
        if (!talentObjectName.startsWith("Talent-") || query.length < 2) throw new Error("Gem talent identity unavailable");
        const matches = (await fetchTalents(query)).filter((talent) => talent.objectName === talentObjectName);
        if (matches.length !== 1) throw new Error("Gem talent could not be matched");
        if (lookup !== customPetGemLookup) return;
        customPetGemTalent = matches[0];
        maximizeBoostedPetAttributes(matches[0]);
      } catch (error) {
        if (lookup !== customPetGemLookup) return;
        console.error("Unable to resolve custom pet jewel talent", error);
      }
      renderPetSelection();
      updatePetTotals();
    };
    const selectedPetTalents = () => [
      ...customPetStats.filter(Boolean),
      ...(customPetGemTalent ? [customPetGemTalent] : [])
    ];
    const maximizeBoostedPetAttributes = (talent) => {
      talent.attributes.forEach(({ stat_name, value }) => {
        if (Object.prototype.hasOwnProperty.call(maxPetAttributes, stat_name) && Number(value) > 0) {
          customPetAttributes[stat_name] = String(maxPetAttributes[stat_name]);
        }
      });
    };
    const getPetAttributeBoosts = () => {
      const boosts = Object.fromEntries(Object.keys(maxPetAttributes).map((name) => [name, 0]));
      selectedPetTalents().flatMap((talent) => talent.attributes).forEach(({ stat_name, value }) => {
        if (Object.prototype.hasOwnProperty.call(boosts, stat_name) && Number.isFinite(Number(value))) {
          boosts[stat_name] += Number(value);
        }
      });
      return boosts;
    };
    const hasInvalidPetAttributes = () => Object.entries(customPetAttributes).some(([name, value]) =>
      value === "" || !Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > maxPetAttributes[name]);
    const getPetAttributeHint = () => {
      if (customPetGemSlot.selectedGem && !customPetGemTalent
        && (/^Jewel-ST-Talent-/.test(customPetGemSlot.selectedGem.objectName || customPetGemSlot.selectedGem.object_name || "")
          || !customPetGemSlot.effects.length)) {
        return "Pet jewel talent is not resolved; calculated bonuses are unavailable.";
      }
      return hasInvalidPetAttributes()
        ? "Enter a whole number within each attribute's allowed range."
        : "";
    };
    const getPetAttributes = () => {
      if (customPetGemSlot.selectedGem && !customPetGemTalent
        && (/^Jewel-ST-Talent-/.test(customPetGemSlot.selectedGem.objectName || customPetGemSlot.selectedGem.object_name || "")
          || !customPetGemSlot.effects.length)) return null;
      const values = {};
      const boosts = getPetAttributeBoosts();
      for (const [name, value] of Object.entries(customPetAttributes)) {
        if (value === "" || !Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > maxPetAttributes[name]) return null;
        values[name] = Number(value) + boosts[name];
      }
      return values;
    };
    const getTalentStatEffects = (talent) => {
      const attributes = getPetAttributes();
      if (!talent || !attributes) return [];
      return talent.effects.flatMap((effect) => {
        if (effect.kind !== "StatisticEffectInfo") return [];
        const special = {
          PetTalentLifeHealing01: ["OutgoingHealing", "Strength", "Will", 0.003],
          PetTalentLifeHealing02: ["OutgoingHealing", "Strength", "Will", 0.0065],
          PetTalentIncHealing01: ["IncomingHealing", "Intellect", "Agility", 0.003],
          PetTalentIncHealing02: ["IncomingHealing", "Intellect", "Agility", 0.0065],
          PetTalentStunResistance01: ["StunResistance", "Strength", "Intellect", 0.004],
          PetTalentStunResistance02: ["StunResistance", "Strength", "Intellect", 0.008],
          PetTalentMaxHealth01: ["MaxHealth", "Agility", "Will", 0.06],
          PetTalentMaxHealth02: ["MaxHealth", "Agility", "Will", 0.08],
          PetTalentMaxHealth03: ["MaxHealth", "Agility", "Will", 0.1],
          PetTalentMaxHealth04: ["MaxHealth", "Agility", "Will", 0.12]
        }[effect.name];
        if (special) {
          const [stat, first, second, factor] = special;
          return [{ stat, amount: Math.max(1, Math.round((2 * attributes[first] + 2 * attributes[second] + attributes.Power) * factor)) }];
        }
        const match = /^PetTalent(All|Balance|Death|Fire|Ice|Life|Myth|Storm)(Damage|ReduceDamage|Accuracy|ArmorPiercing|CriticalHit|Block)(0[1-3])$/.exec(effect.name || "");
        if (!match) return [];
        const rule = talentStatRules[match[2] + match[3]];
        if (!rule) return [];
        const [first, second, baseFactor] = rule;
        const factor = match[2] === "CriticalHit" && match[1] !== "All" && match[3] === "02" ? 0.025 : baseFactor;
        return [{ stat: `${match[1]}${match[2]}`, amount: Math.max(1, Math.round((2 * attributes[first] + 2 * attributes[second] + attributes.Power) * factor)) }];
      });
    };
    const hasIncompleteCustomPet = () => {
      const unresolvedJewel = customPetGemSlot.selectedGem && !customPetGemTalent
        && (/^Jewel-ST-Talent-/.test(customPetGemSlot.selectedGem.objectName || customPetGemSlot.selectedGem.object_name || "")
          || !customPetGemSlot.effects.length);
      const statTalents = selectedPetTalents().filter((talent) => talent.effects.some((effect) => effect.kind === "StatisticEffectInfo"));
      return Boolean(unresolvedJewel || (statTalents.length && (!getPetAttributes() || statTalents.some((talent) =>
        getTalentStatEffects(talent).length !== talent.effects.filter((effect) => effect.kind === "StatisticEffectInfo").length))));
    };
    const petTotalLabels = {
      health: "Health",
      damage: "Damage",
      resist: "Resist",
      "power-pip": "Power Pip",
      accuracy: "Accuracy",
      critical: "Critical",
      "critical-block": "Critical Block",
      pierce: "Pierce"
    };

    const getCustomPetTotal = (statName) => selectedPetTalents().flatMap(getTalentStatEffects)
      .reduce((total, effect) => total + (gearStatTotals[effect.stat] === statName ? effect.amount : 0), 0);

    const renderPinStatRows = (checkpoint) => {
      const list = checkpoint.querySelector(".stat-list");
      list.querySelectorAll("[data-pin-stat-row]").forEach((row) => row.remove());
      const totals = new Map();
      (pinSlotsByCheckpoint[getGemSlotsKey(checkpoint)] || []).forEach((slot) => {
        slot.effects.forEach((effect) => {
          totals.set(effect.statKey, (totals.get(effect.statKey) || 0) + effect.amount);
        });
      });
      if (selectedPet === "custom" && !hasIncompleteCustomPet()) {
        selectedPetTalents().flatMap(getTalentStatEffects).forEach(({ stat, amount }) => {
          if (["OutgoingHealing", "IncomingHealing", "StunResistance"].includes(stat)) {
            totals.set(stat, (totals.get(stat) || 0) + amount);
          }
        });
      }

      totals.forEach((amount, statKey) => {
        const details = getGearStatDetails(statKey);
        const row = document.createElement("div");
        row.dataset.pinStatRow = "";
        const label = document.createElement("dt");
        label.title = details.label;
        const accessibleLabel = document.createElement("span");
        accessibleLabel.className = "visually-hidden";
        accessibleLabel.textContent = details.label;
        label.append(accessibleLabel, createStatSymbols(details.icons, "stat-symbol-group", details.label));
        const value = document.createElement("dd");
        value.textContent = `${formatGemAmount(amount)}${details.percent ? "%" : ""}`;
        value.setAttribute("aria-label", value.textContent + ` ${details.label}`);
        row.append(label, value);
        list.append(row);
      });
    };

    const createGearStatRow = ({ amount, stat: statKey }) => {
      const { label, icons, percent, suffix } = getGearStatDetails(statKey);
      const row = document.createElement("li");
      const formattedValue = `+${amount}${percent ? "%" : ""}`;
      row.setAttribute("aria-label", `${formattedValue} ${label}${suffix ? ` ${suffix}` : ""}`);
      const visibleValue = document.createElement("span");
      visibleValue.setAttribute("aria-hidden", "true");
      visibleValue.textContent = formattedValue;
      row.append(visibleValue, createStatSymbols(icons, "stat-symbol-group", label));
      if (suffix) {
        const visibleSuffix = document.createElement("span");
        visibleSuffix.setAttribute("aria-hidden", "true");
        visibleSuffix.textContent = suffix;
        row.append(visibleSuffix);
      }
      return row;
    };

    const formatCustomPetTalent = (rowData) => {
      const values = getTalentStatEffects(rowData).map((effect) => {
        const details = getGearStatDetails(effect.stat);
        return `+${effect.amount}${details.percent ? "%" : ""} ${details.label}`;
      });
      rowData.attributes.forEach(({ stat_name, value }) => values.push(`+${value} ${stat_name}`));
      const value = values.join(", ");
      const statEffectCount = rowData.effects.filter((effect) => effect.kind === "StatisticEffectInfo").length;
      const incomplete = statEffectCount > getTalentStatEffects(rowData).length;
      return `${rowData.name}${value ? `: ${value}` : ""}${incomplete ? (getPetAttributes() ? " (stat calculation unavailable)" : " (enter valid attributes and resolve jewel)") : ""}`;
    };

    const renderCustomPetRow = (container, rowData, index) => {
      if (rowData) {
        const row = document.createElement("li");
        row.classList.add("custom-pet__completed");
        row.dataset.statIndex = String(index);
        const text = document.createElement("span");
        text.textContent = formatCustomPetTalent(rowData);
        const remove = document.createElement("button");
        remove.className = "custom-pet__remove";
        remove.type = "button";
        remove.dataset.removeIndex = String(index);
        remove.setAttribute("aria-label", `Remove ${rowData.name}`);
        remove.textContent = "−";
        row.append(text, remove);
        container.append(row);
        return;
      }

      const row = document.createElement("li");
      row.className = "custom-pet__row";
      row.dataset.statIndex = String(index);
      const search = document.createElement("input");
      search.type = "search";
      search.className = "custom-pet__talent-search";
      search.placeholder = "Search pet talents...";
      search.autocomplete = "off";
      search.setAttribute("aria-label", `Search pet talent ${index + 1}`);
      search.setAttribute("aria-expanded", "false");
      const results = document.createElement("div");
      results.className = "gem-search-results";
      results.hidden = true;
      const status = document.createElement("span");
      status.className = "gem-search-status";
      status.setAttribute("role", "status");
      row.append(search, results, status);
      container.append(row);
    };

    const renderCustomPetGemRow = (container) => {
      const row = document.createElement("li");
      row.className = "gem-socket-row custom-pet__star-gem-row";
      row.dataset.gemSlotIndex = "0";
      row.dataset.customPetGem = "true";
      row.setAttribute("aria-label", "Custom pet star socket gem search");
      const symbol = document.createElement("span");
      symbol.className = "gem-socket-symbol";
      symbol.setAttribute("role", "img");
      const shape = document.createElement("img");
      shape.className = "gem-socket-symbol__shape";
      shape.src = `assets/symbols/gems/${gemSocketIcons[customPetGemSlot.socketType]}`;
      shape.alt = "";
      shape.setAttribute("aria-hidden", "true");
      symbol.append(shape);

      const controls = document.createElement("div");
      controls.className = "gem-socket-row__controls";
      const search = document.createElement("input");
      search.className = "gem-socket-row__search";
      search.type = "search";
      search.placeholder = "Search Star Gems...";
      search.autocomplete = "off";
      search.setAttribute("aria-label", "Custom pet star socket gem name");
      search.setAttribute("aria-expanded", "false");
      search.setAttribute("aria-autocomplete", "list");
      const results = document.createElement("div");
      results.className = "gem-search-results";
      results.setAttribute("role", "listbox");
      results.hidden = true;
      const status = document.createElement("span");
      status.className = "gem-search-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      const equipped = document.createElement("div");
      equipped.className = "gem-equipped-gem";
      const equippedName = document.createElement("span");
      equippedName.className = "gem-equipped-gem__name";
      const equippedEffects = document.createElement("span");
      equippedEffects.className = "gem-equipped-gem__effects";
      const remove = document.createElement("button");
      remove.className = "gem-equipped-gem__remove";
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Remove gem from custom pet star socket");
      equipped.append(equippedName, equippedEffects, remove);
      controls.append(search, results, status, equipped);
      row.append(symbol, controls);
      container.append(row);
      updateGemSlotVisual(container, customPetGemSlot, 0);
    };

    const renderPetSummary = (picker, input) => {
      const summary = input.closest(".pet-option-card")?.querySelector(".pet-option__stats");
      if (!summary) {
        return;
      }
      if (input.value === "custom" && hasIncompleteCustomPet()) {
        summary.textContent = "Pet totals unavailable";
        return;
      }
      const totals = new Map();
      if (input.value === "custom") {
        selectedPetTalents().flatMap(getTalentStatEffects).forEach(({ stat, amount }) => {
          const total = gearStatTotals[stat];
          if (total && Number.isFinite(amount) && amount > 0) {
            totals.set(total, (totals.get(total) || 0) + amount);
          }
        });
      } else {
        [["damage", activeSchoolDamageStat], ["resist", "resist"], ["pierce", "pierce"]]
          .forEach(([dataKey, statKey]) => {
          const amount = Number(input.dataset[dataKey] || 0);
          if (amount) {
            totals.set(statKey, amount);
          }
        });
      }
      if (!totals.size) {
        summary.textContent = input.value === "custom" ? "Enter your pet's stats" : "";
        return;
      }
      const existing = new Map([...summary.querySelectorAll("[data-pet-summary-key]")]
        .map((item) => [item.dataset.petSummaryKey, item]));
      if (!existing.size) summary.replaceChildren();
      totals.forEach((amount, key) => {
        const statKey = typeof key === "string" && gearStatTotals[key] ? key : "";
        const totalKey = gearStatTotals[key] || (petTotalLabels[key] ? key : key === "Damage" ? "damage"
          : key === "Resist" ? "resist"
            : key === "Pierce" ? "pierce" : "");
        const iconFiles = statKey
          ? getGearStatDetails(statKey).icons
          : statIcons[totalKey] || [];
        const label = statKey
          ? getGearStatDetails(statKey).label
          : petTotalLabels[totalKey] || String(key);
        let item = existing.get(key);
        if (!item) {
          item = document.createElement("span");
          item.dataset.petSummaryKey = key;
          item.setAttribute("role", "img");
          const value = document.createElement("span");
          item.append(value, createStatSymbols(iconFiles, "stat-symbol-group", label));
          summary.append(item);
        }
        item.setAttribute("aria-label", `+${amount}${percentStats.has(totalKey) ? "%" : ""} ${label}`);
        item.firstElementChild.textContent = `+${amount}${percentStats.has(totalKey) ? "%" : ""}`;
        existing.delete(key);
      });
      existing.forEach((item) => item.remove());
    };

    const updatePetAttributeSteps = (input) => {
      const value = input.value === "" ? NaN : Number(input.value);
      const validNumber = Number.isInteger(value);
      const controls = input.closest(".custom-pet__attribute-value");
      controls.querySelector(".custom-pet__attribute-measure").textContent = input.value || "0";
      controls.querySelector('[data-pet-attribute-step="-1"]').disabled = !validNumber || value <= Number(input.min);
      controls.querySelector('[data-pet-attribute-step="1"]').disabled = !validNumber || value >= Number(input.max);
    };

    const renderPetStatCard = (picker) => {
      const card = picker.querySelector("[data-pet-stat-card]");
      const heading = document.createElement("h3");
      heading.className = "item-stat-card__name";
      heading.textContent = "Pet Type";

      const wowFactor = document.createElement("p");
      wowFactor.className = "pet-stat-card__wow-factor";
      const genetics = document.createElement("img");
      genetics.src = "assets/symbols/pets/pet-genetics.png";
      genetics.alt = "";
      genetics.setAttribute("aria-hidden", "true");
      wowFactor.setAttribute("aria-label", "Wow Factor 1(1)");
      wowFactor.append(genetics, document.createTextNode("1(1)"));

      const stats = document.createElement("ul");
      stats.className = "item-stat-card__stats";
      if (selectedPet === "custom") {
        const attributeDetails = document.createElement("details");
        attributeDetails.className = "custom-pet__attribute-details";
        attributeDetails.open = card.querySelector(".custom-pet__attribute-details")?.open || false;
        const attributeSummary = document.createElement("summary");
        attributeSummary.textContent = "Pet attributes";
        const attributes = document.createElement("fieldset");
        attributes.className = "custom-pet__attributes";
        const legend = document.createElement("legend");
        legend.className = "visually-hidden";
        legend.textContent = "Pet attributes";
        attributes.append(legend);
        const boosts = getPetAttributeBoosts();
        Object.entries(customPetAttributes).forEach(([name, value]) => {
          const attribute = document.createElement("div");
          attribute.className = "custom-pet__attribute";
          const label = document.createElement("label");
          label.textContent = name;
          const input = document.createElement("input");
          input.id = `custom-pet-${picker.closest(".gear-checkpoint").dataset.checkpoint}-${name}`;
          label.htmlFor = input.id;
          input.type = "number";
          input.min = String(boosts[name]);
          input.max = String(maxPetAttributes[name] + boosts[name]);
          input.step = "1";
          input.dataset.petAttribute = name;
          input.value = value === "" ? "" : String(Number(value) + boosts[name]);
          const invalid = value === "" || !Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > maxPetAttributes[name];
          input.setAttribute("aria-invalid", String(invalid));
          const valueBox = document.createElement("span");
          valueBox.className = "custom-pet__attribute-value";
          const decrease = document.createElement("button");
          decrease.type = "button";
          decrease.className = "custom-pet__attribute-step";
          decrease.dataset.petAttributeStep = "-1";
          decrease.setAttribute("aria-label", `Decrease ${name}`);
          decrease.textContent = "−";
          const number = document.createElement("span");
          number.className = "custom-pet__attribute-number";
          const inputBox = document.createElement("span");
          inputBox.className = "custom-pet__attribute-input";
          const measure = document.createElement("span");
          measure.className = "custom-pet__attribute-measure";
          measure.setAttribute("aria-hidden", "true");
          const maximum = document.createElement("span");
          maximum.className = "custom-pet__attribute-maximum";
          maximum.classList.toggle("custom-pet__attribute-maximum--boosted", boosts[name] > 0);
          maximum.setAttribute("aria-hidden", "true");
          maximum.textContent = `/${input.max}`;
          const increase = document.createElement("button");
          increase.type = "button";
          increase.className = "custom-pet__attribute-step";
          increase.dataset.petAttributeStep = "1";
          increase.setAttribute("aria-label", `Increase ${name}`);
          increase.textContent = "+";
          inputBox.append(measure, input);
          number.append(inputBox, maximum);
          valueBox.append(decrease, number, increase);
          attribute.append(label, valueBox);
          attributes.append(attribute);
          updatePetAttributeSteps(input);
        });
        const hint = document.createElement("p");
        hint.className = "gem-search-status";
        hint.setAttribute("role", "status");
        hint.textContent = getPetAttributeHint();
        attributes.append(hint);
        attributeDetails.append(attributeSummary, attributes);
        const spellSection = document.createElement("div");
        spellSection.className = "custom-pet__spells";
        selectedPetTalents().forEach((talent) => {
          talent.effects.filter((effect) => effect.kind === "ProvideSpellEffectInfo" && effect.spellId).forEach((effect) => {
            const link = document.createElement("a");
            link.href = `https://wizard404.com/spell/${effect.spellId}`;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            const image = document.createElement("img");
            image.className = "item-stat-card__spell-image";
            image.src = `https://wizard404.com/resolve-spell-card/${effect.spellId}?is_item_card=true`;
            image.alt = `${talent.spellName || talent.name} item card`;
            image.addEventListener("load", () => image.classList.add("is-loaded"));
            image.addEventListener("error", () => { link.textContent = `${talent.spellName || talent.name} card unavailable`; });
            link.append(image);
            if (Number(effect.count) > 1) {
              const count = document.createElement("span");
              count.textContent = `×${effect.count}`;
              link.append(count);
            }
            spellSection.append(link);
          });
        });
        customPetStats.forEach((rowData, index) => renderCustomPetRow(stats, rowData, index));
        stats.classList.add("custom-pet__stat-rows");
        renderCustomPetGemRow(stats);

        const addStat = document.createElement("button");
        addStat.className = "custom-pet__add-stat";
        addStat.type = "button";
        addStat.textContent = "+ Add another talent";
        addStat.setAttribute("aria-label", "Add another custom pet stat");
        addStat.hidden = customPetStats.length >= 5;
        card.replaceChildren(heading, spellSection, wowFactor, attributeDetails, stats, addStat);
      } else {
        (petStatProfiles[selectedPet] || []).forEach((rowData) => stats.append(createGearStatRow(rowData)));
        const sockets = document.createElement("section");
        sockets.className = "item-stat-card__sockets";
        const socketHeading = document.createElement("h4");
        socketHeading.textContent = "Sockets";
        const socketList = document.createElement("ul");
        const socket = document.createElement("li");
        socket.setAttribute("aria-label", "+65 Max Strength");
        const socketIcon = document.createElement("img");
        socketIcon.className = "pet-stat-card__socket-icon";
        socketIcon.src = "assets/symbols/pets/pet-filled-star.png";
        socketIcon.alt = "";
        socketIcon.setAttribute("aria-hidden", "true");
        const socketValue = document.createElement("span");
        socketValue.textContent = "+65";
        const strength = document.createElement("img");
        strength.className = "pet-stat-card__strength-icon";
        strength.src = "assets/symbols/pets/pet-strength.png";
        strength.alt = "";
        strength.setAttribute("aria-hidden", "true");
        const socketMaximum = document.createElement("span");
        socketMaximum.textContent = "MAX";
        socket.append(socketIcon, socketValue, strength, socketMaximum);
        socketList.append(socket);
        sockets.append(socketHeading, socketList);
        card.replaceChildren(heading, wowFactor, stats, sockets);
      }
    };

    const renderPetSelection = (preservePicker = null) => {
      petPickers.forEach((picker) => {
        picker.querySelectorAll('input[type="radio"]').forEach((choice) => {
          choice.checked = choice.value === selectedPet;
          choice.closest(".pet-option-card").classList.toggle("is-selected", choice.checked);
          if (picker !== preservePicker || choice.value === "custom") renderPetSummary(picker, choice);
        });
        if (picker === preservePicker && selectedPet === "custom") {
          picker.querySelectorAll(".custom-pet__completed").forEach((row) => {
            const talent = customPetStats[Number(row.dataset.statIndex)];
            if (talent) row.querySelector("span").textContent = formatCustomPetTalent(talent);
          });
        } else {
          renderPetStatCard(picker);
        }
      });
    };

    const updatePetTotals = () => {
      document.querySelectorAll(".gear-checkpoint [data-stat]").forEach((stat) => {
        const statName = stat.dataset.stat;
        const checkpoint = stat.closest(".gear-checkpoint");
        const dataBaseValue = stat.dataset.baseValue.trim() === "" ? 0 : Number(stat.dataset.baseValue);
        const baseline = getStatBaseline(checkpoint, statName, dataBaseValue);
        const hasBaseValue = baseline.hasValue;
        const baseValue = baseline.value;
        const petValue = selectedPet === "custom"
          ? getCustomPetTotal(statName)
          : Number(document.querySelector(`.pet-option-card input[value="${selectedPet}"]`)?.dataset[statName] || 0);
        const setBonusValue = getRowsTotal(setBonusStats, statName);
        const gemValue = getGemTotal(checkpoint, statName);
        const pinValue = getPinStatTotal(checkpoint, statName);
        const gearSetBaseAdjustment = getGearSetBaseAdjustment(checkpoint, statName);
        const gearDifferential = getGearStatAdjustment(checkpoint, statName);
        const adjustedValue = (hasBaseValue ? baseValue : 0)
          - (assumedPetStats[statName] || 0)
          + petValue
          + setBonusValue
          + gemValue
          + pinValue
          + gearSetBaseAdjustment
          + gearDifferential;

        let valueDisplay = stat.querySelector(".stat-total__value");
        let differentialDisplay = stat.querySelector(".stat-total__differential");
        if (!valueDisplay || !differentialDisplay) {
          valueDisplay = document.createElement("span");
          valueDisplay.className = "stat-total__value";
          differentialDisplay = document.createElement("span");
          differentialDisplay.className = "stat-total__differential";
          stat.replaceChildren(valueDisplay, differentialDisplay);
        }

        const suffix = percentStats.has(statName) && stat.dataset.percent !== "false" ? "%" : "";
        const incompletePet = selectedPet === "custom" && hasIncompleteCustomPet();
        if (incompletePet) {
          valueDisplay.textContent = "Unavailable";
          valueDisplay.title = "Complete pet attributes or remove unresolved/unsupported pet effects to calculate totals.";
        } else if (!hasBaseValue && petValue === 0 && setBonusValue === 0 && gemValue === 0 && pinValue === 0
          && gearSetBaseAdjustment === 0 && gearDifferential === 0) {
          valueDisplay.removeAttribute("title");
          valueDisplay.textContent = `${percentStats.has(statName) && stat.dataset.percent !== "false" ? "—%" : "—"}${stat.dataset.note || ""}`;
        } else {
          valueDisplay.removeAttribute("title");
          const formattedValue = statName === "health"
            ? adjustedValue.toLocaleString()
            : String(adjustedValue);
          valueDisplay.textContent = `${formattedValue}${suffix}${stat.dataset.note || ""}`;
        }

        const formattedDifferential = statName === "health"
          ? Math.abs(gearDifferential).toLocaleString()
          : String(Math.abs(gearDifferential));
        differentialDisplay.textContent = gearDifferential
          ? `${gearDifferential > 0 ? "+" : "−"}${formattedDifferential}${suffix}`
          : "";
        differentialDisplay.hidden = gearDifferential === 0 || Boolean(checkpoint.querySelector(".gear-item-search"));
        differentialDisplay.classList.toggle("stat-total__differential--positive", gearDifferential > 0);
        differentialDisplay.classList.toggle("stat-total__differential--negative", gearDifferential < 0);
      });
      checkpoints.forEach((checkpoint) => {
        renderPinStatRows(checkpoint);
        if (checkpoint.hidden) {
          return;
        }
        maybeAutoFillTriangleGems(checkpoint);
        maybeAutoFillHealthGems(checkpoint);
      });
    };

    checkpoints.forEach((checkpoint) => {
      const picker = petPickerTemplate.content.firstElementChild.cloneNode(true);
      const level = checkpoint.dataset.checkpoint;
      const idMap = new Map([...picker.querySelectorAll("[id]")].map((element) => [
        element.id,
        `${element.id}-${level}`
      ]));
      picker.querySelectorAll("[id]").forEach((element) => {
        element.id = idMap.get(element.id);
      });
      picker.querySelectorAll("[aria-describedby]").forEach((element) => {
        const describedIds = element.getAttribute("aria-describedby").split(/\s+/);
        element.setAttribute("aria-describedby", describedIds.map((id) => idMap.get(id) || id).join(" "));
      });
      picker.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.name = `pet-${level}`;
      });
      checkpoint.querySelector(".pet-picker-slot").append(picker);
      petPickers.push(picker);

      picker.addEventListener("change", (event) => {
        if (event.target.matches('input[type="radio"]')) {
          selectedPet = event.target.value;
          renderPetSelection();
          updatePetTotals();
          return;
        }

        if (event.target.matches("[data-pet-attribute]")) {
          const name = event.target.dataset.petAttribute;
          customPetAttributes[name] = event.target.value === ""
            ? ""
            : String(Number(event.target.value) - getPetAttributeBoosts()[name]);
          const value = customPetAttributes[name];
          event.target.setAttribute("aria-invalid", String(value === "" || !Number.isInteger(Number(value))
            || Number(value) < 0 || Number(value) > maxPetAttributes[name]));
          updatePetAttributeSteps(event.target);
          picker.querySelector(".custom-pet__attributes .gem-search-status").textContent = getPetAttributeHint();
          renderPetSelection(picker);
          updatePetTotals();
          return;
        }

        const setBonusRow = event.target.closest(".set-bonus__row");
        if (!setBonusRow) {
          return;
        }

        const index = [...setBonusRow.parentElement.children].indexOf(setBonusRow);
        setBonusStats[index] = {
          amount: setBonusRow.querySelector("input").value,
          stat: setBonusRow.querySelector("select").value
        };
        syncRows();
        renderPetSelection();
        updatePetTotals();
      });

      picker.addEventListener("input", (event) => {
        if (event.target.matches(".custom-pet__talent-search")) {
          const input = event.target;
          const row = input.closest(".custom-pet__row");
          const results = row.querySelector(".gem-search-results");
          const status = row.querySelector(".gem-search-status");
          const query = input.value.trim();
          window.clearTimeout(input.searchTimer);
          results.replaceChildren();
          results.hidden = true;
          input.setAttribute("aria-expanded", "false");
          if (query.length < 2) {
            status.textContent = query ? "Enter at least two characters." : "";
            return;
          }
          status.textContent = "Searching talents...";
          input.searchTimer = window.setTimeout(async () => {
            try {
              const matches = await fetchTalents(query);
              if (!input.isConnected || input.value.trim() !== query) return;
              const selectedIds = new Set(customPetStats.filter(Boolean).map((talent) => talent.id));
              const shown = matches.filter((talent) => !selectedIds.has(talent.id)).slice(0, 30);
              shown.forEach((talent) => {
                const option = document.createElement("button");
                option.type = "button";
                option.className = "gem-search-result";
                option.textContent = talent.name;
                option.addEventListener("click", () => {
                  customPetStats[Number(row.dataset.statIndex)] = talent;
                  maximizeBoostedPetAttributes(talent);
                  renderPetSelection();
                  updatePetTotals();
                });
                results.append(option);
              });
              results.hidden = !shown.length;
              input.setAttribute("aria-expanded", String(Boolean(shown.length)));
              status.textContent = shown.length
                ? `${shown.length} matching talents${matches.length > 30 ? "; refine your search for more" : ""}.`
                : "No matching talents found.";
            } catch (error) {
              if (input.isConnected && input.value.trim() === query) status.textContent = `Talent search failed: ${error.message}`;
            }
          }, 300);
          return;
        }
        if (!event.target.matches('input[type="number"]')) {
          return;
        }

        if (event.target.matches("[data-pet-attribute]")) {
          updatePetAttributeSteps(event.target);
          return;
        }

        const setBonusRow = event.target.closest(".set-bonus__row");
        if (!setBonusRow) {
          return;
        }

        const index = [...setBonusRow.parentElement.children].indexOf(setBonusRow);
        setBonusStats[index].amount = event.target.value;
        syncRows();
        updatePetTotals();
      });

      picker.addEventListener("input", updateGemFromControl);
      picker.addEventListener("click", updateGemFromControl);
      picker.addEventListener("keydown", updateGemFromControl);
      picker.addEventListener("keydown", (event) => {
        if (!event.target.matches(".custom-pet__talent-search")) return;
        const results = event.target.closest(".custom-pet__row").querySelector(".gem-search-results");
        if (event.key === "Escape") {
          results.hidden = true;
          event.target.setAttribute("aria-expanded", "false");
        } else if (event.key === "Enter" && !results.hidden) {
          const first = results.querySelector(".gem-search-result");
          if (first) {
            event.preventDefault();
            first.click();
          }
        }
      });

      picker.addEventListener("click", (event) => {
        const stepButton = event.target.closest("[data-pet-attribute-step]");
        if (stepButton) {
          const input = stepButton.closest(".custom-pet__attribute-value").querySelector("[data-pet-attribute]");
          input.value = String(Number(input.value) + Number(stepButton.dataset.petAttributeStep));
          input.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }
        const removeButton = event.target.closest("[data-remove-index]");
        if (removeButton) {
          if (removeButton.classList.contains("set-bonus__remove")) {
            setBonusStats.splice(Number(removeButton.dataset.removeIndex), 1);
            renderAllRows();
          } else {
            customPetStats.splice(Number(removeButton.dataset.removeIndex), 1);
            if (!customPetStats.length) {
              customPetStats.push(null);
            }
            renderPetSelection();
          }
          updatePetTotals();
          return;
        }

        const addButton = event.target.closest(".set-bonus__add");
        if (event.target.closest(".custom-pet__add-stat")) {
          if (selectedPet !== "custom" || customPetStats.length >= 5) {
            return;
          }
          const index = customPetStats.length;
          customPetStats.push(null);
          renderPetSelection();
          updatePetTotals();
          picker.querySelector(`.custom-pet__row[data-stat-index="${index}"] input`)?.focus();
          return;
        }

        if (!addButton) {
          return;
        }

        if (setBonusStats.length >= 6) {
          return;
        }

        setBonusStats.push({ amount: "", stat: "" });
        renderAllRows();
        updatePetTotals();
        picker.querySelector(".set-bonus__row:last-child input").focus();
      });
    });

    renderAllRows();
    renderPetSelection();
    updatePetTotals();

    document.querySelectorAll(".gear-set-controls__button").forEach((button) => {
      button.addEventListener("click", () => {
        const checkpoint = button.closest(".gear-checkpoint");
        const grids = [...checkpoint.querySelectorAll(".gear-grid")];
        const currentIndex = grids.findIndex((grid) => !grid.hidden);
        const direction = Number(button.dataset.gearSetDirection);
        const nextIndex = (currentIndex + direction + grids.length) % grids.length;
        const nextGrid = grids[nextIndex];

        checkpoint.classList.remove("checkpoint-entering");
        grids.forEach((grid, index) => {
          grid.hidden = index !== nextIndex;
        });
        void checkpoint.offsetWidth;
        checkpoint.classList.add("checkpoint-entering");
        checkpoint.addEventListener("animationend", () => {
          checkpoint.classList.remove("checkpoint-entering");
        }, { once: true });
        checkpoint.querySelector("[data-gear-set-title]").textContent = nextGrid.dataset.gearSetTitle;
        checkpoint.querySelector("[data-gear-set-position]").textContent = `Set ${nextIndex + 1} of ${grids.length}`;
        renderGemPanel(checkpoint);
        renderPinPanel(checkpoint);
        updatePetTotals();
        hydrateActiveGearCards(checkpoint);
        refreshDropReport(checkpoint);
      });
    });

    levelButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedLevel = button.dataset.level;
        updateCheckpointProgress(button);
        showCheckpointBackground(selectedLevel);

        levelButtons.forEach((levelButton) => {
          levelButton.setAttribute("aria-pressed", String(levelButton === button));
        });
        checkpoints.forEach((checkpoint) => {
          const isSelected = checkpoint.dataset.checkpoint === selectedLevel;
          checkpoint.hidden = !isSelected;
          checkpoint.classList.remove("checkpoint-entering");
          if (isSelected) {
            void checkpoint.offsetWidth;
            checkpoint.classList.add("checkpoint-entering");
            checkpoint.addEventListener("animationend", () => {
              checkpoint.classList.remove("checkpoint-entering");
            }, { once: true });
          }
        });
        const selectedCheckpoint = [...checkpoints].find((checkpoint) => checkpoint.dataset.checkpoint === selectedLevel);
        if (selectedCheckpoint) {
          hydrateActiveGearCards(selectedCheckpoint);
          renderGemPanel(selectedCheckpoint);
          renderPinPanel(selectedCheckpoint);
          updatePetTotals();
          refreshDropReport(selectedCheckpoint);
        }
      });
    });

    updateCheckpointProgress(document.querySelector(".checkpoint-button[aria-pressed='true']"));
