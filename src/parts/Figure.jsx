import React, { useEffect, useRef } from 'react';

/** An isometric line drawing from Hairline (MIT). Loaded only when it is close to the screen. */
const Figure = ({ name, label, colour, intensity = 0.6, play = true, className = '' }) => {
  const box = useRef(null);
  useEffect(() => {
    let figure;
    let gone = false;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      import('@lucasmarkes/hairline').then((all) => { if (!gone) figure = all[name](box.current, { play, intensity, theme: 'dark', label }); });
    }, { rootMargin: '400px' });
    watch.observe(box.current);
    return () => { gone = true; watch.disconnect(); figure?.destroy(); };
  }, [name, label, intensity, play]);
  return <div ref={box} className={`figure ${className}`} style={colour ? { '--hairline-hi': colour } : undefined} />;
};
export default Figure;
