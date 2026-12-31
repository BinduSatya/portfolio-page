import { useState } from 'react';
import PixelIcon from './PixelIcon';
import ToyDialog from './ToyDialog';
import { personalInfo, projects } from '../data/portfolio';
import { review } from '../data/review';
import { ui, useUi } from '../lib/store';

const close = () => {
  ui.set({ review: false });
  // The review has its own address, #review, so that it can be sent to someone.
  if (window.location.hash === '#review') window.history.replaceState(null, '', window.location.pathname + window.location.search);
};

// Everything a recruiter needs for a first decision, without scrolling the page.
const Review = () => {
  const [roleId, setRoleId] = useState(review.roles[0].id);
  const role = review.roles.find((r) => r.id === roleId);
  const project = projects.find((p) => p.id === role.project);

  return (
    <ToyDialog
      title="1-minute summary"
      hideTitle
      onClose={close}
      footer={(
        <>
          <a className="toy-button toy-lime" href="/resume.pdf" download="Bindu_Satya_Amarnadh_Resume.pdf">
            <PixelIcon name="download" size={18} />
            Download resume
          </a>
          <a className="toy-button toy-white" href={`mailto:${personalInfo.email}`}>
            <PixelIcon name="mail" size={18} />
            Email me
          </a>
          <a className="toy-button toy-white" href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="toy-button toy-white" href={personalInfo.github} target="_blank" rel="noreferrer">GitHub</a>
        </>
      )}
    >
      <header className="review-head">
        <img src={personalInfo.photo} alt="" width="112" height="112" />
        <div>
          <h2>Bindu Satya Amarnadh</h2>
          <p className="review-role">{review.headline}</p>
          <p>{review.where}</p>
        </div>
      </header>

      <p className="review-summary">{review.summary}</p>

      <dl className="review-results">
        {review.results.map(([number, what, place]) => (
          <div key={what}>
            <dt>{what} <span>({place})</span></dt>
            <dd>{number}</dd>
          </div>
        ))}
      </dl>

      <section className="review-fit" aria-label="Fit for a role">
        <div className="review-pick" role="group" aria-label="Role you are hiring for">
          <span>I&rsquo;m hiring for</span>
          {review.roles.map((r) => (
            <button key={r.id} type="button" aria-pressed={r.id === roleId} onClick={() => setRoleId(r.id)}>{r.name}</button>
          ))}
        </div>
        <div className="review-proof" aria-live="polite">
          <h3>{role.fit}</h3>
          <ul>{role.proof.map((line) => <li key={line}>{line}</li>)}</ul>
          <p className="review-stack">{role.stack.map((s) => <span key={s}>{s}</span>)}</p>
          <button
            type="button"
            className="review-project"
            onClick={() => { close(); ui.set({ project: project.id }); }}
          >
            See the best example: {project.title}
          </button>
        </div>
      </section>

      <dl className="review-facts">
        {review.facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      </dl>
      {review.extras.length > 0 && <p>{review.extras.join('. ')}.</p>}
    </ToyDialog>
  );
};

const QuickReview = () => (useUi('review') ? <Review /> : null);

export default QuickReview;
