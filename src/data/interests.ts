export type InterestCategoryKey = 'business' | 'technology' | 'investment'

export interface InterestCategory {
  key: InterestCategoryKey
  items: string[]
}

export const interestCategories: InterestCategory[] = [
  {
    key: 'business',
    items: [
      'Business Development',
      'Business Models',
      'Strategic Management',
      'Digital Business',
      'Social Entrepreneurship',
      'Innovation',
    ],
  },
  {
    key: 'technology',
    items: [
      'Artificial Intelligence',
      'Digital Transformation',
      'Digital Products',
      'Technology Entrepreneurship',
      'Emerging Technologies',
    ],
  },
  {
    key: 'investment',
    items: [
      'Indonesian Stock Market',
      'Fundamental Analysis',
      'Equity Valuation',
      'Financial Statements',
      'Investment Education',
    ],
  },
]
