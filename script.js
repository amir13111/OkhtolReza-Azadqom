// منوی موبایل
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });
}

// شمارنده آمار صفحه اصلی
const counters = document.querySelectorAll("[data-count]");
if (counters.length) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target, target = Number(el.dataset.count);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 45));
      const timer = setInterval(() => {
        current = Math.min(target, current + step);
        el.textContent = current.toLocaleString("fa-IR");
        if (current >= target) clearInterval(timer);
      }, 28);
      observer.unobserve(el);
    });
  }, { threshold: .4 });
  counters.forEach(el => observer.observe(el));
}

// فیلتر خبرها
const filterButtons = document.querySelectorAll(".filter-btn");
const newsCards = document.querySelectorAll("[data-category]");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.filter;
  newsCards.forEach(card => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
  });
}));

// فرم تماس نمایشی؛ برای ارسال واقعی باید به بک‌اند متصل شود.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const feedback = document.getElementById("formFeedback");
    feedback.textContent = "پیام شما در نسخه نمایشی ثبت نمی‌شود. برای دریافت پیام‌ها، فرم را به بک‌اند یا سرویس فرم متصل کنید.";
    feedback.classList.add("visible");
    contactForm.reset();
  });
}