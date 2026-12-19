export interface PortfolioProfile {
  name: string;
  fullName: string;
  shortName: string;
  tagline: string;
  location: string;
  address: string;
  nationality: string;
  phone: string;
  email: string;
  currentRole: string;
  preferredPathway: string;
}

export const PROFILE: PortfolioProfile = {
  name: 'Syahid Asaduddin',
  fullName: 'Syahid Muhammad Asaduddin Fakhrul Anuar',
  shortName: 'Syahid',
  tagline:
    'Bridging analytical arts thinking, software development, and resilient systems administration.',
  location: 'Kuala Nerus, Terengganu, Malaysia',
  address: '21030, Kuala Nerus, Terengganu, Malaysia',
  nationality: 'Malaysian',
  phone: '01169371849',
  email: 'syahidasaduddin@gmail.com',
  currentRole: 'BSc Computer Science (Software Development), UniSZA',
  preferredPathway: 'Systems Administration',
};
