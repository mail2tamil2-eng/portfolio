'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Scroll effects for the whole site: reveal, story lines, active links, screenshot viewer. */
export default function Effects() {
  const pathname = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];
    const observe = (els, cb, opts) => {
      const io = new IntersectionObserver(es => es.forEach(e => cb(e, io)), opts);
      els.forEach(el => io.observe(el));
      cleanups.push(() => io.disconnect());
    };

    // Reveal blocks as they enter.
    const reveals = [...document.querySelectorAll('.reveal')];
    if (!reduced) {
      reveals.forEach(el => el.classList.add('wait'));
      observe(reveals, (e, io) => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target); } }, { threshold: 0.1 });
    }

    // Story lines light up one at a time.
    const story = [...document.querySelectorAll('.story li')];
    if (reduced) story.forEach(li => li.classList.add('on'));
    else observe(story, e => e.target.classList.toggle('on', e.isIntersecting), { rootMargin: '-35% 0px -35% 0px' });

    // Active nav link (home) and contents link (case study).
    const track = (selector, cls) => {
      const links = [...document.querySelectorAll(selector)];
      const targets = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
      observe(targets, e => {
        if (!e.isIntersecting) return;
        links.forEach(a => {
          const match = a.hash === '#' + e.target.id;
          if (cls) a.classList.toggle(cls, match);
          else if (match) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      }, { rootMargin: '-30% 0px -60% 0px' });
    };
    if (pathname === '/') track('.nav nav a[href^="#"]:not(.cta)');
    track('.toc a', 'active');

    // Screenshot viewer.
    const viewer = document.getElementById('viewer');
    if (viewer) {
      const img = viewer.querySelector('img');
      const open = ev => { const src = ev.currentTarget.querySelector('img'); img.src = src.src; img.alt = src.alt; viewer.showModal(); };
      const close = () => viewer.close();
      const backdrop = ev => { if (ev.target === viewer) viewer.close(); };
      const btns = [...document.querySelectorAll('.shot button')];
      btns.forEach(b => b.addEventListener('click', open));
      viewer.querySelector('button').addEventListener('click', close);
      viewer.addEventListener('click', backdrop);
      cleanups.push(() => { btns.forEach(b => b.removeEventListener('click', open)); viewer.removeEventListener('click', backdrop); viewer.querySelector('button').removeEventListener('click', close); });
    }
    return () => cleanups.forEach(fn => fn());
  }, [pathname]);
  return null;
}
