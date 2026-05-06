const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

document.querySelectorAll(".contact-form").forEach((form) => {
  const status = form.querySelector(".form-status");
  const accessKey = form.querySelector('input[name="access_key"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!accessKey || accessKey.value.includes("PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE")) {
      status.textContent = document.documentElement.lang === "ar"
        ? "النموذج جاهز، لكنه يحتاج إلى مفتاح Web3Forms للتفعيل."
        : "The form is ready, but it needs a Web3Forms access key to be activated.";
      status.className = "form-status is-error";
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    status.textContent = document.documentElement.lang === "ar" ? "جار إرسال الرسالة..." : "Sending message...";
    status.className = "form-status";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed");
      }

      form.reset();
      status.textContent = document.documentElement.lang === "ar"
        ? "تم إرسال رسالتك بنجاح."
        : "Your message has been sent successfully.";
      status.className = "form-status is-success";
    } catch {
      status.textContent = document.documentElement.lang === "ar"
        ? "تعذر إرسال الرسالة. يرجى المحاولة لاحقا أو التواصل عبر واتساب."
        : "Could not send the message. Please try again later or use WhatsApp.";
      status.className = "form-status is-error";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  });
});

if (window.lucide) {
  window.lucide.createIcons();
}
