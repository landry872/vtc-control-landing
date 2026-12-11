const INTRO_DISTANCE = 300;
const PROCESS_DISTANCE = 1200;
const clamp = (value) => Math.max(0, Math.min(1, value));

function smooth(start, end, progress) {
  const t = clamp((progress - start) / (end - start));
  return t * t * (3 - 2 * t);
}

const photo = {
  width: 2400,
  height: 2626,
  windshield: [
    [952, 1378],
    [980, 1324],
    [1012, 1271],
    [1186, 1265],
    [1362, 1272],
    [1392, 1324],
    [1420, 1378],
    [1186, 1380],
  ],
};

function drawWindshield(stage, cars, photoBox, copyBottom, progress) {
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const portrait = width / height < 0.9;
  const coverScale = Math.max(width / photo.width, height / photo.height);
  const scale = portrait ? Math.max(coverScale, width / 820) : coverScale;
  const left = Math.min(
    0,
    Math.max(width - photo.width * scale, width / 2 - 1186 * scale),
  );
  const transitionTop = Math.min(
    0,
    Math.max(
      height - photo.height * scale,
      height * (portrait ? 0.58 : 0.62) - 1480 * scale,
    ),
  );
  const roof = (portrait ? 1220 : 1120) * scale;
  const roadTop = Math.min(0, Math.max(transitionTop, copyBottom + 22 - roof));
  const top = roadTop + (transitionTop - roadTop) * smooth(0.04, 0.45, progress);
  const focusX = left + 1186 * scale;
  const focusY = top + 1324 * scale;
  const fullZoom = Math.max(
    (1.3 * height) / (110 * scale),
    (1.3 * width) / (350 * scale),
  );
  const zoom = 1 + (fullZoom - 1) * smooth(0, 0.82, progress) ** 2.1;
  const centerProgress = smooth(0, 0.6, progress);
  const centerX = focusX + (width / 2 - focusX) * centerProgress;
  const centerY = focusY + (height / 2 - focusY) * centerProgress;
  const edgeProgress = smooth(0.56, 0.82, progress);
  const edges = [
    [-2, height + 2],
    [-2, height / 2],
    [-2, -2],
    [width / 2, -2],
    [width + 2, -2],
    [width + 2, height / 2],
    [width + 2, height + 2],
    [width / 2, height + 2],
  ];
  const polygon = photo.windshield.map(([x, y], index) => {
    const sceneX = centerX + zoom * (left + x * scale - focusX);
    const sceneY = centerY + zoom * (top + y * scale - focusY);
    const [edgeX, edgeY] = edges[index];
    return `${(sceneX + (edgeX - sceneX) * edgeProgress).toFixed(1)}px ${(sceneY + (edgeY - sceneY) * edgeProgress).toFixed(1)}px`;
  });

  Object.assign(photoBox.style, {
    left: left + "px",
    top: top + "px",
    width: photo.width * scale + "px",
    height: photo.height * scale + "px",
  });
  cars.style.transform = `translate(${centerX - zoom * focusX}px, ${centerY - zoom * focusY}px) scale(${zoom})`;

  // The midpoint supports both black and white text at AA contrast.
  const contrastHandoff = 0.55;
  const skyShade = smooth(0.38, contrastHandoff, progress);
  const sceneShade = smooth(contrastHandoff, 0.82, progress);
  const navy = [10, 26, 56];
  const scrimColor = [99, 118, 151].map((channel, i) =>
    Math.round(255 + (channel - 255) * skyShade + (navy[i] - channel) * sceneShade),
  );
  const scrimOpacity = 0.54 + 0.46 * smooth(0.11, 0.49, progress) - 0.35 * smooth(0.57, 0.92, progress);
  const ink = progress < contrastHandoff
    ? `rgb(${navy.map((channel) => Math.round(channel * (1 - skyShade))).join(" ")})`
    : "#fff";

  const properties = {
    "--clip": progress >= 1 ? "none" : `polygon(${polygon.join(", ")})`,
    "--hl": smooth(0.03, 0.3, progress),
    "--cars-o": 1 - smooth(0.79, 0.89, progress),
    "--cars-v": progress >= 0.89 ? "hidden" : "visible",
    "--windshield-detail": smooth(0.36, 0.57, progress),
    "--tx": smooth(0.62, 0.95, progress),
    "--sh": 1 - smooth(0.12, 0.6, progress),
    "--cue": 1 - smooth(0, 0.1, progress),
    "--bgs": 1 + 0.3 * (1 - smooth(0, 0.95, progress)),
    "--hero-ink": ink,
    "--hero-scrim": `rgb(${scrimColor.join(" ")} / ${scrimOpacity})`,
    "--hero-copy-bottom": copyBottom + "px",
    "--hero-tags-o": 1 - smooth(0.015, 0.17, progress),
    "--hero-tags-v": progress < 0.17 ? "visible" : "hidden",
    "--hero-tag-car-x": left + (portrait ? 1186 : 752) * scale + "px",
    "--hero-tag-car-y": top + (portrait ? 1740 : 1660) * scale + "px",
    "--hero-tag-moto-x": left + 532 * scale + "px",
    "--hero-tag-moto-y": top + 1204 * scale + "px",
    "--hero-tag-van-x": left + 1950 * scale + "px",
    "--hero-tag-van-y": top + 1138 * scale + "px",
  };
  for (const [name, value] of Object.entries(properties))
    stage.style.setProperty(name, value);
}

