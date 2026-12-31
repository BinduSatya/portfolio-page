import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import SceneBoundary from './SceneBoundary';
import { hasWebGL } from '../lib/capabilities';

const Stage = lazy(() => import('../three/stage/Stage'));

// Native dialog: Escape, focus trapping and focus return come built in.
// "footer" holds buttons that stay in view. "model" puts a 3D model on a turntable at the top; "zone" picks its sky.
const ToyDialog = ({ title, onClose, model, zone, small = false, hideTitle = false, footer, children }) => {
  const ref = useRef(null);
  const [scene3d] = useState(hasWebGL);

  useEffect(() => {
    const dialog = ref.current;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={`toy-dialog ${small ? 'is-small' : ''}`}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="dialog-scroll">
        <button type="button" className="toy-button toy-pink dialog-close" onClick={onClose}>Close</button>
        {model && scene3d && (
          <SceneBoundary>
            <Suspense fallback={<div className="stage" />}>
              <Stage id={model} zone={zone} />
            </Suspense>
          </SceneBoundary>
        )}
        <div className="dialog-body">
          {!hideTitle && <h2>{title}</h2>}
          {children}
        </div>
        {footer && <div className="dialog-footer">{footer}</div>}
      </div>
    </dialog>
  );
};

export default ToyDialog;
