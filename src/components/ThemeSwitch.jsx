import PixelIcon from './PixelIcon';

// Light and dark mode for the whole page, the globe included.
const ThemeSwitch = ({ night, onToggle }) => (
  <button type="button" className="day-night" onClick={onToggle} aria-pressed={night} aria-label="Dark mode">
    <span className="day-night-knob" />
    <PixelIcon name="sun" size={20} />
    <PixelIcon name="moon" size={20} />
  </button>
);

export default ThemeSwitch;