export function createLandingMotion(page, { update }) {
  const intro = page.querySelector(".rd-intro");
  const stage = intro.querySelector(".rd-intro-stage");
  const cars = stage.querySelector(".rd-cars");
  const photoBox = stage.querySelector(".rd-photo-box");
  const hero = stage.querySelector(".rd-hero-layer");
  const heroMessage = stage.querySelector(".rd-hero-message");
  const cue = stage.querySelector(".rd-cue");
  const process = page.querySelector(".rd-proc-sec");
  const processTrack = process.parentElement;
  const carousel = page.querySelector(".rd-tcar");
  const testimonials = carousel.closest("section");
  const footer = page.querySelector(".rd-footer");
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopMenu = window.matchMedia("(min-width: 1101px)");
  const fits = [...page.querySelectorAll(".rd-fit")];
  const root = document.documentElement;
  let stageSize = [0, 0];
  let processTop = 0;
  let heroActive = false;
  let drawnProgress = -1;
  let handleAnimation = 0;
  let driftProgress = 0;
  let driftOffset = 0;
  let previousAutomaticScroll = null;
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
    const h = Math.max(560, window.innerHeight);
    if (
      stageSize[0] !== window.innerWidth ||
      Math.abs(stageSize[1] - h) > 120
    ) {
      stageSize = [window.innerWidth, h];
    }
    stage.style.height = stageSize[1] + "px";
    intro.style.height =
      stageSize[1] + (media.matches ? 0 : INTRO_DISTANCE) + "px";
    const processHeight = process.offsetHeight;
    processTop = Math.min(0, window.innerHeight - processHeight);
    process.style.top = media.matches ? "" : processTop + "px";
    processTrack.style.height = media.matches
      ? ""
      : processHeight + PROCESS_DISTANCE + "px";
    for (const element of fits) {
      element.style.transform = `scale(${element.parentElement.clientWidth / Number(element.dataset.fw)})`;
    }
    drawnProgress = -1;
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

  function updateHero(progress) {
    if (drawnProgress === progress) return;
    drawnProgress = progress;
    drawWindshield(stage, cars, photoBox, heroMessage.offsetHeight, progress);
    const open = progress > 0.9;
    stage.classList.toggle("rd-intro-done", open);
    hero.inert = !open;
    cue.tabIndex = open ? -1 : 0;
  }

  function rememberCarouselScroll() {
    const max = carousel.scrollWidth - carousel.clientWidth;
    if (
      previousAutomaticScroll !== null &&
      Math.abs(previousAutomaticScroll - carousel.scrollLeft) < 1
    ) {
      previousAutomaticScroll = null;
    } else if (!media.matches) {
      driftOffset = carousel.scrollLeft - driftProgress * max;
    }
  }

  function paint() {
    handleAnimation = 0;
    const introBounds = intro.getBoundingClientRect();
    const progress = media.matches
      ? 1
      : clamp(-introBounds.top / INTRO_DISTANCE);
    updateHero(progress);
    const active =
      progress > 0.9 &&
      introBounds.bottom > stageSize[1] * 0.35 &&
      document.visibilityState === "visible";
    if (active !== heroActive) {
      heroActive = active;
      update("heroActive", active);
    }
    const solid = media.matches ? introBounds.bottom < 88 : progress >= 1;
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

    const trackTop = processTrack.getBoundingClientRect().top;
    const processProgress =
      clamp((processTop - trackTop) / PROCESS_DISTANCE) * 3;
    paintProcess(Math.min(2, Math.floor(processProgress)), processProgress);

    const bounds = testimonials.getBoundingClientRect();
    const viewport = window.innerHeight;
    driftProgress = clamp(
      ((viewport - bounds.top) / (viewport + bounds.height) - 0.2) / 0.55,
    );
    const max = carousel.scrollWidth - carousel.clientWidth;
    const desired = Math.max(
      0,
      Math.min(max, driftProgress * max + driftOffset),
    );
    if (Math.abs(desired - carousel.scrollLeft) > 0.5) {
      carousel.scrollLeft = desired;
      previousAutomaticScroll = carousel.scrollLeft;
    }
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
  layout.observe(carousel);
  layout.observe(heroMessage);
  window.addEventListener("scroll", schedulePaint, { passive: true });
  window.addEventListener("resize", resizeAndPaint);
  document.addEventListener("visibilitychange", schedulePaint);
  carousel.addEventListener("scroll", rememberCarouselScroll, {
    passive: true,
  });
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
    enterHero() {
      window.scrollTo({
        top:
          window.scrollY + intro.getBoundingClientRect().top + INTRO_DISTANCE,
        behavior: "smooth",
      });
    },
    pickProcess(index) {
      if (media.matches) {
        paintProcess(index, index);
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
    moveTestimonials(direction) {
      const step =
        carousel.querySelector(".rd-tcard").getBoundingClientRect().width + 20;
      carousel.scrollBy({
        left: direction * step,
        behavior: media.matches ? "instant" : "smooth",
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
      carousel.removeEventListener("scroll", rememberCarouselScroll);
      footer.removeEventListener("pointermove", followPointer);
      media.removeEventListener("change", onMotionPreference);
      desktopMenu.removeEventListener("change", closeDesktopMenu);
    },
  };
}
