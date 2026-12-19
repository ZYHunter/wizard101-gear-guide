(() => {
  const backLink = document.querySelector("[data-feedback-back]");
  const requestedReturn = new URLSearchParams(window.location.search).get("from");
  if (backLink && requestedReturn) {
    const returnUrl = new URL(requestedReturn, window.location.href);
    const sameSite = returnUrl.protocol === window.location.protocol
      && returnUrl.host === window.location.host;
    if (sameSite && !returnUrl.pathname.toLowerCase().endsWith("/feedback.html")) {
      backLink.href = returnUrl.href;
    }
  }

  const form = document.querySelector("[data-feedback-form]");
  if (!form) {
    return;
  }

  const recipient = "zyhunterw101@gmail.com";
  const status = form.querySelector("[data-feedback-status]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) {
      return;
    }

    const data = new FormData(form);
    const ticketId = `W101-${Date.now().toString(36).toUpperCase()}`;
    const type = String(data.get("type") || "Feedback");
    const subject = String(data.get("subject") || "").trim();
    const replyEmail = String(data.get("replyEmail") || "").trim();
    const page = String(data.get("page") || "").trim();
    const details = String(data.get("details") || "").trim();
    const body = [
      `Ticket: ${ticketId}`,
      `Type: ${type}`,
      `Reply email: ${replyEmail || "Not provided"}`,
      `Page or section: ${page || "Not provided"}`,
      "",
      details
    ].join("\n");
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(`[${type}] ${subject} (${ticketId})`)}&body=${encodeURIComponent(body)}`;

    status.textContent = `Ticket ${ticketId} is ready. Your email app should open a draft for you to review and send.`;
    window.location.href = mailto;
  });
})();
