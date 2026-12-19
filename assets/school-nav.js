(() => {
  // Fade each image in once it has loaded instead of letting it pop in.
  const markLoaded = (image) => image.classList.add("is-loaded");
  document.addEventListener("load", (event) => {
    if (event.target instanceof HTMLImageElement) {
      markLoaded(event.target);
    }
  }, true);
  document.addEventListener("error", (event) => {
    if (event.target instanceof HTMLImageElement) {
      markLoaded(event.target);
    }
  }, true);
  document.querySelectorAll("img").forEach((image) => {
    if (image.complete) {
      markLoaded(image);
    }
  });

  const nav = document.querySelector(".school-nav");
  if (!nav) {
    return;
  }

  const currentSchool = document.body.dataset.school;
  const destination = new URL(window.location.href);
  const previousSchool = destination.searchParams.get("from");
  if (previousSchool) {
    const previousLink = [...nav.querySelectorAll("a[href]")].find((link) =>
      link.getAttribute("href") === `${previousSchool}.html`);
    previousLink?.classList.add("school-nav__previous");
    destination.searchParams.delete("from");
    window.history.replaceState(window.history.state, "", destination);
  }

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || currentSchool === "home" || link.getAttribute("href") === `${currentSchool}.html`
      || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const target = new URL(link.href);
    if ([...nav.querySelectorAll("a[href]")].some((schoolLink) => schoolLink === link)) {
      target.searchParams.set("from", currentSchool);
      link.href = target.href;
    }
  });
})();
