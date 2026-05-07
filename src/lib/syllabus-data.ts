export interface Chapter {
  id: string;
  title: string;
  description: string;
}

export interface Subject {
  id: string;
  title: string;
  chapters: Chapter[];
}

export const SYLLABUS_DATA: Subject[] = [
  {
    id: 'math',
    title: 'Mathematics',
    chapters: [
      { id: 'm1', title: 'Arithmetic Progressions', description: 'Sequences and common differences' },
      { id: 'm2', title: 'Triangles', description: 'Similarity and theorems' },
      { id: 'm3', title: 'Pair of Linear Equations', description: 'Two variables and solutions' },
      { id: 'm4', title: 'Circles', description: 'Tangents and properties' },
      { id: 'm5', title: 'Area Related to Circles', description: 'Sector and segment areas' },
      { id: 'm6', title: 'Constructions', description: 'Geometric construction methods' },
      { id: 'm7', title: 'Coordinate Geometry', description: 'Distance and section formulas' },
      { id: 'm8', title: 'Real Numbers', description: 'Euclid’s division lemma' },
      { id: 'm9', title: 'Polynomials', description: 'Zeros and coefficients' },
      { id: 'm10', title: 'Quadratic Equations', description: 'Roots and formula' },
    ],
  },
  {
    id: 'science',
    title: 'Science',
    chapters: [
      { id: 's1', title: 'Chemical Reactions', description: 'Equations and types of reactions' },
      { id: 's2', title: 'Acids, Bases and Salts', description: 'pH scale and indicators' },
      { id: 's3', title: 'Metals and Non-metals', description: 'Physical and chemical properties' },
      { id: 's4', title: 'Life Processes', description: 'Nutrition, respiration, excretion' },
      { id: 's5', title: 'Control and Coordination', description: 'Nervous system and hormones' },
      { id: 's6', title: 'Light Reflection & Refraction', description: 'Mirrors and lenses' },
      { id: 's7', title: 'Electricity', description: 'Ohm’s law and circuits' },
      { id: 's8', title: 'Carbon Compounds', description: 'Hydrocarbons and functional groups' },
      { id: 's9', title: 'Heredity and Evolution', description: 'Mendel’s laws and genetics' },
      { id: 's10', title: 'Our Environment', description: 'Ecosystems and ozone depletion' },
    ],
  },
  {
    id: 'social',
    title: 'Social Studies',
    chapters: [
      { id: 'ss1', title: 'Advent of Europeans', description: 'Portuguese, Dutch, English' },
      { id: 'ss2', title: 'The First War of Independence', description: '1857 Revolt causes and effects' },
      { id: 'ss3', title: 'Social and Religious Reforms', description: 'Raja Ram Mohan Roy, Brahma Samaj' },
      { id: 'ss4', title: 'Indian Independence Movement', description: 'Gandhian era and extremists' },
      { id: 'ss5', title: 'Challenges Facing India', description: 'Communalism, poverty, corruption' },
      { id: 'ss6', title: 'Indian Geography', description: 'Physical features and climate' },
      { id: 'ss7', title: 'Resources of India', description: 'Land, water, and minerals' },
      { id: 'ss8', title: 'Civics: Fundamental Rights', description: 'The Indian Constitution' },
      { id: 'ss9', title: 'Global Challenges', description: 'World peace and human rights' },
      { id: 'ss10', title: 'Economic Development', description: 'Planned economy and growth' },
    ],
  },
];