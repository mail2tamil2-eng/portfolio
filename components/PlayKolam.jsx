'use client';
import { useEffect, useRef, useState } from 'react';
import { buildKolam } from '../lib/kolam';

const SIZES = [3, 4, 5, 6, 7];

/** The playful moment: tap to draw a new kolam with a different dot grid. */
export default function PlayKolam() {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const [threads, setThreads] = useState(0);
  useEffect(() => { if (ref.current) setThreads(buildKolam(ref.current, SIZES[i])); }, [i]);
  const n = SIZES[i];
  return (
    <button type="button" className="play-kolam" onClick={() => setI((i + 1) % SIZES.length)}
      aria-label={`Draw a new kolam. Now showing ${n} by ${n} dots.`}>
      <svg ref={ref} className="kolam" aria-hidden="true" />
      <span>{n}×{n} dots · {threads} {threads === 1 ? 'thread' : 'threads'} · tap to draw another</span>
    </button>
  );
}
