import { lazy, Suspense } from 'react';
import { LandmarkButtons } from './Landmarks';
import SectionTitle from './SectionTitle';
import ToyDialog from './ToyDialog';
import { personalInfo, projects } from '../data/portfolio';
import { ui, useUi } from '../lib/store';

const UnifyCaseStudy = lazy(() => import('./ProjectDiagrams'));

const Links = ({ project }) => {
  // A link to the profile page is not a link to the project's source.
  const source = project.github && project.github !== personalInfo.github ? project.github : null;
  const live = project.liveDemo && project.liveDemo !== project.github ? project.liveDemo : null;
  return (
    <>
      {live && <a className="toy-button toy-white" href={live} target="_blank" rel="noreferrer">Live site</a>}
      {source && <a className="toy-button toy-white" href={source} target="_blank" rel="noreferrer">Source code</a>}
    </>
  );
};

const Projects = ({ scene3d }) => {
  const openId = useUi('project');
  const project = projects.find((p) => p.id === openId);

  return (
    <section id="projects" className="relative scroll-mt-24">
      <div data-anchor="zone-projects">
        {scene3d && <LandmarkButtons zone="zone-projects" />}
        <SectionTitle title="Projects" subtitle="Each island is something I built. Open one to see how it works." />

        <div className="grid gap-20">
          {projects.map((p) => (
            <article key={p.id} className="island-row">
              <div className="island-space" data-anchor={`island-${p.id}`}>
                {!scene3d && <img src={p.image} alt="" loading="lazy" />}
              </div>
              <div className="island-text">
                <div className="walk on-card" data-anchor={`walk-${p.id}`} aria-hidden="true" />
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tech-line">{p.techStack.join(', ')}</div>
                <div className="island-actions">
                  <button type="button" className="toy-button toy-lime" onClick={() => ui.set({ project: p.id })}>
                    How it works
                  </button>
                  <Links project={p} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {project && (
        <ToyDialog key={project.id} title={project.title} model={project.id} zone="zone-projects" onClose={() => ui.set({ project: null })}>
          <p>{project.overview}</p>
          <div><h3>The problem</h3><p>{project.problem}</p></div>
          <div><h3>How it&rsquo;s built</h3><p>{project.architecture}</p></div>
          <div><h3>Results</h3><p className="whitespace-pre-line">{project.results}</p></div>
          {project.id === 'unifydata' && (
            <Suspense fallback={<p>Loading diagrams…</p>}>
              <UnifyCaseStudy />
            </Suspense>
          )}
          <div className="island-actions"><Links project={project} /></div>
        </ToyDialog>
      )}
    </section>
  );
};

export default Projects;
