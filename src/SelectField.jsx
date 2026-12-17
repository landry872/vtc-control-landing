import { useEffect, useId, useRef, useState } from "react";
import { CheckIcon, ChevronDown } from "./components.jsx";

const cleanSearch = (text) => text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[’']/g, " ");

function Flag({ code, lazy }) {
  return <img className="rd-select-flag" src={`https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.3.2/flags/4x3/${code}.svg`} alt="" width="20" height="15" loading={lazy ? "lazy" : undefined} />;
}

export function SelectField({ name, label, options, value, onChange, placeholder, searchLabel, emptyLabel, priorityCount = 0, triggerRef, invalid }) {
  const id = useId();
  const root = useRef(null);
  const fallbackTrigger = useRef(null);
  const trigger = triggerRef ?? fallbackTrigger;
  const search = useRef(null);
  const list = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const selection = options.find((option) => option.value === value);
  const queryText = cleanSearch(query.trim());
  const dialQuery = query.trim().replace(/[\s()+-]/g, "");
  const visibleOptions = queryText
    ? options.filter((option) => cleanSearch(option.label).includes(queryText) || (dialQuery && option.detail?.includes(dialQuery)))
    : options;
  const activeId = visibleOptions[active] ? `${id}-${active}` : undefined;

  useEffect(() => {
    if (!open) return;
    (search.current ?? list.current)?.focus({ preventScroll: true });
    function dismiss(event) {
      if (!root.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    if (!open || !activeId) return;
    const option = document.getElementById(activeId);
    const viewport = list.current;
    const row = option.getBoundingClientRect();
    const bounds = viewport.getBoundingClientRect();
    if (row.bottom > bounds.bottom) viewport.scrollTop += row.bottom - bounds.bottom;
    if (row.top < bounds.top) viewport.scrollTop -= bounds.top - row.top;
  }, [open, activeId, query]);

  function show() {
    setQuery("");
    setActive(Math.max(0, options.indexOf(selection)));
    setOpen(true);
  }

  function choose(option) {
    if (!option) return;
    onChange(option.value);
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
  }

  function onKeyDown(event) {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        show();
      }
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      trigger.current.focus({ preventScroll: true });
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const last = Math.max(0, visibleOptions.length - 1);
      setActive((index) => Math.max(0, Math.min(last, index + (event.key === "ArrowDown" ? 1 : -1))));
    } else if (event.target === list.current && (event.key === "Home" || event.key === "End")) {
      event.preventDefault();
      setActive(event.key === "Home" ? 0 : Math.max(0, visibleOptions.length - 1));
    } else if (event.key === "Enter" || (event.key === " " && event.target === list.current)) {
      event.preventDefault();
      choose(visibleOptions[active]);
    }
  }

  return (
    <div ref={root} className="rd-select" onKeyDown={onKeyDown} onBlur={(event) => {
      if (event.relatedTarget && !root.current.contains(event.relatedTarget)) setOpen(false);
    }}>
      {name && <input name={name} type="hidden" value={selection?.detail ?? selection?.value ?? ""} />}
      <button
        ref={trigger}
        type="button"
        className="rd-select-trigger"
        aria-label={`${label} : ${selection?.flag ? `${selection.label} ${selection.detail}` : selection?.label ?? placeholder}`}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? id : undefined}
        aria-invalid={invalid || undefined}
        data-placeholder={!selection || undefined}
        onClick={open ? () => setOpen(false) : show}
      >
        {selection?.flag && <Flag code={selection.flag} />}
        <span>{selection?.detail ?? selection?.label ?? placeholder}</span>
        <span className="rd-select-chevron"><ChevronDown /></span>
      </button>
      {open && (
        <div className="rd-select-popup">
          {searchLabel && (
            <input ref={search} type="search" role="combobox" autoComplete="off" aria-label={searchLabel}
              placeholder={searchLabel} aria-autocomplete="list" aria-expanded="true" aria-controls={id}
              aria-activedescendant={activeId} value={query} onChange={(event) => {
                setQuery(event.currentTarget.value);
                setActive(0);
              }} />
          )}
          <div ref={list} id={id} tabIndex={searchLabel ? undefined : -1} role="listbox" aria-label={label}
            aria-activedescendant={searchLabel ? undefined : activeId} className="rd-select-options">
            {visibleOptions.map((option, index) => (
              <div key={option.value} id={`${id}-${index}`} role="option" aria-selected={option.value === value}
                data-current={active === index || undefined} data-divider={!queryText && priorityCount > 0 && index === priorityCount || undefined}
                onPointerDown={(event) => {
                  if (event.pointerType === "mouse") event.preventDefault();
                }} onClick={() => choose(option)}>
                {option.flag && <Flag code={option.flag} lazy />}
                <span>{option.label}</span>
                {(option.detail || option.hint) && <span className="rd-select-detail">{option.detail ?? option.hint}</span>}
                {option.value === value && <CheckIcon />}
              </div>
            ))}
            {!visibleOptions.length && <p role="status">{emptyLabel}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
