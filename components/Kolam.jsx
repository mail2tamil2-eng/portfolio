'use client';
import { useEffect, useRef } from 'react';
import { buildKolam } from '../lib/kolam';

/** Hero kolam: draws itself on load. Hover a dot to light its thread. */
export default function Kolam({ size = 5, label = 'A kolam pattern: one line drawn around a grid of dots' }) {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) buildKolam(ref.current, size); }, [size]);
  return <svg ref={ref} className="kolam" role="img" aria-label={label} />;
}
