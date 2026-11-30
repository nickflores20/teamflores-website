// { state, city } once the browser knows it (after load), or null. Only for small, after-load touches on residential pages.
import { useEffect, useState } from 'react';
import { guessGeo } from './geo';
import { isStateCode } from '../noir/StateOptions';

export function useGeo() {
  const [geo, setGeo] = useState(null);
  useEffect(() => {
    let live = true;
    guessGeo().then((g) => { if (live && g.state && isStateCode(g.state)) setGeo(g); });
    return () => { live = false; };
  }, []);
  return geo;
}
