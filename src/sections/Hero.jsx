import { ButtonArrow } from "../components.jsx";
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

function HeroBackdrop({ slide, initial, running, onProgress, onAdvance }) {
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
      video.play().catch((error) => {
        if (!cancelled && error.name !== "AbortError") setVideoFailed(true);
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
    <div className="rd-slide" data-initial={initial || undefined}>
      {videoSrc ? (
        <video
          ref={videoRef}
          className="rd-video"
          src={videoSrc}
          poster={slide.src}
          style={{ objectPosition: slide.pos }}
          muted
          playsInline
          preload="metadata"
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
  goContact,
  goProcess,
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
  const hasChangedSlide = useRef(false);
  useLayoutEffect(() => {
    if (activeSlideIndex !== 0) hasChangedSlide.current = true;
  }, [activeSlideIndex]);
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
          <div className={`rd-hero-layer ${pausedCls}`} ref={hero}>
            <div
              className="rd-bg"
              aria-hidden="true"
              style={{ position: "absolute", inset: "0" }}
            >
              <HeroBackdrop
                key={activeSlideIndex}
                slide={slides[activeSlideIndex]}
                initial={activeSlideIndex === 0 && !hasChangedSlide.current}
                running={reelPlaying}
                onProgress={updateProgress}
                onAdvance={advance}
              />
            </div>
            <div className="rd-hero-overlay" aria-hidden="true" />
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
                  <span className="rd-lead" style={leadTypography}>
                    {slideLabel}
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
          </div>
          <header className="rd-section rd-hero-message">
            <div className="rd-wrap rd-hero-message-copy">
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
              <h1 className="rd-h1">{t.h1a}{t.h1c}</h1>
              <p className="rd-lead rd-hero-subtitle">{t.heroSub}</p>
              <div className="rd-hero-actions">
                <a href={links.contact} onClick={goContact} className="rd-btn rd-btn-y">
                  {t.ctaContact}<ButtonArrow />
                </a>
                <a
                  href="#process"
                  className="rd-btn rd-btn-link"
                  onClick={(event) => {
                    event.preventDefault();
                    goProcess();
                  }}
                >
                  {t.heroProcess}<ButtonArrow />
                </a>
              </div>
            </div>
          </header>
        </div>
      </div>
    </>
  );
}
