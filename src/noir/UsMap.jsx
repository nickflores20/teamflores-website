// U.S. license map. Dark = Nick Flores is licensed. Dotted outline = Nick, Temporary Authority (Utah). Hatched = only SunnyHill Financial is
// licensed. Gray = neither.
// Which states are lit comes only from src/content/states.js (owner-confirmed in mock mode, verified: true otherwise).
// The drawing (UsMapSvg) is a separate chunk that loads when the map is near the screen. The sentence, the legend, the status line
// and the plain lists are in the page itself, so nothing depends on the drawing.
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { US_STATES } from '../content/us-state-names.generated';
import { nickStateCodes, companyOnlyStateCodes, temporaryStateCodes, temporaryText, stateName } from '../content/states';
import { STATE_INFO, STATE_ORDER, stateLink } from '../content/state-info';
import { NMLS_CONSUMER_ACCESS, OFFICER, COMPANY } from '../config/site';

const UsMapSvg = lazy(() => import('./UsMapSvg'));

function Key({ kind, children }) {
  return (
    <li className="n-usmap__key">
      <svg width="26" height="16" viewBox="0 0 26 16" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="n-hatch-key" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="7" height="7" fill="#E3F1D9" />
            <line x1="0" y1="0" x2="0" y2="7" stroke="#1E771E" strokeWidth="2.2" />
          </pattern>
        </defs>
        {kind === 'temporary'
          ? <rect className="n-usmap__keyta" x="1" y="1" width="24" height="14" rx="3" />
          : <rect width="26" height="16" rx="3" fill={kind === 'nick' ? '#1E771E' : 'url(#n-hatch-key)'} stroke="#1E771E" strokeWidth="1" />}
      </svg>
      <span>{children}</span>
    </li>
  );
}

