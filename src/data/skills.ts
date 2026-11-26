export type SkillCategoryKey = 'business' | 'technology' | 'investment' | 'communication'

export interface SkillCategory {
  number: string
  key: SkillCategoryKey
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    number: '01',
    key: 'business',
    skills: [
      'Business Model Development',
      'Business Strategy',
      'Entrepreneurship',
      'Business Development',
      'Project Management',
      'Team Leadership',
      'Organizational Management',
    ],
  },
  {
    number: '02',
    key: 'technology',
    skills: [
      'Digital Business',
      'Digital Product Concepts',
      'AI Tools & Applications',
      'Website Development Concepts',
      'Digital Transformation',
      'Digital Marketing',
    ],
  },
  {
    number: '03',
    key: 'investment',
    skills: [
      'Fundamental Analysis',
      'Financial Statement Analysis',
      'Equity Research',
      'Company Valuation',
      'Capital Market Education',
      'Financial Literacy',
    ],
  },
  {
    number: '04',
    key: 'communication',
    skills: [
      'Presentation',
      'Strategic Communication',
      'Content Development',
      'Video Editing',
      'Visual Communication',
      'Team Collaboration',
    ],
  },
]
