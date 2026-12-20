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

// ---------- Profil-formulär (profil-ny.html) ----------
// Samma Facebook-gruppslänkar och API-endpunkter (/api/profile, /api/intro-url)
// som profil.html, bara ompaketerad för "ny-"-prefixade element-id:n.
const NY_PROFILE_FB_GROUPS = [
  { de: "Allgemeines rund um Zeekr", en: "General Zeekr discussion", url: "https://www.facebook.com/groups/778950734434652" },
  { de: "7X", en: "7X", url: "https://www.facebook.com/groups/1615547162369140" },
  { de: "7GT", en: "7GT", url: "https://www.facebook.com/groups/957828922391801" },
  { de: "8X", en: "8X", url: "https://www.facebook.com/groups/2590379004747284/" },
  { de: "9X", en: "9X", url: "https://www.facebook.com/groups/1588143916173102" },
];

(function setupNyProfileForm() {
  const form = document.getElementById("ny-profile-form");
  if (!form) return;

  const errorEl = document.getElementById("ny-profile-error");
  const submitBtn = document.getElementById("ny-profile-submit");
  const skipLink = document.getElementById("ny-profile-skip");
  const forumLink = document.getElementById("ny-profile-forum-link");
  const fbGroupsEl = document.getElementById("ny-profile-fb-groups");
  const sliders = Array.from(form.querySelectorAll(".ny-rating-slider"));

  const params = new URLSearchParams(window.location.search);
  const nextUrl = params.get("next") === "sso" ? "/auth/sso/continue" : "start-ny.html";
  skipLink.href = nextUrl;

  try {
    const savedZip = localStorage.getItem("zc_zip");
    if (savedZip && !form.zip.value) form.zip.value = savedZip;
  } catch (e) {
    // localStorage otillgängligt – strunta i sparad PLZ
  }

  function renderFbGroups() {
    const lang = nyGetSavedLang() || NY_DEFAULT_LANG;
    fbGroupsEl.innerHTML = "";
    NY_PROFILE_FB_GROUPS.forEach((g) => {
      const a = document.createElement("a");
      a.href = g.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = "flex items-center justify-between border hairline px-5 py-3.5 font-body text-sm hover:border-accent hover:text-accent transition-colors";
      a.innerHTML = `<span>${lang === "en" ? g.en : g.de}</span><span>&rarr;</span>`;
      fbGroupsEl.appendChild(a);
    });
  }

  function refreshForumLink() {
    fetch(`/api/intro-url?lang=${nyGetSavedLang() || NY_DEFAULT_LANG}`, { credentials: "same-origin" })
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) forumLink.href = data.url;
      })
      .catch(() => {
        // Länken behåller sitt fallback-href (#) om backend inte svarar
      });
  }

  renderFbGroups();
  refreshForumLink();
  document.querySelectorAll(".ny-lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderFbGroups();
      refreshForumLink();
    });
  });

  const touched = new Set();
  sliders.forEach((slider) => {
    const category = slider.dataset.category;
    const valueEl = form.querySelector(`.ny-rating-value[data-value-for="${category}"]`);
    slider.addEventListener("input", () => {
      touched.add(category);
      valueEl.textContent = slider.value;
      valueEl.classList.remove("text-ink/40");
      valueEl.classList.add("text-accent");
      scheduleAutosave();
    });
  });

  function prefillFromServer() {
    fetch("/api/profile", { credentials: "same-origin" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.ok) return;
        if (data.zeekrModel && !form.zeekrModel.value) form.zeekrModel.value = data.zeekrModel;
        if (data.zip) form.zip.value = data.zip;
        sliders.forEach((slider) => {
          const category = slider.dataset.category;
          const saved = data.ratings && data.ratings[category];
          if (saved === undefined) return;
          slider.value = saved;
          touched.add(category);
          const valueEl = form.querySelector(`.ny-rating-value[data-value-for="${category}"]`);
          valueEl.textContent = saved;
          valueEl.classList.remove("text-ink/40");
          valueEl.classList.add("text-accent");
        });
      })
      .catch(() => {
        // Ingen tidigare profil att förifylla från – inget krasch
      });
  }

  prefillFromServer();

  function collectPayload() {
    const ratings = {};
    sliders.forEach((slider) => {
      const category = slider.dataset.category;
      if (touched.has(category)) ratings[category] = Number(slider.value);
    });

    return {
      zeekrModel: form.zeekrModel.value.trim(),
      zip: form.zip.value.trim(),
      ratings,
    };
  }

  let autosaveTimer = null;
  function scheduleAutosave() {
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(() => {
      fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(collectPayload()),
      }).catch(() => {
        // Tyst bakgrundssparning – fel visas inte, "Speichern" ger ett sista försök
      });
    }, 800);
  }

  form.zeekrModel.addEventListener("input", scheduleAutosave);
  form.zip.addEventListener("input", scheduleAutosave);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    clearTimeout(autosaveTimer);

    submitBtn.disabled = true;
    fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(collectPayload()),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (ok && data.ok) {
          window.location.href = nextUrl;
          return;
        }
        errorEl.textContent = nyDict()["profile.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      })
      .catch(() => {
        errorEl.textContent = nyDict()["profile.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      });
  });

  const deleteBtn = document.getElementById("ny-profile-delete-btn");
  const deleteErrorEl = document.getElementById("ny-profile-delete-error");
  if (deleteBtn) {
    deleteBtn.addEventListener("click", () => {
      if (!window.confirm(nyDict()["profile.deleteConfirm"])) return;

      deleteBtn.disabled = true;
      deleteErrorEl.hidden = true;
      fetch("/api/account/delete", { method: "POST", credentials: "same-origin" })
        .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
        .then(({ ok, data }) => {
          if (ok && data.ok) {
            window.location.href = "start-ny.html";
            return;
          }
          deleteErrorEl.textContent = nyDict()["profile.deleteError"];
          deleteErrorEl.hidden = false;
          deleteBtn.disabled = false;
        })
        .catch(() => {
          deleteErrorEl.textContent = nyDict()["profile.deleteError"];
          deleteErrorEl.hidden = false;
          deleteBtn.disabled = false;
        });
    });
  }
})();
