import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Field } from './AuthShared.jsx';
import '../../styles/select-field.css';

const TYPEAHEAD_RESET_MS = 600;

/* Themed dropdown. Browsers draw the native <select> list themselves (blue highlight),
   so this uses a button + listbox instead. Focus stays on the button while it is open. */
export default function SelectField({ id, label, icon, value, onChange, options, placeholder, error, className }) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const typed = useRef({ text: '', time: 0 });

  const listId = `${id}-list`;
  const optionId = (index) => `${id}-option-${index}`;

  useEffect(() => {
    if (open) listRef.current?.children[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  function openList() {
    triggerRef.current?.focus(); // Safari does not focus buttons on click
    setActiveIndex(Math.max(0, options.indexOf(value)));
    setOpen(true);
  }

  function choose(index) {
    onChange(options[index]);
    setOpen(false);
  }

  /* Typing letters jumps to the first option that starts with them. */
  function typeahead(key) {
    const now = Date.now();
    const previous = now - typed.current.time < TYPEAHEAD_RESET_MS ? typed.current.text : '';
    const text = previous + key.toLowerCase();
    typed.current = { text, time: now };
    const match = options.findIndex((option) => option.toLowerCase().startsWith(text));
    if (!open) openList();
    if (match >= 0) setActiveIndex(match);
  }

  function handleKeyDown(event) {
    const { key } = event;
    if (event.ctrlKey || event.metaKey) return;

    if (key.length === 1 && key !== ' ') {
      typeahead(key);
      return;
    }
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        event.preventDefault();
        openList();
      }
      return;
    }

    const last = options.length - 1;
    const actions = {
      ArrowDown: () => setActiveIndex((i) => Math.min(i + 1, last)),
      ArrowUp: () => setActiveIndex((i) => Math.max(i - 1, 0)),
      Home: () => setActiveIndex(0),
      End: () => setActiveIndex(last),
      Enter: () => choose(activeIndex),
      ' ': () => choose(activeIndex),
      Escape: () => setOpen(false),
    };
    if (actions[key]) {
      event.preventDefault();
      actions[key]();
    }
  }

  return (
    <Field id={id} label={label} icon={icon} error={error} className={className}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        className={`select-trigger${value ? '' : ' is-placeholder'}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(activeIndex) : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        onBlur={() => setOpen(false)}
      >
        <span>{value || placeholder}</span>
      </button>
      <ChevronDown className="select-chevron" size={18} aria-hidden="true" />

      {open && (
        <ul ref={listRef} id={listId} className="select-list" role="listbox" aria-label={label}
          onMouseDown={(event) => event.preventDefault() /* keep focus on the button */}
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={optionId(index)}
              role="option"
              aria-selected={option === value}
              className={`select-option${index === activeIndex ? ' is-active' : ''}`}
              onMouseMove={() => setActiveIndex(index)}
              onClick={() => choose(index)}
            >
              <span>{option}</span>
              {option === value && <Check size={18} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </Field>
  );
}
