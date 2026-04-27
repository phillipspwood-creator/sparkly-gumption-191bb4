// Render exercise sections from data.js, plus minor UI behavior.

(function () {
  const escape = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));

  function cardHTML(item, dayLabel) {
    const cuesHTML = item.cues.map(c => `<li>${escape(c)}</li>`).join("");
    const numTag = `Exercise ${String(item.num).padStart(2, "0")}`;
    return `
      <article class="card">
        <div class="card__media">
          <img src="images/${escape(item.file)}" alt="${escape(item.name)} demonstration" loading="lazy" />
          <div class="card__specs">
            <div class="card__spec card__spec--sets">Sets × Reps<strong>${escape(item.sets)}</strong></div>
            <div class="card__spec card__spec--rest">Rest<strong>${escape(item.rest)}</strong></div>
          </div>
        </div>
        <div class="card__body">
          <div class="card__num">${escape(numTag)} <span>${escape(dayLabel)}</span></div>
          <h3>${escape(item.name)}</h3>
          <p class="card__focus">${escape(item.focus)}</p>
          <div class="card__why"><strong>Why for pectus</strong>${escape(item.why)}</div>
          <div class="card__cues-head">Form cues</div>
          <ul class="card__cues">${cuesHTML}</ul>
        </div>
      </article>
    `;
  }

  function bannerHTML(section) {
    const labelTop = section.id === "posture" ? "Daily routine" : "Workout";
    const isPosture = section.id === "posture";
    const num = isPosture
      ? `<span style="font-size:.7em">10</span><span style="font-size:1em;letter-spacing:-.04em"> min</span>`
      : `Day ${escape(section.id)}`;
    return `
      <div class="day-banner">
        <div class="day-banner__inner">
          <div>
            <div class="day-banner__label">${escape(labelTop)}</div>
            <h2 class="day-banner__num">${num}</h2>
            <p class="day-banner__title">${escape(section.title)}</p>
          </div>
          <div class="day-banner__count">
            <strong>${section.count}</strong> ${section.count === 1 ? "exercise" : "exercises"} · ${escape(section.sub)}
          </div>
        </div>
      </div>
    `;
  }

  function renderDays() {
    const data = window.PECTUS_DATA || [];
    for (const section of data) {
      const el = document.querySelector(`.section--day[data-day="${section.id}"]`);
      if (!el) continue;
      const cardsHTML = section.items.map(item => cardHTML(item, section.label)).join("");
      el.innerHTML = `
        ${bannerHTML(section)}
        <div class="cards">${cardsHTML}</div>
      `;
    }
  }

  function setupReveal() {
    const els = document.querySelectorAll(".section, .card, .pillar, .schedule, .timeline li, .rules__col, .note");
    if (!("IntersectionObserver" in window)) {
      els.forEach(e => e.classList.add("is-in"));
      return;
    }
    els.forEach(e => e.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    els.forEach(e => io.observe(e));
  }

  function setupNav() {
    const btn = document.getElementById("navMenu");
    const links = document.querySelector(".nav__links");
    if (!btn || !links) return;
    btn.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  function init() {
    renderDays();
    setupNav();
    requestAnimationFrame(setupReveal);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
