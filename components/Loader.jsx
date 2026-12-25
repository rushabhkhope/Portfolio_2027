'use client';
import { useEffect } from 'react';

const load = (src) =>
  new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = res;
    s.onerror = rej;
    document.body.appendChild(s);
  });

// Runs the scripts strictly in order: three.js -> scroll engine -> music button.
export default function Loader() {
  useEffect(() => {
    if (window.__orbitalLoaded) return;
    window.__orbitalLoaded = true;
    (async () => {
      await load('/three.min.js');
      await load('/main.js');
      await load('/play.js');
      await load('/about.js');
      await load('/content.js');
    })().catch((e) => console.error('Orbital scripts failed', e));
  }, []);
  return null;
}
