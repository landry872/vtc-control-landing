import { links } from "../links.js";
import { Fragment } from "react";

export function Hero({
  enterHero,
  hasVideo,
  heroVideo,
  noVideo,
  notPlaying,
  pausedCls,
  playLabel,
  playing,
  slideLabel,
  slides,
  t,
  togglePlay,
}) {
  return (
    <>
      <div id="top" className="rd-intro">
        <div className="rd-intro-stage">
          <div className="rd-cars" aria-hidden="true" onClick={enterHero}>
            {/* photo box = the photo at its "cover" size */}
            <div className="rd-photo-box">
              <img
                className="rd-photo"
                src="./assets/1c558a235c733ba834d87b48cdf71a50.jpg"
                fetchPriority="high"
                alt=""
              />
            </div>
          </div>
          <header className={`rd-hero-layer ${pausedCls}`}>
            <div
              className="rd-bg"
              aria-hidden="true"
              style={{ position: "absolute", inset: "0" }}
            >
              {hasVideo && (
                <>
                  <video
                    className="rd-video"
                    src={heroVideo}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="./assets/7e57af77c8d9b2cd7308bde0e0a55fd1.webp"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  ></video>
                </>
              )}
              {noVideo && (
                <>
                  {slides.map((sl, index) => (
                    <Fragment key={index}>
                      {sl.on && (
                        <>
                          <div
                            className="rd-slide"
                            style={{
                              position: "absolute",
                              inset: "0",
                              overflow: "hidden",
                            }}
                          >
                            <img
                              className="rd-kbs"
                              src={sl.src}
                              alt=""
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                objectPosition: sl.pos,
                                transformOrigin: sl.origin,
                                "--s": sl.s,
                              }}
                            />
                          </div>
                        </>
                      )}
                    </Fragment>
                  ))}
                </>
              )}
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
                <p
                  className="rd-lead"
                  style={{
                    margin: "0",
                    maxWidth: "680px",
                    fontSize: "18px",
                    lineHeight: "28px",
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
                      href={links.demo}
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
                      {t.ctaDemo}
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
                      href={links.trial}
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
                      {t.ctaTrial}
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
                      style={{
                        fontSize: "20px",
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
