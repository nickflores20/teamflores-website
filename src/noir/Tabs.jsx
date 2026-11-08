// Accessible tabs: Left and Right (or Up and Down) arrows move between tabs, Home and End jump, Tab moves into the panel.
// Every panel is in the HTML (hidden ones use the hidden attribute), so the content is readable without scripting.
import { useRef, useState } from 'react';

export default function Tabs({ id, label, tabs }) {
  const [i, setI] = useState(0);
  const refs = useRef([]);
  const go = (n) => {
    const next = (n + tabs.length) % tabs.length;
    setI(next);
    if (refs.current[next]) refs.current[next].focus();
  };
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); go(i + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(i - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(tabs.length - 1); }
  };
  return (
    <div className="n-tabs">
      <div className="n-tabs__list" role="tablist" aria-label={label}>
        {tabs.map((t, k) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[k] = el; }}
            type="button"
            role="tab"
            id={`${id}-tab-${t.id}`}
            aria-selected={i === k}
            aria-controls={`${id}-panel-${t.id}`}
            tabIndex={i === k ? 0 : -1}
            className="n-tabs__tab"
            onClick={() => setI(k)}
            onKeyDown={onKey}
          >{t.label}</button>
        ))}
      </div>
      {tabs.map((t, k) => (
        <div key={t.id} role="tabpanel" id={`${id}-panel-${t.id}`} aria-labelledby={`${id}-tab-${t.id}`} className="n-tabs__panel" hidden={i !== k} tabIndex={0}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
