// A small, still U.S. map with one state highlighted (the state pages). It reuses the map drawing (UsMapSvg) as its own chunk, loaded only in the
// browser, so the box keeps the map's shape from the first paint and nothing shifts.
import { lazy, Suspense } from 'react';
import { useMounted } from './Noir';
import { stateName, isTemporary } from '../content/states';

const UsMapSvg = lazy(() => import('./UsMapSvg'));

export default function MiniMap({ code }) {
  const ready = useMounted();
  return (
    <div className="n-minimap">
      {ready && (
        <Suspense fallback={null}>
          <UsMapSvg groups={{ [code]: isTemporary(code) ? 'temporary' : 'nick' }} decorative label={`Map of the United States with ${stateName(code)} highlighted`} />
        </Suspense>
      )}
    </div>
  );
}
