(() => {
  const button = document.querySelector("[data-delete-account]");
  const status = document.querySelector(".account-delete__status");
  if (!button || !status) {
    return;
  }

  const refresh = () => {
    const configured = Boolean(window.GearVotes?.configured);
    const signedIn = Boolean(window.GearVotes?.isSignedIn());
    button.disabled = !configured;
    status.textContent = !configured
      ? "Account deletion is unavailable until voting is configured."
      : signedIn
        ? "You are signed in."
        : "Sign in is required before account deletion.";
  };

  button.addEventListener("click", async () => {
    if (!window.confirm("Delete your account and all gear suggestions associated with it? This cannot be undone.")) {
      return;
    }
    button.disabled = true;
    status.textContent = "Deleting account...";
    try {
      const deleted = await window.GearVotes.deleteAccount();
      status.textContent = deleted
        ? "Your account and associated gear suggestions were deleted."
        : "Account deletion was canceled or you are not signed in.";
    } catch (error) {
      status.textContent = `Account deletion failed: ${error.message || "Unknown error"}`;
    } finally {
      refresh();
    }
  });

  window.GearVotes?.restoreSession().then(refresh);
  window.GearVotes?.onChange(refresh);
  refresh();
})();
