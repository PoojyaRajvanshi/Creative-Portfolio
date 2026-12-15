import { useEffect, useRef, useState } from 'react';

export default function ScaledStitchFrame({ src, title }) {
  const boxRef = useRef(null);
  const [scale, setScale] = useState(0.4);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(w / 1280);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="scaled-stitch-box">
      {!loaded && (
        <div className="scaled-stitch-loading" aria-hidden="true">
          Loading preview…
        </div>
      )}
      <iframe
        src={src}
        title={title}
        sandbox="allow-scripts allow-same-origin"
        tabIndex={-1}
        aria-hidden="true"
        onLoad={() => setLoaded(true)}
        style={{
          transform: `scale(${scale})`,
          opacity: loaded ? 1 : 0,
        }}
      />
    </div>
  );
}
