export interface TimelineEntry {
  period: string
  role: string
  organisation: string
  detail: string
}

export const portfolioContent = {
  introduction:
    'I enjoy building web applications, solving technical problems and creating reusable systems that make development easier.',
  strengths: [
    {
      title: 'Make complexity usable',
      detail: 'I connect product needs, technical constraints and clear interfaces.',
    },
    {
      title: 'Build for reuse',
      detail: 'I look for patterns that help teams ship consistently and maintainably.',
    },
    {
      title: 'Stay close to delivery',
      detail:
        'I care about accessibility, production support, feedback and the details between idea and release.',
    },
  ],
  skills: {
    frontend: [
      'JavaScript',
      'TypeScript',
      'Vue 2 & 3',
      'React',
      'Nuxt',
      'Semantic HTML',
      'SCSS / BEM',
      'Storybook',
    ],
    integration: [
      'C# / .NET MVC',
      'REST APIs',
      'SQL / MySQL',
      'Node.js',
      'Express',
      'Optimizely CMS',
      'Contentstack CMS',
    ],
    engineering: [
      'Design system architecture',
      'Reusable component development',
      'Solution design',
      'Requirements discovery',
      'Stakeholder collaboration',
      'Product ownership',
      'User testing',
      'Developer mentoring',
    ],
    delivery: [
      'Git',
      'GitHub Actions',
      'Azure DevOps',
      'CI/CD',
      'Code reviews',
      'Cypress',
      'Unit testing',
      'Accessibility',
      'NPM publishing',
      'Production troubleshooting',
    ],
    learning: [
      'ChatGPT / Codex',
      'Ollama / Qwen2.5',
      'Prompt injection testing',
      'Tool-call validation',
    ],
  },
  timeline: [
    {
      period: '2024–2026',
      role: 'Senior Software Engineer',
      organisation: 'Milestone Systems',
      detail:
        'Front-end and backend integration, design systems, product development, production support, code review and mentoring.',
    },
    {
      period: '2019–2024',
      role: 'Software Engineer',
      organisation: 'Milestone Systems',
      detail:
        'Worked across product development, requirements discovery, reusable interfaces and delivery.',
    },
    {
      period: '2017–2018',
      role: 'BA in Web Development',
      organisation: 'KEA',
      detail: 'A focused foundation in web development and digital product work.',
    },
    {
      period: '2015–2017',
      role: 'AP Degree in Multimedia Design / Web Design',
      organisation: 'KEA',
      detail: 'Built the design and web foundations that continue to shape how I work.',
    },
  ] satisfies TimelineEntry[],
}
