import { useId, useState } from "react";

export function ButtonArrow() {
  return (
    <span className="rd-arrow" aria-hidden="true">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </span>
  );
}

export function CarouselChevron({ className, label, onClick, previous = false }) {
  return (
    <button
      className={`rd-tcar-btn ${previous ? "" : "rd-tcar-btn-on"} ${className}`}
      type="button"
      onClick={onClick}
      aria-label={label}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={previous ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
      </svg>
    </button>
  );
}

export function CheckItem({ label, onDark }) {
  return (
    <div className={onDark ? "rd-check rd-check-dark" : "rd-check"}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m20 6-9 9-5-5" />
      </svg>
      <span>{label}</span>
    </div>
  );
}

export function AccordionItem({ question, answer, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const answerId = useId();
  return (
    <div className="rd-faq-item" data-open={open}>
      <button
        type="button"
        className="rd-faq-question vtc-int"
        aria-expanded={open}
        aria-controls={answerId}
        onClick={() => setOpen(!open)}
      >
        <span>{question}</span>
        <span className="rd-faq-chevron">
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
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>
      <div
        id={answerId}
        hidden={!open}
        className={open ? "rd-faq-answer vtc-anim-accordion" : "rd-faq-answer"}
      >
        {answer}
      </div>
    </div>
  );
}
