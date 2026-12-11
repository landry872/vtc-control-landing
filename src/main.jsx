import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { createLandingMotion } from "./motion.js";
import { getLandingData } from "./landingData.js";
import { Navigation } from "./sections/Navigation.jsx";
import { Hero } from "./sections/Hero.jsx";
import { Partners } from "./sections/Partners.jsx";
import { Constat } from "./sections/Constat.jsx";
import { Features } from "./sections/Features.jsx";
import { UseCases } from "./sections/UseCases.jsx";
import { Testimonials } from "./sections/Testimonials.jsx";
import { Process } from "./sections/Process.jsx";
import { Pricing } from "./sections/Pricing.jsx";
import { Faq } from "./sections/Faq.jsx";
import { Contact } from "./sections/Contact.jsx";
import { Footer } from "./sections/Footer.jsx";
import "./landing.css";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const initialState = {
  menu: false,
  navSolid: false,
  navHidden: false,
  period: 0,
  steps: [0, 0, 0, 0],
  proc: 0,
  playing: !reducedMotion.matches,
  heroActive: false,
  lang: "fr",
  slide: 0,
  pAll: false,
};

function fitSectionHeadings(headings) {
  const range = document.createRange();

  for (const heading of headings) {
    heading.removeAttribute("data-title-fitted");

    const availableWidth = heading.clientWidth;
    let size = Number.parseFloat(getComputedStyle(heading).fontSize);
    range.selectNodeContents(heading);
    let textWidth = range.getBoundingClientRect().width;

    while (textWidth > availableWidth && size > 1 && availableWidth > 0) {
      size = Math.max(1, Math.floor((size * (availableWidth - 1)) / textWidth));
      heading.style.setProperty("--rd-title-fit", `${size}px`);
      heading.setAttribute("data-title-fitted", "");
      textWidth = range.getBoundingClientRect().width;
    }
  }
}

function Landing() {
  const [state, setState] = useState(initialState);
  const [contactPreset, setContactPreset] = useState(null);
  const page = useRef(null);
  const motion = useRef(null);
  const set = (patch) => setState((previous) => ({ ...previous, ...patch }));
  const nextSlide = useCallback((index, count) => {
    setState((previous) =>
      previous.slide === index &&
      previous.playing &&
      previous.heroActive &&
      !previous.menu
        ? { ...previous, slide: (index + 1) % count }
        : previous,
    );
  }, []);

  useLayoutEffect(() => {
    const headings = page.current.querySelectorAll("h2:not(.rd-constat-title, .rd-proc-title, .rd-features-title, .rd-audience-title, .rd-testimonials-title, #contact-title)");
    const fit = () => fitSectionHeadings(headings);
    let active = true;

    fit();
    document.fonts.ready.then(() => {
      if (active) fit();
    });
    window.addEventListener("resize", fit);

    return () => {
      active = false;
      window.removeEventListener("resize", fit);
    };
  }, [state.lang]);

  useLayoutEffect(() => {
    motion.current = createLandingMotion(page.current, {
      update: (key, value) =>
        setState((previous) =>
          previous[key] === value ? previous : { ...previous, [key]: value },
        ),
    });
    return () => motion.current.destroy();
  }, []);

  useEffect(() => {
    if (!state.menu) return;
    const menu = page.current.querySelector(".rd-mobile-menu");
    const opener = page.current.querySelector(".rd-nav-burger");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.querySelector("button").focus();
    function handleMenuKey(event) {
      if (event.key === "Escape")
        setState((previous) => ({ ...previous, menu: false }));
      if (event.key !== "Tab") return;
      const items = [...menu.querySelectorAll("button, a[href]")];
      const first = items[0];
      const last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    menu.addEventListener("keydown", handleMenuKey);
    return () => {
      menu.removeEventListener("keydown", handleMenuKey);
      document.body.style.overflow = previousOverflow;
      if (document.activeElement === document.body)
        opener.focus({ preventScroll: true });
    };
  }, [state.menu]);

  const data = getLandingData(state, set, {
    navigate: (id) => {
      set({ menu: false });
      history.replaceState(null, "", "#" + id);
      requestAnimationFrame(() => {
        const section = document.getElementById(id);
        if (state.menu) section.focus({ preventScroll: true });
        section.scrollIntoView({
          behavior: reducedMotion.matches ? "instant" : "smooth",
        });
      });
    },
    pickProcess: (step) => motion.current.pickProcess(step),
    prefillContact: (message) => setContactPreset({ message }),
    nextSlide,
    togglePlay: () => set({ playing: !state.playing }),
  });

  const { siteTitle, siteDescription } = data.t;
  useEffect(() => {
    document.documentElement.lang = state.lang;
    document.title = siteTitle;
    document.querySelector('meta[name="description"]').content = siteDescription;
    document.querySelector('meta[property="og:title"]').content = `${siteTitle}.`;
    document.querySelector('meta[property="og:description"]').content = siteDescription;
  }, [state.lang, siteTitle, siteDescription]);

  return (
    <div className="rd" ref={page}>
      <Navigation {...data} />
      <main inert={state.menu || undefined}>
        <Hero {...data} />
        <Partners title={data.t.partnersTitle} />
        <Constat t={data.t} />
        <Process {...data} />
        <Features {...data} />
        <UseCases t={data.t} goContact={data.goContact} goTarifs={data.goTarifs} />
        <Testimonials {...data} />
        <Pricing {...data} />
        <Faq {...data} />
        <Contact t={data.t} preset={contactPreset} />
      </main>
      <div inert={state.menu || undefined}>
        <Footer {...data} />
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Landing />);
