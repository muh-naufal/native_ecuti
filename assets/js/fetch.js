const SUPABASE_URL = "https://gxxhlgyztfvglzlxuvwn.supabase.co";
const SUPABASE_KEY = "sb_publishable_G-ngQw-Q4h7HjfcJFJRRDA_mtrda-rn";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const btnLogin = document.getElementById("btn-login");

userField.addEventListener("keydown", handleEnter);
passField.addEventListener("keydown", handleEnter);

btnLogin.addEventListener("click", async (e) => {
  e.preventDefault();

  const userVal = userField.value.trim();
  const passVal = passField.value.trim();

  if (userVal === "" || passVal === "") {
    let pesanError = "";

    if (userVal === "" && passVal === "") {
      pesanError = "Username dan Password tidak boleh kosong";
      console.log("Username dan Password kosong");
    } else if (userVal === "") {
      pesanError = "Username tidak boleh kosong";
      console.log("Username kosong");
    } else {
      pesanError = "Password tidak boleh kosong";
      console.log("Password kosong");
    }

    triggerAlert("alert-login-error", pesanError);
    return;
  }

  //==LOADING SECTION==//
  const originalBtnHTML = btnLogin.innerHTML;
  btnLogin.disabled = true;
  btnLogin.classList.add("opacity-90", "text-gray-600", "cursor-not-allowed");
  btnLogin.innerHTML = `Masuk <span class="loading loading-dots loading-md ml-2"></span>`;

  const restoreBtnState = () => {
    btnLogin.disabled = false;
    btnLogin.classList.remove(
      "opacity-90",
      "text-gray-600",
      "cursor-not-allowed",
    );
    btnLogin.innerHTML = originalBtnHTML;
    if (window.lucide) {
      lucide.createIcons();
    }
  };
  try {
    console.log("Mencoba login ke database");
    const { data, error } = await supabaseClient
      .from("profiles")
      .select("*")
      .eq("username", userVal)
      .eq("password", passVal)
      .maybeSingle();

    console.log("Respon dari database diterima");

    if (error) {
      triggerAlert("alert-login-warning");
      setTimeout(() => {
        restoreBtnState();
      }, 1500);
      console.error("Login Gagal:", error);
    } else if (!data) {
      triggerAlert("alert-login-error", "Username atau Password salah!");
      setTimeout(() => {
        restoreBtnState();
      }, 1500);
      console.error("Login Gagal: Data tidak ditemukan");
    } else {
      triggerAlert("alert-login-success");
      localStorage.setItem("user_session", JSON.stringify(data));
      setTimeout(() => {
        restoreBtnState();
      }, 3500);

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 2000);
    }
  } catch (err) {
    triggerAlert(
      "alert-login-warning",
      "Terjadi kesalahan saat login. Silakan coba lagi.",
    );
    console.error("Terjadi kesalahan saat login:", err);
    restoreBtnState();
  }
});
