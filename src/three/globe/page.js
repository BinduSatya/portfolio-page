// Shared rules for 3D objects that live among page content.
export const PX = 100; // page pixels per scene unit, at depth 0

// Object models never need pointer tests unless they ask for them.
export const noRaycast = () => null;

// A click on a card, some text or a button must not also hit the scene behind it.
const covers = 'a, button, dialog, header, footer, p, h1, h2, h3, form, .panel, .project-card, .trail-card, .letter, .skill-card-out, .island-text, .depth-list, .cover';
export const overScene = (event) => !event.nativeEvent.target.closest?.(covers);

export const onlyScene = (handler) => (event) => {
  if (!overScene(event)) return;
  event.stopPropagation();
  handler(event);
};
