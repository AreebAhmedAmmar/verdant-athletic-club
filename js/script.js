/* ==========================================================================
   VERDANT ATHLETIC CLUB — External JavaScript Engine
   CS-181L Semester Project | Vanilla ES6 (Zero Console Errors Across All Pages)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initThemeToggle();
  initDynamicGreetingAndYear();
  initBackToTop();
  initTrainerModal();
  initProgramFilter();
  initBmiCalculator();
  initScheduleFilter();
  initGalleryLightbox();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. DARK / LIGHT THEME TOGGLE (Persisted via localStorage)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const storageKey = "verdant-theme";

  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  function updateToggleIcon() {
    if (!toggleBtn) return;
    const isLight = htmlEl.getAttribute("data-theme") === "light";
    toggleBtn.innerHTML = isLight
      ? '<i class="bi bi-moon-stars-fill" aria-hidden="true"></i>'
      : '<i class="bi bi-sun-fill" aria-hidden="true"></i>';
    toggleBtn.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );
    toggleBtn.setAttribute(
      "title",
      isLight ? "Switch to Dark Mode" : "Switch to Light Mode"
    );
  }

  updateToggleIcon();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      const currentTheme = htmlEl.getAttribute("data-theme");
      const nextTheme = currentTheme === "light" ? "dark" : "light";
      htmlEl.setAttribute("data-theme", nextTheme);
      localStorage.setItem(storageKey, nextTheme);
      updateToggleIcon();
    });
  }
}

/* --------------------------------------------------------------------------
   2. TIME-OF-DAY GREETING (Home) & CURRENT FOOTER YEAR (All Pages)
   -------------------------------------------------------------------------- */
function initDynamicGreetingAndYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const greetingEl = document.getElementById("timeGreeting");
  if (greetingEl) {
    const hour = new Date().getHours();
    let greetingText = "Good evening — Evening sessions open until 23:00";

    if (hour >= 5 && hour < 12) {
      greetingText = "Good morning — Early performance floor is open";
    } else if (hour >= 12 && hour < 17) {
      greetingText = "Good afternoon — Midday mobility & strength in session";
    }

    greetingEl.textContent = greetingText;
  }
}

/* --------------------------------------------------------------------------
   3. BACK-TO-TOP FLOATING BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backBtn = document.getElementById("backToTop");
  if (!backBtn) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backBtn.classList.add("is-visible");
    } else {
      backBtn.classList.remove("is-visible");
    }
  });

  backBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* --------------------------------------------------------------------------
   4. TRAINER PROFILE MODAL POPULATOR (about.html)
   -------------------------------------------------------------------------- */
function initTrainerModal() {
  const trainerButtons = document.querySelectorAll(".trainer-profile-btn");
  const modalEl = document.getElementById("trainerModal");
  if (!trainerButtons.length || !modalEl) return;

  const modalName = document.getElementById("trainerModalName");
  const modalRole = document.getElementById("trainerModalRole");
  const modalImg = document.getElementById("trainerModalImg");
  const modalCert = document.getElementById("trainerModalCert");
  const modalHours = document.getElementById("trainerModalHours");
  const modalBio = document.getElementById("trainerModalBio");

  trainerButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (modalName) modalName.textContent = btn.dataset.name || "";
      if (modalRole) modalRole.textContent = btn.dataset.role || "";
      if (modalImg) {
        modalImg.src = btn.dataset.img || "";
        modalImg.alt = (btn.dataset.name || "Coach") + " portrait";
      }
      if (modalCert) modalCert.textContent = btn.dataset.cert || "";
      if (modalHours) modalHours.textContent = btn.dataset.hours || "";
      if (modalBio) modalBio.textContent = btn.dataset.bio || "";
    });
  });
}

/* --------------------------------------------------------------------------
   5. PROGRAM CATEGORY FILTER (services.html)
   -------------------------------------------------------------------------- */
