const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Shared glyphs for the header tool buttons.
 * All are drawn on a 24x24 grid and fill roughly the same optical area
 * so they render at the same visual size.
 */
export const NAV_TOOL_ICONS = {
  wishlist: [
    'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
  ],
  cart: [
    'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z',
    'M3 6h18',
    'M16 10a4 4 0 0 1-8 0',
  ],
  search: [
    'M11 3a8 8 0 1 0 0 16a8 8 0 1 0 0-16z',
    'M21 21l-4.35-4.35',
  ],
  account: [
    'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2',
    'M12 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8z',
  ],
};

/**
 * Creates a decorative stroke icon used by the header tool buttons.
 * @param {string[]} paths SVG path definitions
 * @returns {SVGSVGElement}
 */
export function createToolIcon(paths) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.classList.add('nav-tool-icon');
  paths.forEach((value) => {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', value);
    svg.append(path);
  });
  return svg;
}
