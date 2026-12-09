import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { AI_DECISIONS_ANCHOR } from '../data/content';

const ANCHOR_ATTEMPTS = 40;
const ANCHOR_WAIT_MS = 50;

function scrollToTop(lenis) {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
    return;
  }
  window.scrollTo(0, 0);
}

function scrollToAnchor(target, lenis) {
  if (lenis) {
    lenis.scrollTo(target, { immediate: true });
    return;
  }
  target.scrollIntoView({ block: 'start', behavior: 'auto' });
}

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;
  const anchorHash = `#${AI_DECISIONS_ANCHOR}`;

  useEffect(() => {
    if (hash !== anchorHash) {
      scrollToTop(lenisRef.current);
      return undefined;
    }

    let attempts = 0;
    let cancelled = false;
    let timer = 0;
    const tryScroll = () => {
      if (cancelled) return;
      const target = document.getElementById(AI_DECISIONS_ANCHOR);
      if (target) {
        scrollToAnchor(target, lenisRef.current);
        return;
      }
      // The new page can still be entering. Wait, then scroll once it is in the document.
      attempts += 1;
      if (attempts < ANCHOR_ATTEMPTS) {
        timer = window.setTimeout(tryScroll, ANCHOR_WAIT_MS);
        return;
      }
      scrollToTop(lenisRef.current);
    };
    tryScroll();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pathname, hash, anchorHash]);

  // Lenis starts after the first paint. Apply the hash again once it exists,
  // so the first scroll is not lost when smooth scroll takes over.
  useEffect(() => {
    if (!lenis || hash !== anchorHash) return undefined;
    const target = document.getElementById(AI_DECISIONS_ANCHOR);
    if (target) lenis.scrollTo(target, { immediate: true });
    return undefined;
  }, [lenis, hash, pathname, anchorHash]);

  return null;
}
