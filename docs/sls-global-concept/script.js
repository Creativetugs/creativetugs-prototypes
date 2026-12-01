const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

function initHero() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const slides = [...hero.querySelectorAll(".hero-slide")];
  const dots = [...hero.querySelectorAll(".hero-dots button")];
  const bar = hero.querySelector(".hero-progress span");
  const pauseBtn = hero.querySelector("[data-hero='pause']");
  let index = 0;
  let timer = 0;
  let paused = reducedMotion;

  function render(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const on = i === index;
      slide.classList.toggle("is-active", on);
      slide.toggleAttribute("inert", !on);
    });
    dots.forEach((dot, i) => {
      const on = i === index;
      dot.classList.toggle("is-active", on);
      dot.setAttribute("aria-selected", String(on));
    });
    if (bar) {
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    }
  }

  function stop() {
    window.clearInterval(timer);
    timer = 0;
  }

  function play() {
    stop();
    if (paused) return;
    timer = window.setInterval(() => render(index + 1), 7000);
  }

  function setPaused(next) {
    paused = next;
    hero.classList.toggle("is-paused", paused);
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    }
    play();
  }

  hero.querySelector("[data-hero='prev']").addEventListener("click", () => {
    render(index - 1);
    play();
  });
  hero.querySelector("[data-hero='next']").addEventListener("click", () => {
    render(index + 1);
    play();
  });
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      render(i);
      play();
    });
  });
  pauseBtn?.addEventListener("click", () => setPaused(!paused));

  hero.addEventListener("mouseenter", () => {
    stop();
    hero.classList.add("is-held");
  });
  hero.addEventListener("mouseleave", () => {
    hero.classList.remove("is-held");
    render(index);
    play();
  });
  hero.addEventListener("focusin", stop);
  hero.addEventListener("focusout", (event) => {
    if (!hero.contains(event.relatedTarget)) play();
  });

  let startX = 0;
  hero.addEventListener("pointerdown", (event) => {
    if (event.target.closest("a, button")) return;
    startX = event.clientX;
  });
  hero.addEventListener("pointerup", (event) => {
    if (!startX || event.target.closest("a, button")) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 48) {
      render(index + (delta < 0 ? 1 : -1));
      play();
    }
    startX = 0;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else play();
  });

  if (paused) setPaused(true);
  else play();
}

function initScroller(id) {
  const viewport = document.getElementById(`${id}-scroller`);
  const buttons = [...document.querySelectorAll(`[data-scroll='${id}']`)];
  if (!viewport || !buttons.length) return;

  const step = () => {
    const card = viewport.querySelector("article");
    return (card?.getBoundingClientRect().width || 360) + 18;
  };

  function update() {
    const max = viewport.scrollWidth - viewport.clientWidth - 2;
    buttons.forEach((button) => {
      const dir = Number(button.dataset.dir);
      button.disabled = dir < 0 ? viewport.scrollLeft <= 8 : viewport.scrollLeft >= max - 6;
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      viewport.scrollBy({ left: step() * Number(button.dataset.dir), behavior: "smooth" });
    });
  });
  viewport.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);

  let drag = null;
  viewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" || event.target.closest("a, button")) return;
    drag = { x: event.clientX, left: viewport.scrollLeft, moved: false };
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const delta = event.clientX - drag.x;
    if (Math.abs(delta) > 4) drag.moved = true;
    if (drag.moved) {
      viewport.classList.add("is-dragging");
      viewport.scrollLeft = drag.left - delta;
    }
  });
  function endDrag() {
    if (!drag) return;
    drag = null;
    viewport.classList.remove("is-dragging");
  }
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);
  update();
}

function initSteps() {
  const root = document.querySelector(".approach");
  if (!root) return;
  const steps = [...root.querySelectorAll(".step")];
  const tabs = [...root.querySelectorAll(".step-tabs button")];
  let index = 0;

  function render(next) {
    index = (next + steps.length) % steps.length;
    steps.forEach((step, i) => {
      const on = i === index;
      step.classList.toggle("is-active", on);
      step.toggleAttribute("inert", !on);
    });
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", String(on));
    });
  }

  root.querySelector("[data-step='-1']").addEventListener("click", () => render(index - 1));
  root.querySelector("[data-step='1']").addEventListener("click", () => render(index + 1));
  tabs.forEach((tab, i) => tab.addEventListener("click", () => render(i)));
}

initHero();
initScroller("solutions");
initScroller("insights");
initSteps();
