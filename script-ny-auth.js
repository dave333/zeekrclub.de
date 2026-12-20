// Funktionell inloggnings-/registrerings-/återställningslogik för designentwurf-sidorna
// (login-ny.html, reset-password-ny.html). Pratar med SAMMA riktiga backend-endpunkter
// som script.js (/auth/login, /auth/register, /auth/forgot-password, /auth/reset-password,
// /auth/resend-verification, /api/me) – bara ompaketerad för de nya "ny-"-prefixade element-id:na
// och nyTranslations-ordlistan istället för script.js:s translations.
// Förutsätter att script-ny.js redan laddats (nyTranslations, nyGetSavedLang, NY_DEFAULT_LANG).

function nyDict() {
  return nyTranslations[nyGetSavedLang() || NY_DEFAULT_LANG] || nyTranslations[NY_DEFAULT_LANG];
}

// ---------- Inloggningsstatus (login-ny.html) ----------
(function setupNyLoginStatus() {
  const loggedIn = document.getElementById("ny-login-logged-in");
  const loggedOut = document.getElementById("ny-login-logged-out");
  if (!loggedIn || !loggedOut) return;

  const params = new URLSearchParams(window.location.search);
  const ssoPending = params.get("sso") === "pending";
  const needsVerify = params.get("needsVerify") === "1";
  const verifyResult = params.get("verify");

  function showStatusNote(key) {
    const note = document.getElementById("ny-login-status-note");
    if (!note) return;
    note.textContent = nyDict()[key];
    note.hidden = false;
  }

  fetch("/api/me", { credentials: "same-origin" })
    .then((res) => res.json())
    .then((data) => {
      if (data.loggedIn) {
        if (ssoPending && data.verified) {
          window.location.href = "/auth/sso/continue";
          return;
        }
        if (data.verified) {
          window.location.href = "profil-ny.html";
          return;
        }

        document.getElementById("ny-login-username").textContent = data.name;
        loggedIn.hidden = false;
        loggedOut.hidden = true;

        const unverifiedNote = document.getElementById("ny-login-unverified-note");
        if (unverifiedNote) {
          unverifiedNote.hidden = false;
          if (ssoPending) showStatusNote("login.needsVerify");
          const resendBtn = document.getElementById("ny-login-resend-btn");
          resendBtn.addEventListener("click", () => {
            resendBtn.disabled = true;
            fetch("/auth/resend-verification", { method: "POST", credentials: "same-origin" })
              .then(() => {
                resendBtn.textContent = nyDict()["login.resendVerificationSent"];
              })
              .catch(() => {
                resendBtn.disabled = false;
              });
          });
        }
      } else if (needsVerify) {
        showStatusNote("login.needsVerify");
      } else if (ssoPending) {
        showStatusNote("login.ssoPending");
      } else if (verifyResult === "error") {
        showStatusNote("login.verifyError");
      }
    })
    .catch(() => {
      // Backend inte nåbar – visa standardläget (utloggad)
    });
})();

