import { useEffect, useRef } from 'react';
import IconCredit from './IconCredit';
import ToyDialog from './ToyDialog';
import { landmarks } from '../data/landmarks';
import { ui, useUi } from '../lib/store';

// Pop-up for whatever was clicked on the globe.
export const LandmarkDialog = () => {
  const id = useUi('look');
  if (!id) return null;
  const { title, text, link } = landmarks[id];
  const close = () => ui.set({ look: null });
  const outside = link?.[0].startsWith('http');
  return (
    <ToyDialog key={id} title={title} model={id} small onClose={close}>
      {text.map((line) => <p key={line}>{line}</p>)}
      {id === 'meadow' && <IconCredit />}
      {link && (
        <div>
          <a
            className="toy-button toy-lime"
            href={link[0]}
            {...(outside ? { target: '_blank', rel: 'noreferrer' } : { onClick: close })}
          >
            {link[1]}
          </a>
        </div>
      )}
    </ToyDialog>
  );
};

// Name tag that follows the pointer over something clickable.
export const HoverTag = () => {
  const id = useUi('hover');
  const ref = useRef(null);

  useEffect(() => {
    const move = (e) => { ref.current.style.translate = `${e.clientX}px ${e.clientY}px`; };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    document.body.style.cursor = id ? 'pointer' : '';
  }, [id]);

  return (
    <div ref={ref} className="hover-tag" data-on={Boolean(id)} aria-hidden="true">
      <span>{id && landmarks[id].title}</span>
    </div>
  );
};

// The same pop-ups for keyboards and screen readers. Shown only while focused.
export const LandmarkButtons = ({ zone }) => (
  <div className="landmark-buttons" role="group" aria-label="Things on this part of the globe">
    {Object.entries(landmarks).filter(([, l]) => l.zone === zone).map(([id, { title }]) => (
      <button key={id} type="button" onClick={() => ui.set({ look: id })}>{title}</button>
    ))}
  </div>
);
