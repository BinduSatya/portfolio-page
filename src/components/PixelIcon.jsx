import { pixelIcons } from '../data/pixelIcons';

const PixelIcon = ({ name, size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    className={className}
    aria-hidden="true"
    shapeRendering="crispEdges"
    dangerouslySetInnerHTML={{ __html: pixelIcons[name] }}
  />
);

export default PixelIcon;