function initProgramFilter() {
  const filterButtons = document.querySelectorAll(".program-filter-btn");
  const programItems = document.querySelectorAll(".program-item");
  const countLabel = document.getElementById("programCount");

  if (!filterButtons.length || !programItems.length) return;

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      let visibleCount = 0;
      programItems.forEach(function (item) {
        const itemCategory = item.dataset.category;
        if (selectedCategory === "all" || itemCategory === selectedCategory) {
          item.classList.remove("d-none");
          visibleCount += 1;
        } else {
          item.classList.add("d-none");
        }
      });

      if (countLabel) {
        countLabel.textContent =
          "Showing " + visibleCount + " of " + programItems.length + " programs";
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. INTERACTIVE BMI & TRAINING ZONE CALCULATOR (services.html)
   -------------------------------------------------------------------------- */
function initBmiCalculator() {
  const bmiForm = document.getElementById("bmiForm");
  if (!bmiForm) return;

  const heightInput = document.getElementById("bmiHeight");
  const weightInput = document.getElementById("bmiWeight");
  const errorBox = document.getElementById("bmiError");
  const resultBox = document.getElementById("bmiResultBox");
  const scoreEl = document.getElementById("bmiScore");
  const categoryEl = document.getElementById("bmiCategory");
  const recommendationEl = document.getElementById("bmiRecommendation");
  const meterFill = document.getElementById("bmiMeterFill");

  bmiForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const heightCm = parseFloat(heightInput.value);
    const weightKg = parseFloat(weightInput.value);

    if (
      isNaN(heightCm) ||
      isNaN(weightKg) ||
      heightCm < 100 ||
      heightCm > 250 ||
      weightKg < 30 ||
      weightKg > 250
    ) {
      if (errorBox) {
        errorBox.textContent =
          "Please enter a valid height (100–250 cm) and weight (30–250 kg).";
        errorBox.classList.remove("d-none");
      }
      if (resultBox) resultBox.classList.add("d-none");
      return;
    }

    if (errorBox) errorBox.classList.add("d-none");

    const heightM = heightCm / 100;
    const bmiValue = weightKg / (heightM * heightM);
    const bmiRounded = bmiValue.toFixed(1);

    let category = "";
    let recommendation = "";
    let fillPercent = 50;

    if (bmiValue < 18.5) {
      category = "Lean / Underweight Zone";
      recommendation =
        "Recommended track: Strength Architecture + Athletic Nutrition Lab to build lean muscular capacity.";
      fillPercent = 20;
    } else if (bmiValue < 25) {
      category = "Optimal Athletic Zone";
      recommendation =
        "Recommended track: Performance Tier — combine Strength Architecture with Metabolic HIIT and Contrast Recovery.";
      fillPercent = 52;
    } else if (bmiValue < 30) {
      category = "Power / Conditioning Focus";
      recommendation =
        "Recommended track: Metabolic HIIT + Mobility & Flow 3x weekly paired with coached body recomposition.";
      fillPercent = 76;
    } else {
      category = "Guided Conditioning Foundation";
      recommendation =
        "Recommended track: 1-on-1 Performance Coaching + Low-Impact Mobility & Metabolic Conditioning.";
      fillPercent = 94;
    }

    if (scoreEl) scoreEl.textContent = bmiRounded;
    if (categoryEl) categoryEl.textContent = category;
    if (recommendationEl) recommendationEl.textContent = recommendation;
    if (meterFill) meterFill.style.width = fillPercent + "%";
    if (resultBox) resultBox.classList.remove("d-none");
  });
}

/* --------------------------------------------------------------------------
   7. WEEKLY CLASS SCHEDULE FILTER (schedule.html)
   -------------------------------------------------------------------------- */
function initScheduleFilter() {
  const dayButtons = document.querySelectorAll(".day-filter-btn");
  const intensitySelect = document.getElementById("intensityFilter");
  const rows = document.querySelectorAll(".schedule-row");
  const emptyRow = document.getElementById("scheduleEmptyRow");
  const matchCountEl = document.getElementById("scheduleMatchCount");

  if (!rows.length) return;

  let activeDay = "all";

  function applyScheduleFilters() {
    const selectedIntensity = intensitySelect ? intensitySelect.value : "all";
    let visibleCount = 0;

    rows.forEach(function (row) {
      const rowDay = row.dataset.day;
      const rowIntensity = row.dataset.intensity;

      const dayMatches = activeDay === "all" || rowDay === activeDay;
      const intensityMatches =
        selectedIntensity === "all" || rowIntensity === selectedIntensity;

      if (dayMatches && intensityMatches) {
        row.classList.remove("d-none");
        visibleCount += 1;
      } else {
        row.classList.add("d-none");
      }
    });

    if (emptyRow) {
      if (visibleCount === 0) {
        emptyRow.classList.remove("d-none");
      } else {
        emptyRow.classList.add("d-none");
      }
    }

    if (matchCountEl) {
      matchCountEl.textContent = visibleCount + " sessions matched";
    }
  }

  dayButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeDay = btn.dataset.day || "all";
      dayButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      applyScheduleFilters();
    });
  });

  if (intensitySelect) {
    intensitySelect.addEventListener("change", applyScheduleFilters);
  }
}

/* --------------------------------------------------------------------------
   8. CLUB SPACES IMAGE LIGHTBOX (schedule.html)
   -------------------------------------------------------------------------- */
