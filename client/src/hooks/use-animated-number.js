import { useEffect, useState } from 'react';
import { useMediaQuery } from './use-media-query';

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const easeOutCubic = (p) => 1 - (1 - p) ** 3;

/**
 * D5 number tick: when `target` changes (a price refresh, a saved trade), count from the value on
 * screen to the new one over `duration` ms. The first render shows the real value at once (no
 * count-up from zero), and with reduced motion the value just changes. Returns the number to display.
 */
export function useAnimatedNumber(target, duration = 200) {
  const reduced = useMediaQuery(REDUCED_MOTION);
  const [anim, setAnim] = useState({ from: target, to: target });
  const [shown, setShown] = useState(null); // the in-between value while a tick runs

  // A new target: start from what is on screen now (mid-tick if one is running), in this same
  // render, so the new value never flashes for a frame before the tick begins.
  if (anim.to !== target) {
    const onScreen = shown ?? anim.from;
    const canTick = !reduced && typeof target === 'number' && typeof onScreen === 'number';
    setAnim({ from: canTick ? onScreen : target, to: target });
  }

  useEffect(() => {
    const { from, to } = anim;
    if (from === to) return undefined;
    // The clock starts at the first frame's timestamp: a frame's time can be earlier than
    // performance.now() here, and a negative progress made the first frame jump the wrong way.
    let start;
    let frame;
    const tick = (now) => {
      start ??= now;
      const progress = Math.min(1, (now - start) / duration);
      if (progress < 1) {
        setShown(from + (to - from) * easeOutCubic(progress));
        frame = requestAnimationFrame(tick);
      } else {
        setShown(null);
        setAnim((current) => (current.to === to ? { from: to, to } : current));
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [anim, duration]);

  if (reduced || anim.from === anim.to) return target;
  return shown ?? anim.from;
}
