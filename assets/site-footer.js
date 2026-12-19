(() => {
  if (document.querySelector(".site-footer")) {
    return;
  }
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <div class="site-footer__brand-title">
          <img class="site-footer__logo" src="assets/W101_guide_logo.png" alt="" width="36" height="36">
          <strong>Wizard101 Gear Guide</strong>
        </div>
        <span>Fan Project</span>
      </div>
      <div class="site-footer__actions">
        <nav class="site-footer__links" aria-label="Legal and project information">
          <a href="privacy.html">Privacy Policy</a>
          <a href="terms.html">Terms of Use</a>
          <a href="copyright.html">Copyright and Assets</a>
          <a href="data-deletion.html">Data and Deletion</a>
          <a href="external-sources.html">External Sources</a>
          <a href="feedback.html">Report a Bug / Suggest</a>
        </nav>
        <button type="button" class="site-footer__account" data-footer-account hidden>Sign in</button>
      </div>
      <p class="site-footer__note">2026 Wizard101 Gear Guide. Wizard101 and KingsIsle Entertainment are trademarks of their respective owners. This unofficial fan project is not affiliated with or endorsed by KingsIsle Entertainment.</p>
    </div>`;
  document.body.append(footer);

    const feedbackLink = footer.querySelector('a[href="feedback.html"]');
    if (feedbackLink && !window.location.pathname.toLowerCase().endsWith("/feedback.html")) {
      const returnPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      feedbackLink.href = `feedback.html?from=${encodeURIComponent(returnPath)}`;
    }

  const accountButton = footer.querySelector("[data-footer-account]");
  const refreshAccount = () => {
    if (!window.GearVotes) {
      accountButton.hidden = true;
      return;
    }
    accountButton.hidden = !window.GearVotes.configured;
    accountButton.textContent = window.GearVotes.isSignedIn() ? "Sign out" : "Sign in";
  };

  accountButton.addEventListener("click", async () => {
    if (!window.GearVotes) {
      return;
    }
    if (window.GearVotes.isSignedIn()) {
      accountButton.disabled = true;
      await window.GearVotes.signOut();
      accountButton.disabled = false;
    } else {
      await window.GearVotes.signIn();
    }
    refreshAccount();
  });

  if (window.GearVotes) {
    window.GearVotes.restoreSession().then(refreshAccount);
    window.GearVotes.onChange(refreshAccount);
  }
})();
