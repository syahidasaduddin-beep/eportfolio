export interface PortfolioPartMeta {
  id: string;
  sectionLetter: string;
  label: string;
  anchor: string;
  active: boolean;
}

/**
 * Central registry for all portfolio sections (a–h).
 */
export const PORTFOLIO_PARTS_REGISTRY: PortfolioPartMeta[] = [
  { id: 'sec-a', sectionLetter: 'a', label: 'Academic Background', anchor: '#about', active: true },
  { id: 'sec-b', sectionLetter: 'b', label: 'Career Exploration', anchor: '#exploration', active: true },
  { id: 'sec-c', sectionLetter: 'c', label: 'Selected Career', anchor: '#selected-career', active: true },
  { id: 'sec-d', sectionLetter: 'd', label: 'Future Prospects', anchor: '#future-prospects', active: true },
  { id: 'sec-e', sectionLetter: 'e', label: 'Transferable Skills & Gaps', anchor: '#transferable-skills', active: true },
  { id: 'sec-f', sectionLetter: 'f', label: 'Development Plan', anchor: '#development-plan', active: true },
  { id: 'sec-g', sectionLetter: 'g', label: 'Personal Reflection', anchor: '#reflection', active: true },
  { id: 'sec-h', sectionLetter: 'h', label: 'Evidence, Projects & CV', anchor: '#supporting-evidence', active: true },
];