export default function UsMap({ compact = false }) {
  const [active, setActive] = useState(null);
  const [picked, setPicked] = useState(null);
  const panel = useRef(null);
  const [near, setNear] = useState(() => typeof window !== 'undefined' && !('IntersectionObserver' in window));
  const box = useRef(null);
  // The map ripples and breathes only while the ambient manager lets it (on screen, not paused, not reduced motion, not a phone).
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '600px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const nick = nickStateCodes();
  const coOnly = companyOnlyStateCodes();
  const temp = temporaryStateCodes().filter((c) => !nick.includes(c));
  const groups = Object.fromEntries(US_STATES.map((s) => [s.code, nick.includes(s.code) ? 'nick' : temp.includes(s.code) ? 'temporary' : coOnly.includes(s.code) ? 'company' : 'none']));
  const ordered = [...STATE_ORDER.filter((c) => nick.includes(c)), ...nick.filter((c) => !STATE_ORDER.includes(c))];
  const info = active
    ? groups[active.code] === 'nick'
      ? `${active.name}: Nick Flores is licensed here. ${COMPANY.name} is licensed here.`
      : groups[active.code] === 'temporary'
        ? `${active.name}: ${temporaryText(active.code)}`
        : groups[active.code] === 'company'
        ? `${active.name}: ${COMPANY.name} is licensed here. Nick Flores is not. Call us and we will point you to the right person.`
        : `${active.name}: neither Nick Flores nor ${COMPANY.name} is shown as licensed here.`
    : null;

  useEffect(() => {
    if (!picked) return undefined;
    if (panel.current) panel.current.focus();
    const esc = (e) => { if (e.key === 'Escape') { setPicked(null); const el = box.current && box.current.querySelector(`[data-code="${picked.code}"]`); if (el) el.focus(); } };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [picked]);
  const close = () => {
    const code = picked && picked.code;
    setPicked(null);
    const el = code && box.current && box.current.querySelector(`[data-code="${code}"]`);
    if (el) el.focus();
  };
  const pickedGroup = picked ? groups[picked.code] : null;
  const pickedInfo = picked ? STATE_INFO[picked.code] : null;
  const detail = !picked ? null : (
    <div className="n-usmap__panel" ref={panel} tabIndex={-1} role="dialog" aria-modal="false" aria-label={`${picked.name} details`}>
      <div className="n-usmap__panelhead">
        <h3>{picked.name}</h3>
        <button type="button" className="n-usmap__close" onClick={close}>Close</button>
      </div>
      <p>
        {pickedGroup === 'nick'
          ? `Nick Flores is licensed in ${picked.name}. ${COMPANY.name} is licensed here too.`
          : pickedGroup === 'temporary'
            ? temporaryText(picked.code)
            : pickedGroup === 'company'
            ? `${COMPANY.name} is licensed in ${picked.name}. Nick Flores is not. Call us and we will point you to the right person.`
            : `Neither Nick Flores nor ${COMPANY.name} is shown as licensed in ${picked.name}.`}
      </p>
      <p className="n-usmap__panellinks">
        {(pickedGroup === 'nick' || pickedGroup === 'temporary') && stateLink(picked.code) && <Link className="n-link" to={stateLink(picked.code)}>Home loans in {picked.name}</Link>}
        {pickedInfo && pickedInfo.agency && <a className="n-link" href={pickedInfo.agency.url} target="_blank" rel="noopener noreferrer">{pickedInfo.agency.name}</a>}
        {pickedGroup !== 'nick' && <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>}
      </p>
    </div>
  );

  const lists = (
    <div className="n-usmap__list">
      {nick.length > 0 ? (
        <>
          <h3>Nick Flores is licensed in</h3>
          <ul className="n-usmap__names">
            {ordered.map((c) => <li key={c}>{STATE_INFO[c] ? <Link className="n-link" to={stateLink(c)}>{stateName(c)}</Link> : stateName(c)}</li>)}
          </ul>
          {temp.length > 0 && (
            <>
              <h3>Nick Flores operates under Temporary Authority in</h3>
              <ul className="n-usmap__names">
                {temp.map((c) => <li key={c}>{STATE_INFO[c] ? <Link className="n-link" to={stateLink(c)}>{stateName(c)}</Link> : stateName(c)}</li>)}
              </ul>
              {temp.map((c) => <p key={c} className="n-usmap__ta">{temporaryText(c)}</p>)}
            </>
          )}
          <h3>{COMPANY.name} is also licensed in</h3>
          <ul className="n-usmap__names">{coOnly.map((c) => <li key={c}>{stateName(c)}</li>)}</ul>
        </>
      ) : (
        <>
          <h3>Licensed states</h3>
          <p>No state is listed yet. A state is shaded and listed here only after its license has been checked on NMLS Consumer Access.</p>
        </>
      )}
      <p>
        Check current licenses on <a className="n-link" href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">NMLS Consumer Access</a>
        {' '}(Nick: NMLS #{OFFICER.nmls}. {COMPANY.name}: NMLS #{COMPANY.nmls}).
        {compact && <> <Link className="n-link" to="/where-we-lend">Where we lend</Link>.</>}
      </p>
    </div>
  );

  return (
    <div className={`n-usmap${compact ? ' is-compact' : ''}`}>
      <p className="n-usmap__rule">
        A loan officer must be licensed in the state where the home is. Nick lends only in the states shaded solid green
        {temp.length > 0 ? <>, and in {temp.map(stateName).join(' and ')} under Temporary Authority (the dotted outline).</> : '.'}
      </p>
      <ul className="n-usmap__legend" aria-label="Map legend">
        <Key kind="nick">Nick Flores is licensed</Key>
        {temp.length > 0 && <Key kind="temporary">Temporary Authority</Key>}
        <Key kind="company">{COMPANY.name} is licensed</Key>
      </ul>
      {/* The map and its panel side by side on wide screens (the panel stays in view); on phones the panel is a bottom sheet. */}
      <div className="n-usmap__stage">
        <div>
          <div className="n-usmap__map" ref={box}>
            {near && <Suspense fallback={null}><UsMapSvg groups={groups} onInfo={setActive} onPick={setPicked} /></Suspense>}
          </div>
          <p className="n-usmap__info" aria-live="polite">{info || 'Hover over or move to a state to see its status. Click or press Enter for details.'}</p>
        </div>
        <div className="n-usmap__side">
          {detail || <p className="n-usmap__hint">Pick a state on the map to see who is licensed there, its state page and its housing agency.</p>}
        </div>
      </div>
      {compact ? null : lists}
    </div>
  );
}
