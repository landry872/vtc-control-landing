import { links } from "../links.js";
import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const stillDuration = 5000;
const leadTypography = { fontSize: "18px", lineHeight: "28px" };

function HeroBackdrop({ slide, running, onProgress, onAdvance }) {
  const videoRef = useRef(null);
  const elapsed = useRef(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoSrc = videoFailed ? undefined : slide.video;

  useLayoutEffect(() => onProgress(0), [onProgress]);

  useEffect(() => {
    if (!running) return;
    const video = videoRef.current;
    if (videoSrc && video) {
      let cancelled = false;
      video.play().catch(() => {
        if (!cancelled) setVideoFailed(true);
      });
      return () => {
        cancelled = true;
        video.pause();
      };
    }

    let frame;
    const started = performance.now() - elapsed.current;
    const tick = (now) => {
      elapsed.current = Math.min(stillDuration, now - started);
      onProgress(elapsed.current / stillDuration);
      if (elapsed.current === stillDuration) onAdvance();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, videoSrc, onProgress, onAdvance]);

  return (
    <div className="rd-slide">
      {videoSrc ? (
        <video
          ref={videoRef}
          className="rd-video"
          src={videoSrc}
          poster={slide.src}
          style={{ objectPosition: slide.pos }}
          muted
          playsInline
          preload="none"
          onTimeUpdate={({ currentTarget }) => {
            if (
              Number.isFinite(currentTarget.duration) &&
              currentTarget.duration > 0
            ) {
              onProgress(
                Math.min(1, currentTarget.currentTime / currentTarget.duration),
              );
            }
          }}
          onEnded={onAdvance}
          onError={() => setVideoFailed(true)}
        />
      ) : (
        <img
          className="rd-kbs"
          src={slide.src}
          alt=""
          style={{
            objectPosition: slide.pos,
            transformOrigin: slide.origin,
            "--s": slide.s,
          }}
        />
      )}
    </div>
  );
}

export function Hero({
  enterHero,
  activeSlideIndex,
  nextSlide,
  reelPlaying,
  notPlaying,
  pausedCls,
  playLabel,
  playing,
  slideLabel,
  slides,
  t,
  togglePlay,
}) {
  const hero = useRef(null);
  const updateProgress = useCallback((value) => {
    hero.current?.style.setProperty("--rd-reel-progress", String(value));
  }, []);
  const advance = useCallback(
    () => nextSlide(activeSlideIndex, slides.length),
    [nextSlide, activeSlideIndex, slides.length],
  );

  return (
    <>
      <div id="top" className="rd-intro">
        <div className="rd-intro-stage">
          <div className="rd-cars" aria-hidden="true" onClick={enterHero}>
            {/* photo box = the photo at its "cover" size */}
            <div className="rd-photo-box">
              <picture>
                <source type="image/webp" srcSet="./assets/hero-road-hd.webp" />
                <img
                  className="rd-photo"
                  src="./assets/1c558a235c733ba834d87b48cdf71a50.jpg"
                  fetchPriority="high"
                  alt=""
                />
              </picture>
              <img
                className="rd-photo-detail"
                src="./assets/hero-windshield-hd.webp"
                decoding="async"
                fetchPriority="low"
                alt=""
              />
            </div>
          </div>
          <header className={`rd-hero-layer ${pausedCls}`} ref={hero}>
            <div
              className="rd-bg"
              aria-hidden="true"
              style={{ position: "absolute", inset: "0" }}
            >
              <HeroBackdrop
                key={activeSlideIndex}
                slide={slides[activeSlideIndex]}
                running={reelPlaying}
                onProgress={updateProgress}
                onAdvance={advance}
              />
            </div>
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "0",
                background:
                  "radial-gradient(70% 60% at 50% 45%, rgba(10, 26, 56, 0.55) 0%, rgba(10, 26, 56, 0.25) 70%), linear-gradient(180deg, rgba(10, 26, 56, 0.7) 0%, rgba(10, 26, 56, 0.15) 30%, rgba(10, 26, 56, 0.2) 60%, rgba(10, 26, 56, 0.9) 100%)",
              }}
            ></div>
            <div className="rd-sheen" aria-hidden="true"></div>
            <div
              className="rd-section rd-hero-inner"
              style={{
                position: "relative",
                zIndex: "2",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                paddingTop: "112px",
                paddingBottom: "150px",
              }}
            >
              <div
                className="rd-wrap rd-hero-copy"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "28px",
                }}
              >
                <div className="rd-hero-heading">
                  <div className="rd-hero-awards">
                    <p className="rd-hero-award">
                      <svg className="rd-award-orange" viewBox="0 0 32 32" aria-hidden="true">
                        <rect width="32" height="32" fill="#F6821F" />
                        <rect
                          x="6.1719"
                          y="23.7466"
                          width="19.6562"
                          height="3.26891"
                          fill="#FFF"
                        />
                      </svg>
                      <span>{t.heroAward}</span>
                    </p>
                    <p className="rd-hero-award">
                      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
                        <filter id="rd-primat-knockout" colorInterpolationFilters="sRGB">
                          <feColorMatrix
                            type="matrix"
                            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -.3333 -.3333 -.3334 1 0"
                          />
                          <feComponentTransfer>
                            <feFuncA type="linear" slope="1.9" />
                          </feComponentTransfer>
                        </filter>
                      </svg>
                      <img className="rd-award-primat" src="/assets/primat.png" alt="" />
                      <span>{t.heroAwardPrimat}</span>
                    </p>
                  </div>
                  <h1
                    className="rd-h1"
                    style={{
                      margin: "0",
                      maxWidth: "1100px",
                      fontWeight: "400",
                      letterSpacing: "-0.045em",
                      color: "#FFFFFF",
                      textShadow: "0 2px 30px rgba(10, 26, 56, 0.35)",
                    }}
                  >
                    {t.h1a}
                    <span style={{ color: "#FACC15" }}>{t.h1c}</span>
                    {"."}
                  </h1>
                </div>
                <p
                  className="rd-lead"
                  style={{
                    margin: "0",
                    maxWidth: "680px",
                    ...leadTypography,
                    color: "#DDE7F7",
                  }}
                >
                  {t.heroSub}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "18px",
                  }}
                >
                  <div
                    className="rd-ctas"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "28px",
                    }}
                  >
                    <a
                      href={links.contact}
                      className="rd-btn rd-btn-y"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        height: "56px",
                        padding: "0 28px",
                        borderRadius: "14px",
                        background: "#FACC15",
                        color: "#111827",
                        fontSize: "16px",
                        fontWeight: "600",
                      }}
                    >
                      {t.ctaContact}
                      <span className="rd-arrow">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14"></path>
                          <path d="m12 5 7 7-7 7"></path>
                        </svg>
                      </span>
                    </a>
                    <a
                      href={links.login}
                      className="rd-btn rd-btn-link"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        height: "56px",
                        color: "#FFFFFF",
                        fontSize: "16px",
                        fontWeight: "600",
                      }}
                    >
                      {t.login}
                      <span className="rd-arrow">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14"></path>
                          <path d="m12 5 7 7-7 7"></path>
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* vehicle types: chapter index with round thumbnails */}
            <div
              className="rd-section rd-chapters"
              style={{
                position: "absolute",
                left: "0",
                right: "0",
                bottom: "30px",
                zIndex: "3",
              }}
            >
              <div
                className="rd-wrap rd-chapters-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                }}
              >
                <div
                  aria-live="polite"
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "14px",
                    color: "#FFFFFF",
                  }}
                >
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: "600",
                      letterSpacing: "0.08em",
                      color: "#FACC15",
                    }}
                  >
                    <span
                      className="rd-lead"
                      style={{
                        ...leadTypography,
                        fontWeight: "500",
                        letterSpacing: "-0.01em",
                        color: "rgb(255, 255, 255)",
                      }}
                    >
                      {slideLabel}
                    </span>
                  </span>
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <div
                    role="group"
                    aria-label={t.reelLabel}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    {slides.map((sl, index) => (
                      <Fragment key={index}>
                        <button
                          type="button"

                          className="rd-thumb"
                          aria-pressed={sl.sel}
                          aria-label={sl.label}
                          title={sl.label}
                          onClick={sl.pick}
                        >
                          <span className="rd-thumb-img">
                            <img
                              src={sl.src}
                              alt=""
                              style={{
                                objectPosition: sl.pos,
                                transformOrigin: sl.origin,
                                "--s": sl.s,
                              }}
                            />
                          </span>
                          <svg
                            className="rd-thumb-ring"
                            viewBox="0 0 60 60"
                            aria-hidden="true"
                          >
                            <circle
                              cx="30"
                              cy="30"
                              r="28"
                              stroke="rgba(255, 255, 255, 0.35)"
                            ></circle>
                            <circle
                              className={`rd-thumb-prog ${sl.progCls}`}
                              cx="30"
                              cy="30"
                              r="28"
                            ></circle>
                          </svg>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="rd-play"
                    onClick={togglePlay}
                    aria-label={playLabel}
                  >
                    {playing && (
                      <>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <rect x="6" y="5" width="4" height="14" rx="1"></rect>
                          <rect
                            x="14"
                            y="5"
                            width="4"
                            height="14"
                            rx="1"
                          ></rect>
                        </svg>
                      </>
                    )}
                    {notPlaying && (
                      <>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            d={
                              "M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"
                            }
                          ></path>
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </header>
          <button
            type="button"
            className="rd-cue"
            onClick={enterHero}
            aria-label={t.scrollCue}
            title={t.scrollCue}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
