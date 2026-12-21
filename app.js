(function () {
  var cfg = window.AGENTGUARD_CONFIG || {};
  var email = cfg.contactEmail || "";

  function mailto(subject, body) {
    return (
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body)
    );
  }

  document.querySelectorAll("[data-demo]").forEach(function (el) {
    el.setAttribute(
      "href",
      mailto(
        "AgentGuard demo request",
        "Hi — I'd like a short walkthrough of AgentGuard.\n\nTeam / project:\nAgent workflow:\nStack:"
      )
    );
    el.setAttribute("data-cta", "demo");
  });

  document.querySelectorAll("[data-pilot]").forEach(function (el) {
    el.setAttribute(
      "href",
      mailto(
        "AgentGuard free pilot application",
        "Hi — I'd like to apply for the Phase 1 free pilot.\n\n" +
          "What the agent does:\nStack / runtime:\nWhat the agent needs to read or write:\n" +
          "Do not include secrets, tokens, or customer data."
      )
    );
    el.setAttribute("data-cta", "pilot");
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
