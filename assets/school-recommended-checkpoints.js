(() => {
  const school = document.body.dataset.school;
  const recommendation = window.schoolRecommendedGearData?.[school];
  if (!recommendation) {
    throw new Error(`Recommended gear data is unavailable for ${school}`);
  }

  const gearItems = recommendation.items;
  document.querySelector("#checkpoint-gear-data").textContent = JSON.stringify(gearItems);
  window.schoolRecommendedGearCatalogData = Object.values(gearItems).map((item) => [
    item.name,
    item.slot,
    item.school,
    item.level,
    item.stats,
    item.sockets,
    item.noAuction
  ]);

  const timeline = document.querySelector(".checkpoint-picker__timeline");
  const checkpointContainer = document.querySelector(".storm-guide__inner");
  const template = document.querySelector('.gear-checkpoint[data-checkpoint="0"]');
  const statDefaults = {
    health: "—", damage: "—%", resist: "—%", "power-pip": "—%",
    accuracy: "—%", critical: "—", "critical-block": "—", pierce: "—%"
  };

  recommendation.definitions.forEach(({ level, title, set, slots }) => {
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
    checkpoint.querySelector(".gem-panel").setAttribute("aria-labelledby", gemsHeading.id);
    checkpoint.querySelector(".stat-panel").setAttribute("aria-label", `Level ${level} stat totals`);
    const dropsHeading = checkpoint.querySelector("#level-0-drops-heading");
    dropsHeading.id = `level-${level}-drops-heading`;
    checkpoint.querySelector(".drop-report").setAttribute("aria-labelledby", dropsHeading.id);

    checkpoint.querySelectorAll(".gear-card[data-equipment-slot]").forEach((card) => {
      card.removeAttribute("data-bazaar-guidance");
      delete card.dataset.assumedHealth;
      card.querySelectorAll("p").forEach((paragraph) => paragraph.remove());
      const itemId = slots[card.dataset.equipmentSlot];
      if (itemId) {
        card.dataset.itemId = itemId;
      } else {
        delete card.dataset.itemId;
      }

      if (level === "30" && !itemId) {
        card.append(document.createElement("p"));
        const note = card.querySelector("p");
        note.textContent = "Negligible";
        if (["athame", "ring"].includes(card.dataset.equipmentSlot)) {
          card.dataset.assumedHealth = "100";
          const assumedHealth = document.createElement("span");
          assumedHealth.textContent = "+100 HP assumed";
          note.append(assumedHealth);
        }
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
