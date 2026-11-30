// The state dropdown options, in one order everywhere: Nick's states, then the other SunnyHill states, then all the rest.
import { COMPANY } from '../config/site';
import { nickStateCodes, companyOnlyStateCodes, temporaryStateCodes } from '../content/states';
import { US_STATES as MAP_STATES } from '../content/us-state-names.generated';

export const nameOf = (code) => (MAP_STATES.find((s) => s.code === code) || {}).name || '';
export const isStateCode = (code) => MAP_STATES.some((s) => s.code === code);

export default function StateOptions() {
  const nick = nickStateCodes();
  const others = companyOnlyStateCodes();
  const temp = temporaryStateCodes().filter((c) => !nick.includes(c));
  return (
    <>
      <option value="">Choose a state</option>
      {nick.length > 0 && (
        <optgroup label="Nick Flores is licensed in">
          {nick.map((c) => <option key={`n-${c}`} value={c}>{nameOf(c)}</option>)}
        </optgroup>
      )}
      {temp.length > 0 && (
        <optgroup label="Nick Flores, Temporary Authority">
          {temp.map((c) => <option key={`t-${c}`} value={c}>{nameOf(c)}</option>)}
        </optgroup>
      )}
      {others.length > 0 && (
        <optgroup label={`${COMPANY.name} is also licensed in`}>
          {others.map((c) => <option key={`c-${c}`} value={c}>{nameOf(c)}</option>)}
        </optgroup>
      )}
      <optgroup label={nick.length + others.length ? 'All other states' : 'All states'}>
        {MAP_STATES.filter((s) => !nick.includes(s.code) && !temp.includes(s.code) && !others.includes(s.code)).map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}
      </optgroup>
    </>
  );
}
