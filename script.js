(function () {
  "use strict";

  var nav = document.getElementById("siteNav");
  var toggle = document.getElementById("navToggle");
  var yearEl = document.getElementById("year");
  var form = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");
  var submitBtn = document.getElementById("submitBtn");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setNavOpen(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNavOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNavOpen(false);
    });
  }

  function getField(id) {
    return document.getElementById(id);
  }

  function getErrorEl(id) {
    return document.getElementById(id + "Error");
  }

  function setInvalid(field, errorEl, message) {
    if (errorEl) errorEl.textContent = message || "";
    if (field) {
      field.setAttribute("aria-invalid", message ? "true" : "false");
    }
  }

  function clearErrors() {
    ["name", "email", "message"].forEach(function (id) {
      var f = getField(id);
      var err = getErrorEl(id);
      setInvalid(f, err, "");
    });
  }

  function validate() {
    clearErrors();
    var ok = true;
    var name = getField("name");
    var email = getField("email");
    var message = getField("message");

    if (name && name.value.trim().length < 2) {
      setInvalid(name, getErrorEl("name"), "이름을 2자 이상 입력해 주세요.");
      ok = false;
    }

    if (email) {
      var v = email.value.trim();
      if (!v) {
        setInvalid(email, getErrorEl("email"), "이메일을 입력해 주세요.");
        ok = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        setInvalid(email, getErrorEl("email"), "올바른 이메일 형식이 아닙니다.");
        ok = false;
      }
    }

    if (message && message.value.trim().length < 10) {
      setInvalid(
        message,
        getErrorEl("message"),
        "메시지를 10자 이상 입력해 주세요."
      );
      ok = false;
    }

    return ok;
  }

  function showFormStatus(type, text) {
    if (!formStatus) return;
    formStatus.hidden = false;
    formStatus.textContent = text;
    formStatus.classList.remove("is-success", "is-error");
    formStatus.classList.add(type === "success" ? "is-success" : "is-error");
  }

  function hideFormStatus() {
    if (!formStatus) return;
    formStatus.hidden = true;
    formStatus.textContent = "";
    formStatus.classList.remove("is-success", "is-error");
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      hideFormStatus();

      if (!validate()) {
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "전송 중…";
      }

      window.setTimeout(function () {
        showFormStatus(
          "success",
          "메시지가 전송되었습니다. (데모: 실제 서버 연동 시 백엔드로 전송하세요.)"
        );
        form.reset();
        clearErrors();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "보내기";
        }
      }, 650);
    });
  }
})();
