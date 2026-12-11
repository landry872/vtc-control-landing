const PROCESS_DISTANCE = 1200;
const QUOTE_FADE = 0.18;
const clamp = (value) => Math.max(0, Math.min(1, value));

export function createLandingMotion(page, { update }) {
  const intro = page.querySelector(".rd-intro");
  const process = page.querySelector(".rd-proc-sec");
  const processTrack = process.parentElement;
  const processVisual = process.querySelector("#process-visual");
  const testimonials = page.querySelector(".rd-testimonials");
  const testimonialStage = testimonials.querySelector(".rd-testimonials-stage");
  const quotes = [...testimonials.querySelectorAll(".rd-testimonial")].map((card) => ({
    card,
    quote: card.querySelector(".rd-testimonial-quote"),
  }));
  const footer = page.querySelector(".rd-footer");
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const testimonialDesktop = window.matchMedia("(min-width: 768px)");
  const desktopMenu = window.matchMedia("(min-width: 1101px)");
  const fits = [...page.querySelectorAll(".rd-fit")];
  const root = document.documentElement;
  let processTop = 0;
  let heroActive = false;
  let handleAnimation = 0;
  let activeProcessStep = -1;
  let navSolid;
  let navHidden = false;
  let previousScrollY = Math.max(0, window.scrollY);

  const reveal = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("fm-in");
        reveal.unobserve(target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
  );

  function resize() {
    root.classList.toggle("rd-live", !media.matches);
    const mode = media.matches ? "still" : testimonialDesktop.matches ? "pinned" : "flow";
    if (testimonials.dataset.mode !== mode) {
      testimonials.dataset.mode = mode;
      for (const { card } of quotes) card.removeAttribute("aria-hidden");
    }
    const processHeight = process.offsetHeight;
    const pinProcess = desktopMenu.matches && !media.matches;
    processTop = Math.min(0, window.innerHeight - processHeight);
    process.style.top = pinProcess ? processTop + "px" : "";
    processTrack.style.height = pinProcess ? processHeight + PROCESS_DISTANCE + "px" : "";
    for (const element of fits) {
      element.style.transform = `scale(${element.parentElement.clientWidth / Number(element.dataset.fw)})`;
    }
  }

  function paintProcess(selected, progress) {
    for (let index = 0; index < 2; index++) {
      process.style.setProperty("--pl" + index, clamp(progress - index));
    }
    if (activeProcessStep !== selected) {
      activeProcessStep = selected;
      update("proc", selected);
    }
  }

  function paintTestimonials() {
    const bounds = testimonials.getBoundingClientRect();
    const viewport = window.innerHeight;
    if (testimonials.dataset.mode === "pinned") {
      const distance = Math.max(1, bounds.height - testimonialStage.offsetHeight);
      const position = clamp(-bounds.top / distance) * quotes.length;
      const active = Math.min(quotes.length - 1, Math.floor(position + QUOTE_FADE / 2));
      quotes.forEach(({ card, quote }, index) => {
        const beforeLast = index < quotes.length - 1;
        const elapsed = position - index;
        const reveal = clamp(elapsed / (beforeLast ? 1 - QUOTE_FADE : 1));
        const fadeIn = index === 0 ? 1 : clamp((elapsed + QUOTE_FADE) / QUOTE_FADE);
        const fadeOut = beforeLast ? clamp((1 - elapsed) / QUOTE_FADE) : 1;
        card.style.setProperty("--quote-opacity", Math.min(fadeIn, fadeOut));
        card.style.setProperty("--quote-read", Math.ceil(reveal * quote.childElementCount));
        card.style.setProperty("--quote-progress", reveal);
        if (index === active) card.removeAttribute("aria-hidden");
        else card.setAttribute("aria-hidden", "true");
      });
      return;
    }
    quotes.forEach(({ card, quote }) => {
      const box = quote.getBoundingClientRect();
      const progress = clamp((viewport * 0.9 - box.top) / (box.height + viewport * 0.18));
      card.style.setProperty("--quote-read", Math.ceil(progress * quote.childElementCount));
    });
  }

  function paint() {
    handleAnimation = 0;
    const introBounds = intro.getBoundingClientRect();
    const active =
      introBounds.bottom > introBounds.height * 0.35 &&
      document.visibilityState === "visible";
    if (active !== heroActive) {
      heroActive = active;
      update("heroActive", active);
    }
    const solid = introBounds.bottom < 88;
    if (solid !== navSolid) {
      navSolid = solid;
      update("navSolid", solid);
    }

    const scrollY = Math.max(0, Math.min(window.scrollY, root.scrollHeight - window.innerHeight));
    const insideHero = introBounds.bottom > 0;
    if (insideHero || scrollY !== previousScrollY) {
      const hidden = !insideHero && scrollY > previousScrollY;
      if (hidden !== navHidden) {
        navHidden = hidden;
        update("navHidden", hidden);
      }
      previousScrollY = scrollY;
    }

    if (media.matches) return;

    if (desktopMenu.matches) {
      const trackTop = processTrack.getBoundingClientRect().top;
      const processProgress = clamp((processTop - trackTop) / PROCESS_DISTANCE) * 3;
      paintProcess(Math.min(2, Math.floor(processProgress)), processProgress);
    }

    paintTestimonials();
  }

  function schedulePaint() {
    if (!handleAnimation) handleAnimation = requestAnimationFrame(paint);
  }

  const layout = new ResizeObserver(() => {
    resize();
    schedulePaint();
  });

  function resizeAndPaint() {
    resize();
    schedulePaint();
  }

  function onMotionPreference() {
    update("playing", !media.matches);
    resizeAndPaint();
  }

  function closeDesktopMenu(event) {
    if (event.matches) update("menu", false);
    resizeAndPaint();
  }

  function followPointer(event) {
    const box = footer.getBoundingClientRect();
    footer.style.setProperty("--mx", event.clientX - box.left + "px");
    footer.style.setProperty("--my", event.clientY - box.top + "px");
  }

  root.classList.add("fm-ready");
  page
    .querySelectorAll("[data-rv]")
    .forEach((element) => reveal.observe(element));
  layout.observe(process);
  layout.observe(testimonialStage);
  window.addEventListener("scroll", schedulePaint, { passive: true });
  window.addEventListener("resize", resizeAndPaint);
  document.addEventListener("visibilitychange", schedulePaint);
  footer.addEventListener("pointermove", followPointer);
  media.addEventListener("change", onMotionPreference);
  desktopMenu.addEventListener("change", closeDesktopMenu);
  resize();
  paint();

  // Restore direct section links once the sticky sections have their final height.
  if (location.hash) {
    const section = document.getElementById(location.hash.slice(1));
    if (section) section.scrollIntoView();
  }

  return {
    pickProcess(index) {
      if (media.matches || !desktopMenu.matches) {
        paintProcess(index, index);
        if (!desktopMenu.matches) {
          requestAnimationFrame(() => processVisual.scrollIntoView({
            block: "nearest",
            behavior: media.matches ? "instant" : "smooth",
          }));
        }
        return;
      }
      window.scrollTo({
        top:
          window.scrollY +
          processTrack.getBoundingClientRect().top -
          processTop +
          (PROCESS_DISTANCE * (index + 0.5)) / 3,
        behavior: "smooth",
      });
    },
    destroy() {
      cancelAnimationFrame(handleAnimation);
      reveal.disconnect();
      layout.disconnect();
      root.classList.remove("fm-ready", "rd-live");
      window.removeEventListener("scroll", schedulePaint);
      window.removeEventListener("resize", resizeAndPaint);
      document.removeEventListener("visibilitychange", schedulePaint);
      footer.removeEventListener("pointermove", followPointer);
      media.removeEventListener("change", onMotionPreference);
      desktopMenu.removeEventListener("change", closeDesktopMenu);
    },
  };
}
