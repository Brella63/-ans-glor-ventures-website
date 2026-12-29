const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");
const quoteForm = document.querySelector("#quote-form");
const confirmPanel = document.querySelector("#confirm-panel");
const summaryList = document.querySelector("#summary-list");
const whatsappSend = document.querySelector("#whatsapp-send");
const emailSend = document.querySelector("#email-send");
const copyRequest = document.querySelector("#copy-request");
const editRequest = document.querySelector("#edit-request");
const copyStatus = document.querySelector("#copy-status");
const serviceSelect = document.querySelector("#service");
const floatWa = document.querySelector(".float-wa");

const WHATSAPP_NUMBER = "233247904237";

const fields = {
  service: {
    el: document.querySelector("#service"),
    error: document.querySelector("#error-service"),
    label: "Service or product",
  },
  details: {
    el: document.querySelector("#details"),
    error: document.querySelector("#error-details"),
    label: "What you need",
  },
  quantity: {
    el: document.querySelector("#quantity"),
    error: document.querySelector("#error-quantity"),
    label: "Quantity / timeline",
  },
  location: {
    el: document.querySelector("#location"),
    error: document.querySelector("#error-location"),
    label: "Delivery location / your town",
  },
  name: {
    el: document.querySelector("#name"),
    error: document.querySelector("#error-name"),
    label: "Name",
  },
  phone: {
    el: document.querySelector("#phone"),
    error: document.querySelector("#error-phone"),
    label: "Phone / WhatsApp",
  },
  email: {
    el: document.querySelector("#email"),
    error: document.querySelector("#error-email"),
    label: "Email",
  },
};

let latestMessage = "";

function setNavOpen(open) {
  siteNav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

navToggle.addEventListener("click", () => {
  setNavOpen(!siteNav.classList.contains("is-open"));
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavOpen(false));
});

document.querySelectorAll("[data-service]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const value = trigger.getAttribute("data-service");
    if (value && serviceSelect) {
      serviceSelect.value = value;
    }
  });
});

function showError(field, message) {
  field.error.hidden = !message;
  field.error.textContent = message || "";
  field.el.setAttribute("aria-invalid", message ? "true" : "false");
}

function digitsOnly(value) {
  return value.replace(/\D/g, "");
}

function isValidPhone(value) {
  const digits = digitsOnly(value);
  if (digits.startsWith("233") && digits.length === 12) return true;
  if (digits.startsWith("0") && digits.length === 10) return true;
  return digits.length >= 9 && digits.length <= 15;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateForm() {
  let valid = true;
  const values = {};

  Object.entries(fields).forEach(([key, field]) => {
    const value = field.el.value.trim();
    values[key] = value;
    showError(field, "");

    if (key === "email") {
      if (value && !isValidEmail(value)) {
        showError(field, "Enter a valid email address, or leave this blank.");
        valid = false;
      }
      return;
    }

    if (!value) {
      showError(field, `${field.label} is required.`);
      valid = false;
      return;
    }

    if (key === "details" && value.length < 8) {
      showError(field, "Please add a little more detail so we can quote accurately.");
      valid = false;
    }

    if (key === "phone" && !isValidPhone(value)) {
      showError(field, "Enter a valid phone or WhatsApp number.");
      valid = false;
    }
  });

  return { valid, values };
}

function buildMessage(values) {
  const lines = [
    "ANS-GLOR VENTURES inquiry",
    `Service or product: ${values.service}`,
    `What I need: ${values.details}`,
    `Quantity / timeline: ${values.quantity}`,
    `Delivery location / town: ${values.location}`,
    `Name: ${values.name}`,
    `Phone / WhatsApp: ${values.phone}`,
  ];

  if (values.email) {
    lines.push(`Email: ${values.email}`);
  }

  return lines.join("\n");
}

function renderSummary(values) {
  const rows = [
    ["Service or product", values.service],
    ["What you need", values.details],
    ["Quantity / timeline", values.quantity],
    ["Delivery location / town", values.location],
    ["Name", values.name],
    ["Phone / WhatsApp", values.phone],
  ];

  if (values.email) {
    rows.push(["Email", values.email]);
  }

  summaryList.replaceChildren();
  rows.forEach(([label, value]) => {
    const wrap = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    wrap.append(dt, dd);
    summaryList.append(wrap);
  });
}

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const { valid, values } = validateForm();
  if (!valid) {
    const firstInvalid = quoteForm.querySelector("[aria-invalid='true']");
    firstInvalid?.focus();
    return;
  }

  latestMessage = buildMessage(values);
  renderSummary(values);
  whatsappSend.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(latestMessage)}`;
  emailSend.href = `mailto:kuebutornyewisdom@gmail.com?subject=${encodeURIComponent("ANS-GLOR VENTURES inquiry")}&body=${encodeURIComponent(latestMessage)}`;
  quoteForm.hidden = true;
  confirmPanel.hidden = false;
  copyStatus.textContent = "";
  copyStatus.classList.remove("is-ok");
  confirmPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

editRequest.addEventListener("click", () => {
  confirmPanel.hidden = true;
  quoteForm.hidden = false;
  copyStatus.textContent = "";
  fields.service.el.focus();
});

copyRequest.addEventListener("click", async () => {
  if (!latestMessage) return;

  try {
    await navigator.clipboard.writeText(latestMessage);
    copyStatus.textContent = "Request copied. You can paste it into WhatsApp, SMS, or email.";
    copyStatus.classList.add("is-ok");
  } catch {
    const helper = document.createElement("textarea");
    helper.value = latestMessage;
    helper.setAttribute("readonly", "");
    helper.style.position = "absolute";
    helper.style.left = "-9999px";
    document.body.append(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    copyStatus.textContent = copied
      ? "Request copied. You can paste it into WhatsApp, SMS, or email."
      : "Copy failed. Please select the summary and copy it manually.";
    copyStatus.classList.toggle("is-ok", copied);
  }
});

Object.values(fields).forEach((field) => {
  const clearIfInvalid = () => {
    if (field.el.getAttribute("aria-invalid") === "true") {
      showError(field, "");
    }
  };
  field.el.addEventListener("input", clearIfInvalid);
  field.el.addEventListener("change", clearIfInvalid);
});

const quoteSection = document.querySelector("#quote");

function updateFloatButton() {
  if (!floatWa || !quoteSection) return;
  const quoteRect = quoteSection.getBoundingClientRect();
  const quoteInView = quoteRect.top < window.innerHeight - 24 && quoteRect.bottom > 96;
  floatWa.classList.toggle("is-hidden", quoteInView);
  floatWa.setAttribute("aria-hidden", quoteInView ? "true" : "false");
  if (quoteInView) {
    floatWa.setAttribute("tabindex", "-1");
  } else {
    floatWa.removeAttribute("tabindex");
  }
}

window.addEventListener("scroll", updateFloatButton, { passive: true });
window.addEventListener("resize", updateFloatButton);
quoteForm.addEventListener("input", updateFloatButton);
quoteForm.addEventListener("submit", () => requestAnimationFrame(updateFloatButton));
editRequest.addEventListener("click", () => requestAnimationFrame(updateFloatButton));
updateFloatButton();
