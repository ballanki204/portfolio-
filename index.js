// Init animations
AOS.init({ duration: 700, once: true });

// Smooth scroll for same-page links
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (href.length > 1) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Fake form handler (static) — replace with real backend or form service
function handleForm(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  alert(
    "Thanks " +
      (f.get("name") || "friend") +
      " — your message was send to the team!"
  );
  e.target.reset();
  return false;
}

// Expose for html inline form
window.handleForm = handleForm;
