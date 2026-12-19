(() => {
  const gearItems = window.iceRecommendedGearData;
  if (!gearItems || typeof gearItems !== "object") {
    throw new Error("Ice recommended gear data is unavailable");
  }
  gearItems["tarraks-legendary-frostome"] = {
    name: "Tarrak's Legendary Frostome",
    school: "Ice",
    level: 130,
    wikiUrl: `https://wizard404.com/gear?search=${encodeURIComponent("Tarrak's Legendary Frostome")}`,
    stats: {},
    sockets: [],
    noAuction: false
  };
  gearItems["sky-iron-hasta"].spells = ["Minor Fire Scorch"];
  document.querySelector("#checkpoint-gear-data").textContent = JSON.stringify(gearItems);

  const definitions = [
    { level: "30", title: "Magus Thaumaturge", set: "Zeus Ice Set", slots: {
      hat: "zeus-ice-veil-of-snowfall", robe: "zeus-ice-raiment-of-flurries",
      boots: "zeus-ice-blustering-footwraps", wand: "sky-iron-hasta"
    } },
    { level: "60", title: "Legendary Thaumaturge", set: "Atavistic Ice Set", slots: {
      hat: "frostbit-hood", robe: "frostbit-cape", boots: "frostbit-boots",
      wand: "atavistic-ice-trident", athame: "queens-guard-artavus",
      ring: "atavistic-ice-band", amulet: "shangos-iceblade-amulet"
    } },
    { level: "100", title: "Exalted Thaumaturge", set: "Cold Hearted Set", slots: {
      hat: "hood-of-the-cold-hearted", robe: "armor-of-the-cold-hearted",
      boots: "shoes-of-the-cold-hearted", wand: "frostbound-sword-and-shield",
      athame: "wolfs-lancet-of-shivers", ring: "band-of-the-chilling-light",
      amulet: "amulet-of-neverwhere"
    } },
    { level: "130", title: "Visionary Thaumaturge", set: "Vanguard's Icy Set", slots: {
      hat: "vanguards-icy-helm", robe: "armor-of-the-cold-hearted",
      boots: "vanguards-icy-boots", wand: "tarraks-legendary-frostome",
      athame: "wolfs-lancet-of-shivers", ring: "band-of-the-chilling-light",
      amulet: "vanguards-icy-charm", deck: "icy-paradox-deck"
    } },
    { level: "150", title: "Paragon Thaumaturge", set: "Merciless Ice Set", slots: {
      hat: "merciless-ice-cap", robe: "merciless-ice-cloak",
      boots: "merciless-ice-boots", wand: "merciless-ice-wand",
      athame: "merciless-ice-athame", ring: "merciless-ice-ring",
      amulet: "dragoon-icy-charm", deck: "supreme-detective-deck"
    } },
    { level: "160", title: "Prime Thaumaturge", set: "Crystalline Aeon Set", slots: {
      hat: "crystalline-aeon-helm", robe: "crystalline-aeon-cape",
      boots: "crystalline-aeon-boots", wand: "crystalline-aeon-sword",
      athame: "crystalline-aeon-athame", ring: "crystalline-aeon-ring",
      amulet: "dragoon-icy-charm", deck: "crystalline-aeon-deck"
    } },
    { level: "170", title: "Supreme Thaumaturge", set: "Cruel Dream Reaver Set", slots: {
      hat: "cruel-dream-reaver-hood", robe: "cruel-dream-reaver-armor",
      boots: "cruel-dream-reaver-boots", wand: "cruel-dream-reaver-boomerang",
      athame: "cruel-dream-reaver-knife", ring: "cruel-dream-reaver-ring",
      amulet: "cruel-dream-reaver-amulet", deck: "cruel-dream-reaver-deck"
    } },
    { level: "180", title: "Eternal Thaumaturge", set: "Chilling Abomination Set", slots: {
      hat: "chilling-monster-hide-crown", robe: "chilling-abomination-suit",
      boots: "chilling-monster-hide-stompers", wand: "chilling-abomination-glaive",
      athame: "chilling-abomination-athame", ring: "chilling-abomination-ring",
      amulet: "chilling-abomination-amulet", deck: "chilling-abomination-box"
    } }
  ];

  const timeline = document.querySelector(".checkpoint-picker__timeline");
  const checkpointContainer = document.querySelector(".storm-guide__inner");
  const template = document.querySelector('.gear-checkpoint[data-checkpoint="0"]');
  const statDefaults = {
    health: "—", damage: "—%", resist: "—%", "power-pip": "—%",
    accuracy: "—%", critical: "—", "critical-block": "—", pierce: "—%"
  };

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
      card.querySelectorAll("p").forEach((paragraph) => paragraph.remove());
      const itemId = slots[card.dataset.equipmentSlot];
      card.dataset.itemId = itemId || "";
      if (level === "30" && ["athame", "ring"].includes(card.dataset.equipmentSlot)) {
        card.dataset.assumedHealth = "100";
        const note = document.createElement("p");
        note.textContent = "Negligible";
        const assumedHealth = document.createElement("span");
        assumedHealth.textContent = "+100 HP assumed";
        note.append(assumedHealth);
        card.append(note);
      } else if (level === "30" && !itemId) {
        const note = document.createElement("p");
        note.textContent = "Negligible";
        card.append(note);
      }
      if (!itemId) {
        delete card.dataset.itemId;
      }
      card.classList.toggle("gear-card--catalog", Boolean(itemId));
      card.classList.toggle("gear-card--missing", !itemId);
    });

    checkpoint.querySelectorAll("[data-stat]").forEach((stat) => {
      stat.dataset.baseValue = "";
      stat.textContent = statDefaults[stat.dataset.stat] || "—";
    });
    checkpointContainer.append(checkpoint);
  });
})();
