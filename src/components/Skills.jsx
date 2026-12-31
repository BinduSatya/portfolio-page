import { LandmarkButtons } from './Landmarks';
import SectionTitle from './SectionTitle';
import Systems from './Systems';
import { technicalDepth } from '../data/portfolio';
import { allSkills } from '../data/skills';
import { ui, useUi } from '../lib/store';

const Skills = ({ scene3d }) => {
  const selected = useUi('skill');
  const skill = allSkills.find((s) => s.name === selected);

  return (
    <section id="skills" className="relative scroll-mt-24">
      <div data-anchor="zone-skills">
      {scene3d && <LandmarkButtons zone="zone-skills" />}
      <SectionTitle
        title="Skills"
        subtitle={scene3d ? 'Press a key to see where I have used it.' : 'Pick a skill to see where I have used it.'}
      />

      <div className={`skill-stage ${scene3d ? 'has-3d' : ''}`}>
        <div>
          {scene3d && <div className="keyboard-space" data-anchor="keyboard" />}
          <div className="skill-buttons" role="group" aria-label="Skills">
            {allSkills.map(({ name }) => (
              <button key={name} type="button" aria-pressed={name === selected} onClick={() => ui.set({ skill: name })}>
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="skill-card-out" aria-live="polite">
          <div className="walk on-card" data-anchor="walk-skills" aria-hidden="true" />
          <span className="skill-kind">{skill.category}</span>
          <h3>{skill.name}</h3>
          {skill.usedIn.length > 0 ? (
            <>
              <p>Used in</p>
              <ul>
                {skill.usedIn.map((place) => <li key={place}>{place}</li>)}
              </ul>
            </>
          ) : (
            <p>Part of my toolkit.</p>
          )}
        </div>
      </div>

      <div className="depth-list">
        <div className="walk on-card" data-anchor="walk-depth" aria-hidden="true" />
        {technicalDepth.map((item) => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
      </div>

      <Systems scene3d={scene3d} />
    </section>
  );
};

export default Skills;