// ---------- Login-/registreringsformulär (login-ny.html) ----------
(function setupNyLoginForm() {
  const form = document.getElementById("ny-login-form");
  if (!form) return;

  const nameField = document.getElementById("ny-login-name-field");
  const nameInput = document.getElementById("ny-auth-name");
  const errorEl = document.getElementById("ny-login-error");
  const submitBtn = document.getElementById("ny-login-submit");
  const switchBtn = document.getElementById("ny-login-switch-btn");
  const switchText = document.getElementById("ny-login-switch-text");
  const forgotRow = document.getElementById("ny-login-forgot-row");
  const forgotBtn = document.getElementById("ny-login-forgot-btn");
  const loggedOutBlock = document.getElementById("ny-login-logged-out");
  const forgotBlock = document.getElementById("ny-login-forgot");
  const backToLoginBtn = document.getElementById("ny-login-back-to-login-btn");
  const forgotForm = document.getElementById("ny-forgot-form");
  const forgotErrorEl = document.getElementById("ny-forgot-error");
  const forgotSentEl = document.getElementById("ny-forgot-sent");
  const forgotSubmitBtn = document.getElementById("ny-forgot-submit");

  let mode = "login"; // "login" eller "register"

  function updateMode() {
    const d = nyDict();
    nameField.hidden = mode === "login";
    nameInput.required = mode === "register";
    submitBtn.textContent = mode === "login" ? d["login.loginSubmit"] : d["login.registerSubmit"];
    switchText.textContent = mode === "login" ? d["login.switchToRegisterPrompt"] : d["login.switchToLoginPrompt"];
    switchBtn.textContent = mode === "login" ? d["login.switchToRegisterLink"] : d["login.switchToLoginLink"];
    if (forgotRow) forgotRow.hidden = mode !== "login";
    errorEl.hidden = true;
  }

  switchBtn.addEventListener("click", () => {
    mode = mode === "login" ? "register" : "login";
    updateMode();
  });

  if (forgotBtn && forgotBlock && loggedOutBlock) {
    forgotBtn.addEventListener("click", () => {
      loggedOutBlock.hidden = true;
      forgotBlock.hidden = false;
      forgotErrorEl.hidden = true;
      forgotSentEl.hidden = true;
      forgotForm.hidden = false;
      forgotForm.reset();
    });

    backToLoginBtn.addEventListener("click", () => {
      forgotBlock.hidden = true;
      loggedOutBlock.hidden = false;
    });

    forgotForm.addEventListener("submit", (event) => {
      event.preventDefault();
      forgotErrorEl.hidden = true;
      const email = forgotForm.email.value.trim();

      forgotSubmitBtn.disabled = true;
      fetch("/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email }),
      })
        .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
        .then(({ ok, data }) => {
          forgotSubmitBtn.disabled = false;
          if (ok && data.ok) {
            forgotSentEl.hidden = false;
            forgotForm.hidden = true;
            return;
          }
          const d = nyDict();
          forgotErrorEl.textContent = d["login.error." + data.error] || d["login.error.generic"];
          forgotErrorEl.hidden = false;
        })
        .catch(() => {
          forgotSubmitBtn.disabled = false;
          forgotErrorEl.textContent = nyDict()["login.error.generic"];
          forgotErrorEl.hidden = false;
        });
    });
  }

  document.querySelectorAll(".ny-lang-btn").forEach((btn) => {
    btn.addEventListener("click", updateMode);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorEl.hidden = true;

    const email = form.email.value.trim();
    const password = form.password.value;
    const payload = { email, password };
    if (mode === "register") {
      payload.name = nameInput.value.trim();
      payload.lang = nyGetSavedLang() || NY_DEFAULT_LANG;
    }

    const endpoint = mode === "login" ? "/auth/login" : "/auth/register";

    submitBtn.disabled = true;
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (ok && data.ok) {
          const params = new URLSearchParams(window.location.search);
          if (params.get("sso") === "pending") {
            window.location.href = "/auth/sso/continue";
          } else {
            window.location.reload();
          }
          return;
        }
        const d = nyDict();
        errorEl.textContent = d["login.error." + data.error] || d["login.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      })
      .catch(() => {
        errorEl.textContent = nyDict()["login.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      });
  });

  updateMode();
})();

// ---------- Nytt lösenord efter "glömt lösenord" (reset-password-ny.html) ----------
(function setupNyResetPasswordForm() {
  const form = document.getElementById("ny-reset-form");
  if (!form) return;

  const formBlock = document.getElementById("ny-reset-form-block");
  const invalidBlock = document.getElementById("ny-reset-invalid");
  const successBlock = document.getElementById("ny-reset-success");
  const errorEl = document.getElementById("ny-reset-error");
  const submitBtn = document.getElementById("ny-reset-submit");

  const token = new URLSearchParams(window.location.search).get("token") || "";
  if (!token) {
    formBlock.hidden = true;
    invalidBlock.hidden = false;
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorEl.hidden = true;

    const password = form.password.value;
    submitBtn.disabled = true;

    fetch("/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ token, password }),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (ok && data.ok) {
          formBlock.hidden = true;
          successBlock.hidden = false;
          return;
        }
        if (data.error === "invalid_token") {
          formBlock.hidden = true;
          invalidBlock.hidden = false;
          return;
        }
        const d = nyDict();
        errorEl.textContent = d["login.error." + data.error] || d["login.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      })
      .catch(() => {
        errorEl.textContent = nyDict()["login.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      });
  });
})();
