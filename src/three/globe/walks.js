import { projects } from '../../data/portfolio';

// Where the character can stand: page elements with data-anchor="walk-...",
// which sit on the top edge of a card. What he does there fits the section.
export const walks = [
  ['walk-impact', 'cheer'], ['walk-about', 'wave'], ['walk-bring', 'read'],
  ['walk-skills', 'type'], ['walk-depth', 'type'], ['walk-systems', 'carry'],
  ...projects.map((p) => [`walk-${p.id}`, 'build']),
  ['walk-stats', 'cheer'], ['walk-building', 'build'], ['walk-resume', 'read'], ['walk-prizes', 'trophy'], ['walk-contact', 'letter'],
];
