(() => {
  const votes = window.GearVotes;
  const checkpoints = [
    { level: "30", sets: [{ id: "30", name: "30", world: "aquila" }] },
    { level: "60", sets: [{ id: "60", name: "60", world: "celestia" }] },
    { level: "100", sets: [
      { id: "100_gorgon", name: "Gorgon Set", world: "aquila" },
      { id: "100_darkmoor", name: "Castle Darkmoor Set", world: "darkmoor" },
      { id: "100_galleries", name: "Galleries Set", world: "khrysalis" }
    ] },
    { level: "130", sets: [{ id: "130", name: "130", world: "empyrea" }] },
    { level: "150", sets: [{ id: "150", name: "150", world: "lemuria" }] },
    { level: "160", sets: [{ id: "160", name: "160", world: "novus" }] },
    { level: "170", sets: [{ id: "170", name: "170", world: "wallaru" }] },
    { level: "180", sets: [{ id: "180", name: "180", world: "darkmoor" }] },
    { level: "190", sets: [{ id: "190", name: "190", world: "ahmarra" }] }
  ];
  const level100Sets = checkpoints.find((checkpoint) => checkpoint.level === "100").sets;
  const scoreFor = (scores, id) => scores.get(id) || { upvotes: 0, downvotes: 0 };
  const level100Winner = (scores) => {
    const sorted = [...level100Sets].sort((a, b) => scoreFor(scores, b.id).upvotes - scoreFor(scores, a.id).upvotes);
    const highest = scoreFor(scores, sorted[0].id).upvotes;
    return highest > 0 && highest > scoreFor(scores, sorted[1].id).upvotes ? sorted[0] : null;
  };
  const symbol = (world, highlighted = false) => `assets/symbols/worlds/${world}${highlighted ? "-hover" : ""}.png`;
  const resultIcon = (result) => `assets/symbols/ui/vote-${result === "good" ? "check" : "cross"}.png`;
  const resultFor = (scores, set) => {
    const score = scoreFor(scores, set.id);
    if (set.id.startsWith("100_")) {
      const winner = level100Winner(scores);
      return winner ? (winner.id === set.id ? "good" : "bad") : "neutral";
    }
    return score.upvotes > score.downvotes ? "good" : score.downvotes > score.upvotes ? "bad" : "neutral";
  };

  const page = document.querySelector("[data-voting-timeline]");
  if (page) {
    const backgrounds = [
      "assets/backgrounds/30/Photo Aquila-Mount Olympus-2026-11-05-18-36-01.jpg",
      "assets/backgrounds/60/Photo Celestia-Survey Camp-2026-11-05-18-33-01.jpg",
      "assets/backgrounds/100/Photo Khrysalis-Moon Cliffs-2026-11-05-17-18-01.jpg",
      "assets/backgrounds/130/Photo Empyrea-Nexus-2026-11-05-17-15-01.jpg",
      "assets/backgrounds/150/Photo Lemuria-Telos-2026-11-05-17-07-01.jpg",
      "assets/backgrounds/160/Photo Novus-La Ville Rose-2026-11-05-17-02-01.jpg",
      "assets/backgrounds/170/Photo Wallaru-The Dreaming-2026-11-05-13-52-01.jpg",
      "assets/backgrounds/180/Photo Darkmoor-Scholomance-2026-11-05-13-59-01.jpg",
      "assets/backgrounds/190/Photo Ahmarra-Forbidden City-2026-12-17-14-37-01.jpg"
    ];
    const backgroundLayers = [...document.querySelectorAll(".school-bg__layer")];
    let backgroundIndex = -1;
    let activeLayer = 1;
    const changeBackground = () => {
      let nextIndex = Math.floor(Math.random() * (backgrounds.length - (backgroundIndex < 0 ? 0 : 1)));
      if (backgroundIndex >= 0 && nextIndex >= backgroundIndex) nextIndex += 1;
      backgroundIndex = nextIndex;
      const url = backgrounds[nextIndex];
      const image = new Image();
      image.onload = () => {
        if (backgroundIndex !== nextIndex) return;
        const nextLayer = backgroundLayers[1 - activeLayer];
        nextLayer.style.backgroundImage = `url("${url}")`;
        nextLayer.classList.add("is-visible");
        backgroundLayers[activeLayer].classList.remove("is-visible");
        activeLayer = 1 - activeLayer;
      };
      image.onerror = () => console.error(`Unable to load voting page background: ${url}`);
      image.src = url;
    };
    changeBackground();
    window.setInterval(changeBackground, 15000);

    const school = new URLSearchParams(location.search).get("school");
    if (["fire", "ice", "storm", "life", "death", "myth", "balance"].includes(school)) {
      document.body.dataset.school = school;
      document.querySelector("[data-voting-back]").href = `${school}.html`;
    }
    const status = document.querySelector("[data-voting-status]");
    const entries = [];
    let busy = false;
    let loadedOwnVotes = false;
    let loadingOwnVotes = false;
    checkpoints.forEach(({ level, sets }) => {
      const column = document.createElement("div");
      column.className = "checkpoint-vote-column";
      const setList = document.createElement("div");
      setList.className = "checkpoint-vote-column__sets";
      sets.forEach((set) => {
        const card = document.createElement("div");
        card.className = "checkpoint-vote";
        const icon = document.createElement("img");
        icon.className = "checkpoint-vote__world";
        icon.src = symbol(set.world);
        icon.alt = "";
        const badge = document.createElement("img");
        badge.className = "checkpoint-vote__badge";
        badge.alt = "";
        badge.hidden = true;
        const label = document.createElement("span");
        label.className = "checkpoint-vote__name";
        label.textContent = sets.length > 1 ? set.name : level;
        const counts = document.createElement("span");
        counts.className = "checkpoint-vote__counts";
        counts.textContent = "Loading votes...";
        const controls = document.createElement("div");
        controls.className = "checkpoint-vote__controls";
        controls.setAttribute("role", "group");
        controls.setAttribute("aria-label", `Vote on ${set.name}`);
        const buttons = [1, -1].map((value) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "checkpoint-vote__choice";
          button.setAttribute("aria-label", `${value === 1 ? "Worth farming" : "Not worth farming"}: ${set.name}`);
          button.setAttribute("aria-pressed", "false");
          const image = document.createElement("img");
          image.src = resultIcon(value === 1 ? "good" : "bad");
          image.alt = "";
          button.append(image);
          button.addEventListener("click", async () => {
            if (busy) return;
            busy = true;
            update();
            status.textContent = "Saving vote...";
            try {
              const saved = await votes.voteCheckpoint(set.id, value);
              status.textContent = saved ? "Vote saved. You can change it at any time." : "Sign in to vote.";
            } catch (error) {
              status.textContent = error.message;
              console.error("Unable to save checkpoint vote", error);
            } finally {
              busy = false;
              update();
            }
          });
          controls.append(button);
          return button;
        });
        card.append(icon, badge, label, counts, controls);
        setList.append(card);
        entries.push({ set, card, badge, counts, buttons });
      });
      column.append(setList);
      if (sets.length > 1) {
        const levelLabel = document.createElement("span");
        levelLabel.className = "checkpoint-vote-column__level";
        levelLabel.textContent = level;
        column.append(levelLabel);
      }
      page.append(column);
    });

    function update() {
      const scores = votes.getCheckpointScores();
      entries.forEach(({ set, card, badge, counts, buttons }) => {
        const result = scores ? resultFor(scores, set) : "neutral";
        card.classList.toggle("checkpoint-vote--bad", result === "bad");
        badge.hidden = result === "neutral";
        if (result !== "neutral") badge.src = resultIcon(result);
        if (scores) {
          const { upvotes, downvotes } = scoreFor(scores, set.id);
          counts.textContent = `${upvotes} up / ${downvotes} down`;
          card.title = `${set.name}: ${upvotes} upvotes, ${downvotes} downvotes`;
        }
        buttons.forEach((button, index) => {
          button.disabled = busy || !votes.configured;
          button.setAttribute("aria-pressed", String(votes.getMyCheckpointVote(set.id) === (index === 0 ? 1 : -1)));
        });
      });
    }
    votes.onChange(() => {
      update();
      if (!votes.isSignedIn()) loadedOwnVotes = false;
      if (votes.isSignedIn() && !loadedOwnVotes && !loadingOwnVotes) {
        loadingOwnVotes = true;
        votes.loadMyCheckpointVotes().then(() => {
          loadedOwnVotes = true;
        }).catch((error) => {
          status.textContent = `Could not load your votes: ${error.message}`;
          console.error("Unable to load your checkpoint votes", error);
        }).finally(() => { loadingOwnVotes = false; });
      }
    });
    update();
    votes.fetchCheckpointScores().then(() => {
      status.textContent = "Hover or focus a world to see its votes and vote.";
    }).catch((error) => {
      status.textContent = `Could not load checkpoint votes: ${error.message}`;
      entries.forEach(({ counts }) => { counts.textContent = "Votes unavailable"; });
      console.error("Unable to load checkpoint votes", error);
    });
    votes.restoreSession().catch((error) => {
      status.textContent = `Could not restore sign-in: ${error.message}`;
      console.error("Unable to restore sign-in", error);
    });
    return;
  }

  const picker = document.querySelector(".checkpoint-picker");
  if (!picker) return;
  const info = document.createElement("div");
  info.className = "checkpoint-info";
  const link = document.createElement("a");
  link.className = "checkpoint-info__button";
  link.href = `checkpoint-votes.html?school=${encodeURIComponent(document.body.dataset.school)}`;
  link.textContent = "i";
  link.setAttribute("aria-label", "View and vote on farming recommendations");
  link.setAttribute("aria-describedby", "checkpoint-info-help");
  const tooltip = document.createElement("div");
  tooltip.id = "checkpoint-info-help";
  tooltip.className = "checkpoint-info__tooltip";
  const explanation = document.createElement("span");
  explanation.textContent = "Here is what players vote on which sets are worth your time farming. Click on this button to vote.";
  const status = document.createElement("span");
  status.className = "checkpoint-info__status";
  status.setAttribute("role", "status");
  tooltip.append(explanation, status);
  info.append(link, tooltip);
  picker.append(info);
  const buttons = [...picker.querySelectorAll(".checkpoint-button")];
  buttons.forEach((button) => {
    button.dataset.originalLabel = button.getAttribute("aria-label");
    const badge = document.createElement("img");
    badge.className = "checkpoint-button__vote-badge";
    badge.addEventListener("load", () => badge.classList.add("is-loaded"));
    badge.src = resultIcon("bad");
    badge.alt = "";
    badge.hidden = true;
    button.append(badge);
  });
  let visible = false;
  let requestId = 0;
  const clear = () => {
    visible = false;
    requestId += 1;
    buttons.forEach((button) => {
      button.classList.remove("checkpoint-button--unfavorable");
      button.querySelector(".checkpoint-button__vote-badge").hidden = true;
      button.setAttribute("aria-label", button.dataset.originalLabel);
      if (button.dataset.level === "100") {
        button.querySelector(".checkpoint-button__symbol:not(.checkpoint-button__symbol--hover)").src = symbol("khrysalis");
        button.querySelector(".checkpoint-button__symbol--hover").src = symbol("khrysalis", true);
      }
    });
  };
  const apply = (scores) => {
    buttons.forEach((button) => {
      const checkpoint = checkpoints.find((item) => item.level === button.dataset.level);
      const set = checkpoint?.level === "100" ? level100Winner(scores) : checkpoint?.sets[0];
      if (checkpoint?.level === "100" && set) {
        button.querySelector(".checkpoint-button__symbol:not(.checkpoint-button__symbol--hover)").src = symbol(set.world);
        button.querySelector(".checkpoint-button__symbol--hover").src = symbol(set.world, true);
      }
      const score = set ? scoreFor(scores, set.id) : null;
      const unfavorable = score && score.downvotes > score.upvotes;
      button.classList.toggle("checkpoint-button--unfavorable", Boolean(unfavorable));
      button.querySelector(".checkpoint-button__vote-badge").hidden = !unfavorable;
      button.setAttribute("aria-label", `${button.dataset.originalLabel}${set && checkpoint.level === "100" ? `, ${set.name}` : ""}${unfavorable ? ", not recommended by voters" : ""}`);
    });
  };
  const show = () => {
    if (visible) return;
    visible = true;
    const currentRequest = ++requestId;
    status.textContent = "Loading votes...";
    votes.fetchCheckpointScores().then((scores) => {
      if (!visible || currentRequest !== requestId) return;
      status.textContent = "";
      apply(scores);
    }).catch((error) => {
      if (!visible || currentRequest !== requestId) return;
      status.textContent = `Could not load votes: ${error.message}`;
      console.error("Unable to load checkpoint votes", error);
    });
  };
  info.addEventListener("mouseenter", show);
  info.addEventListener("focusin", show);
  info.addEventListener("mouseleave", () => { if (!info.contains(document.activeElement)) clear(); });
  info.addEventListener("focusout", (event) => {
    if (!info.contains(event.relatedTarget) && !info.matches(":hover")) clear();
  });
})();
