// Suggests a state in a dropdown. The guess is used only if nothing is chosen yet, and never after the visitor has touched the field.
// `pick` is what the field's change handler calls first (it records that the visitor chose). `guess` is the suggested code while it is
// still showing, so the field can say "We guessed Nevada. Change."
import { useCallback, useEffect, useRef, useState } from 'react';
import { guessRegion } from './geo';
import { isStateCode } from '../noir/StateOptions';

export function useGeoState(value, setValue) {
  const [guess, setGuess] = useState('');
  const touched = useRef(false);
  const current = useRef(value);
  useEffect(() => { current.current = value; }, [value]);
  useEffect(() => {
    let live = true;
    guessRegion().then((code) => {
      if (!live || !code || !isStateCode(code) || touched.current || current.current) return;
      setValue(code);
      setGuess(code);
    });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once after mount
  }, []);
  const pick = useCallback(() => { touched.current = true; setGuess(''); }, []);
  return { guess, pick };
}
