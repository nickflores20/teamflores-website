// Under or beside a state dropdown: "We guessed Nevada. Change." (Change moves focus to the dropdown), and the standard note if the state is
// not one of Nick's. Nothing here ever blocks the form.
import { OFFICER } from '../config/site';
import { nickWorkStateCodes } from '../content/states';
import { nameOf } from './StateOptions';

export function GuessLine({ guess, selectId }) {
  if (!guess) return null;
  const focus = () => { const el = document.getElementById(selectId); if (el) el.focus(); };
  return (
    <span className="n-guess" role="status">
      We guessed {nameOf(guess)}. <button type="button" className="n-guess__change" onClick={focus}>Change</button>
    </span>
  );
}

export function NickNotice({ value }) {
  if (!value || nickWorkStateCodes().includes(value)) return null;
  return (
    <p className="n-notice" role="status">
      Nick is not licensed in that state. <a className="n-link" href={OFFICER.phoneHref}>Call us</a> and we will point you to the right person. You can still continue.
    </p>
  );
}
