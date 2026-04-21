//mata password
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

//Enter Userfield & Passfield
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
