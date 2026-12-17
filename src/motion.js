const PROCESS_STEP_DISTANCE = 400;
const clamp = (value) => Math.max(0, Math.min(1, value));

export function createLandingMotion(page, { update }) {
  const intro = page.querySelector(".rd-intro");
  const process = page.querySelector(".rd-proc-sec");
  const processTrack = process.parentElement;
  const processVisual = process.querySelector("#process-visual");
  const processSteps = process.querySelectorAll(".rd-stepper").length;
  const processDistance = PROCESS_STEP_DISTANCE * processSteps;
  const testimonials = page.querySelector(".rd-testimonials");
  const testimonialStage = testimonials.querySelector(".rd-testimonials-stage");
  const portraits = [...testimonials.querySelectorAll(".rd-testimonial-portraits .rd-testimonial-photo")];
  const testimonies = [...testimonials.querySelectorAll(".rd-testimonial")].map((item) => ({
    item,
    detail: item.querySelector(".rd-testimonial-detail"),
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
  let activeTestimonial = -1;
  let testimonialTop = 0;
  let testimonialPhase = 0;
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
      activeTestimonial = -1;
      for (const { detail } of testimonies) detail.removeAttribute("aria-hidden");
    }
    if (mode === "pinned") {
      testimonialTop = parseFloat(getComputedStyle(testimonialStage).top) - parseFloat(getComputedStyle(testimonials).paddingTop);
      const travel = parseFloat(getComputedStyle(testimonials, "::after").height);
      testimonialPhase = travel / Math.max(1, portraits.length - 1);
    }
    const processHeight = process.offsetHeight;
    const pinProcess = desktopMenu.matches && !media.matches;
    processTop = Math.min(0, window.innerHeight - processHeight);
    process.style.top = pinProcess ? processTop + "px" : "";
    processTrack.style.height = pinProcess ? processHeight + processDistance + "px" : "";
    for (const element of fits) {
      element.style.transform = `scale(${element.parentElement.clientWidth / Number(element.dataset.fw)})`;
    }
  }

  function paintProcess(selected, progress) {
    for (let index = 0; index < processSteps - 1; index++) {
      process.style.setProperty("--pl" + index, clamp(progress - index));
    }
    if (activeProcessStep !== selected) {
      activeProcessStep = selected;
      update("proc", selected);
    }
  }

  function paintTestimonials() {
    if (testimonials.dataset.mode !== "pinned" || !testimonialPhase) return;

    const { top } = testimonials.getBoundingClientRect();
    const position = Math.max(0, (testimonialTop - top) / testimonialPhase);
    for (let index = 1; index < portraits.length; index++) {
      portraits[index].style.setProperty("--portrait-offset", Math.max(0, index - position));
    }
    const selected = Math.min(portraits.length - 1, Math.round(position));
    if (selected === activeTestimonial) return;
    activeTestimonial = selected;
    testimonies.forEach(({ item, detail }, index) => {
      item.toggleAttribute("data-active", index === selected);
      if (index === selected) detail.removeAttribute("aria-hidden");
      else detail.setAttribute("aria-hidden", "true");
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
      const processProgress = clamp((processTop - trackTop) / processDistance) * processSteps;
      paintProcess(Math.min(processSteps - 1, Math.floor(processProgress)), processProgress);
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
          PROCESS_STEP_DISTANCE * (index + 0.5),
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
