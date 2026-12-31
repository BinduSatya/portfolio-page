import { useState } from 'react';
import { LandmarkButtons } from './Landmarks';
import ToyDialog from './ToyDialog';
import { systems } from '../data/systems';

const Systems = ({ scene3d }) => {
  const [system, setSystem] = useState(null);

  return (
    <div className="system-zone" data-anchor="zone-systems">
      {scene3d && <LandmarkButtons zone="zone-systems" />}
      <h3 className="system-title">System design up close</h3>
      <p className="system-intro">Four patterns from my work. Press one to see its steps.</p>
      <div className="walk" data-anchor="walk-systems" aria-hidden="true" />
      <div className="system-grid">
        {systems.map((s) => (
          <button key={s.id} type="button" onClick={() => setSystem(s)}>
            <strong>{s.title}</strong>
            <span>{s.desc}</span>
          </button>
        ))}
      </div>

      {system && (
        <ToyDialog key={system.id} title={system.title} model={system.id} zone="zone-systems" onClose={() => setSystem(null)}>
          <p>{system.insight}</p>
          <ol className="flow">
            {system.steps.map(([title, detail]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{detail}</span>
              </li>
            ))}
          </ol>
        </ToyDialog>
      )}
    </div>
  );
};

export default Systems;
