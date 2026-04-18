let alertTimeout;

document.addEventListener("click", (e) => {
  const btn = e.target.closest("#eye-on, #eye-off");
  const input = document.getElementById("pass-input");

  if (!btn || !input) return;
  const icon = btn.querySelector("[data-lucide]");

  if (icon) {
    if (btn.id === "eye-on") {
      btn.id = "eye-off";
      icon.setAttribute("data-lucide", "EyeOff");
      input.setAttribute("type", "text");
    } else {
      btn.id = "eye-on";
      icon.setAttribute("data-lucide", "Eye");
      input.setAttribute("type", "password");
    }

    if (window.lucide) {
      lucide.createIcons();
    }
  }
});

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

const handleEnter = (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    btnLogin.click();
  }
};

const userField = document.getElementById("username");
const passField = document.getElementById("pass-input");
userField.addEventListener("keydown", handleEnter);
passField.addEventListener("keydown", handleEnter);

// Tes otomatis saat halaman dimuat
setTimeout(() => {
  console.log("Sistem Siap Digunakan!");
}, 500);
