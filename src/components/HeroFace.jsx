import PixelIcon from './PixelIcon';
import { ui } from '../lib/store';

// The words and controls of the first view. The page shows them twice: at the
// top, and at the end of the lap, where they must look exactly the same. The
// copy is hidden from screen readers and from the Tab key.
const HeroFace = ({ copy = false, introRef }) => {
  const Name = copy ? 'div' : 'h1';
  const skip = copy ? { tabIndex: -1 } : {};
  return (
    <div ref={introRef} className="hill-intro">
      <Name className="hill-name">Bindu Satya Amarnadh</Name>
      <p className="hill-line">
        Software engineer building multi-tenant SaaS platforms, data integrations and AI products on AWS.
      </p>
      <div className="hill-actions">
        <button type="button" className="toy-button toy-lime" onClick={() => ui.set({ review: true })} {...skip}>
          <PixelIcon name="recruiter" size={18} />
          My 1-minute summary
        </button>
        <a href="#projects" className="toy-button toy-white" {...skip}>View projects</a>
      </div>
    </div>
  );
};

export default HeroFace;
