let alertTimeout;

function triggerAlert(alertId, message = null) {
  const alertEl = document.getElementById(alertId);
  if (message && message !== "null") {
    const textSpan = alertEl.querySelector("span");
    if (textSpan) textSpan.innerText = message;
  }

  clearTimeout(alertTimeout);

  alertEl.classList.remove(
    "opacity-0",
    "-translate-y-8",
    "pointer-events-none",
  );
  alertEl.classList.add("opacity-100", "translate-y-0");

  alertTimeout = setTimeout(() => {
    closeAlert(alertId);
  }, 6000);
}

function closeAlert(alertId) {
  const alertEl = document.getElementById(alertId);
  if (alertEl) {
    alertEl.classList.remove("opacity-100", "translate-y-0");
    alertEl.classList.add("opacity-0", "-translate-y-8", "pointer-events-none");
    clearTimeout(alertTimeout);
  }
}

// Tes otomatis saat halaman dimuat
setTimeout(() => {
  console.log("Sistem Siap Digunakan!");
}, 500);