function initGalleryLightbox() {
  const tiles = document.querySelectorAll(".gallery-tile");
  const modalImg = document.getElementById("lightboxImage");
  const modalTitle = document.getElementById("lightboxTitle");
  const modalZone = document.getElementById("lightboxZone");
  const modalDesc = document.getElementById("lightboxDesc");

  if (!tiles.length || !modalImg) return;

  tiles.forEach(function (tile) {
    tile.addEventListener("click", function () {
      const imgSrc = tile.dataset.img || "";
      const title = tile.dataset.title || "Verdant Space";
      const zone = tile.dataset.zone || "";
      const desc = tile.dataset.desc || "";

      modalImg.src = imgSrc;
      modalImg.alt = title;
      if (modalTitle) modalTitle.textContent = title;
      if (modalZone) modalZone.textContent = zone;
      if (modalDesc) modalDesc.textContent = desc;
    });
  });
}

/* --------------------------------------------------------------------------
   9. CONTACT & TRIAL BOOKING FORM VALIDATION (contact.html)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const subjectSelect = document.getElementById("subject");
  const visitDateInput = document.getElementById("visitDate");
  const messageInput = document.getElementById("message");
  const charCountEl = document.getElementById("charCount");
  const feedbackBox = document.getElementById("formFeedback");

  // Live Character Counter for Message
  if (messageInput && charCountEl) {
    messageInput.addEventListener("input", function () {
      const length = messageInput.value.trim().length;
      charCountEl.textContent = length + " / 300 characters (min 10)";
      if (length >= 10) {
        charCountEl.classList.add("counter-ok");
      } else {
        charCountEl.classList.remove("counter-ok");
      }
    });
  }

  function setFieldState(inputEl, isValid, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (isValid) {
      inputEl.classList.remove("is-invalid");
      inputEl.classList.add("is-valid");
      if (errorEl) errorEl.textContent = "";
    } else {
      inputEl.classList.remove("is-valid");
      inputEl.classList.add("is-invalid");
      if (errorEl) errorEl.textContent = message;
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameVal = fullNameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const subjectVal = subjectSelect.value;
    const messageVal = messageInput.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRegex = /^[+]?[0-9\s-]{7,18}$/;

    let isFormValid = true;

    if (nameVal.length < 2) {
      setFieldState(
        fullNameInput,
        false,
        "fullNameError",
        "Please enter your full name (at least 2 characters)."
      );
      isFormValid = false;
    } else {
      setFieldState(fullNameInput, true, "fullNameError", "");
    }

    if (!emailRegex.test(emailVal)) {
      setFieldState(
        emailInput,
        false,
        "emailError",
        "Please enter a valid email address (e.g., name@example.com)."
      );
      isFormValid = false;
    } else {
      setFieldState(emailInput, true, "emailError", "");
    }

    if (!phoneRegex.test(phoneVal)) {
      setFieldState(
        phoneInput,
        false,
        "phoneError",
        "Please enter a valid phone number (7–18 digits)."
      );
      isFormValid = false;
    } else {
      setFieldState(phoneInput, true, "phoneError", "");
    }

    if (subjectVal === "") {
      setFieldState(
        subjectSelect,
        false,
        "subjectError",
        "Please select an inquiry or program interest."
      );
      isFormValid = false;
    } else {
      setFieldState(subjectSelect, true, "subjectError", "");
    }

    if (messageVal.length < 10) {
      setFieldState(
        messageInput,
        false,
        "messageError",
        "Your message must be at least 10 characters long."
      );
      isFormValid = false;
    } else {
      setFieldState(messageInput, true, "messageError", "");
    }

    if (!isFormValid) {
      if (feedbackBox) {
        feedbackBox.className = "alert alert-verdant-error mt-3";
        feedbackBox.innerHTML =
          '<i class="bi bi-exclamation-triangle-fill me-2 text-danger"></i>' +
          "<strong>Please review the highlighted fields</strong> before submitting your request.";
        feedbackBox.classList.remove("d-none");
      }
      return;
    }

    const chosenDate =
      visitDateInput && visitDateInput.value
        ? " for " + visitDateInput.value
        : "";

    if (feedbackBox) {
      feedbackBox.className = "alert alert-verdant-success mt-3";
      feedbackBox.innerHTML =
        '<i class="bi bi-check-circle-fill me-2 text-accent"></i>' +
        "<strong>Thank you, " +
        escapeHtml(nameVal) +
        "!</strong> Your request regarding <em>" +
        escapeHtml(subjectVal) +
        "</em>" +
        escapeHtml(chosenDate) +
        " has been received. Our concierge team will reach out shortly.";
      feedbackBox.classList.remove("d-none");
    }

    form.reset();
    [fullNameInput, emailInput, phoneInput, subjectSelect, messageInput].forEach(
      function (el) {
        el.classList.remove("is-valid", "is-invalid");
      }
    );
    if (charCountEl) {
      charCountEl.textContent = "0 / 300 characters (min 10)";
      charCountEl.classList.remove("counter-ok");
    }
  });
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
