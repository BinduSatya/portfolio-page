import SectionTitle from './SectionTitle';
import { experienceTimeline } from '../data/portfolio';

const Experience = ({ scene3d }) => {
  const years = Object.keys(experienceTimeline).sort((a, b) => a - b);

  return (
    <section id="experience" className="relative scroll-mt-24">
      <SectionTitle
        title="Experience"
        subtitle={scene3d ? 'Scroll to walk the trail with me, from my internship to today.' : 'From my internship to today.'}
      />

      <ol className={`trail ${scene3d ? '' : 'is-flat'}`} data-anchor="trail">
        {years.map((year, i) => {
          const job = experienceTimeline[year];
          return (
            <li key={year} className="trail-stop">
              {scene3d && <div className="trail-space" data-anchor={`stop-${i}`} />}
              <article className="trail-card">
                <p className="trail-date">{job.duration}</p>
                <h3>{job.role}</h3>
                <p className="trail-place">{job.company}, {job.location}</p>
                <ul>
                  {job.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <p className="tech-line">{job.tech.join(', ')}</p>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default Experience;
