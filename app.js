(function () {
  "use strict";

  const form = document.getElementById("download-form");
  const button = document.getElementById("download-button");
  const status = document.getElementById("download-status");
  const result = document.getElementById("download-result");

  if (!form || !button || !status || !result) return;

  let pendingTimer = null;
  let isLoading = false;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (isLoading) return;

    isLoading = true;
    button.disabled = true;
    button.textContent = "કૃપા કરીને રાહ જુઓ...";
    status.textContent = "કૃપા કરીને રાહ જુઓ...";
    result.hidden = true;

    // Intentionally do not read, store, or transmit either input field.
    pendingTimer = window.setTimeout(function () {
      status.textContent = "";
      result.hidden = false;
      button.disabled = false;
      button.textContent = "ફરી પ્રયાસ કરો";
      isLoading = false;
      pendingTimer = null;
    }, 2000);
  });

  window.addEventListener("pagehide", function () {
    if (pendingTimer !== null) window.clearTimeout(pendingTimer);
  });
})();
