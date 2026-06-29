import { articlesItem } from '@/shared/types/types';

const articles: articlesItem[] = [
  {
    name: 'Transport',
    id: 'abd77864-fb28-4284-9818-cd2bf00b2e46',
    items: [
      'WebSocket',
      'REST API',
      'Server-Sent Events (SSE)',
      'HTTP (in browser)',
    ],
  },
  {
    name: 'DevOps',
    id: 'e07a9885-166c-4076-bbd4-89b27113ff11',
    items: ['Docker', 'Nginx', 'k8s', 'CI/CD', 'Git'],
  },
  {
    name: 'Frontend',
    id: 'ce1a819f-e187-4469-aff1-8fdf4ce574d1',
    items: ['Animations', 'SPA', 'FSD', 'TS', 'JS'],
  },
  {
    name: 'Backend',
    id: 'e4a94e13-c10e-4db1-ac10-bdc8de376e10',
    items: ['Express', 'Node.js', 'GraphQL'],
  },
  {
    name: 'Design',
    id: '001de3e0-943c-4c2c-90f9-619b2ac18e94',
    items: ['Figma', 'UX/UI', 'UX Principles'],
  },
  {
    name: 'Environment',
    id: '1cbefbfd-9539-4abd-8d8f-c1ea95cb821d',
    items: [
      'Browser internals (Event Loop, HTTP)',
      'Package Managers',
      'Performance in the Browser',
    ],
  },
  {
    name: 'Libraries & Tools',
    id: '81b1a45c-b3b4-43a3-9645-41a8c41c53ea',
    items: [
      'Webpak',
      'Rspac',
      'Vite',
      'Babel',
      'Parcel',
      'Prettier',
      'Husky',
      'Redis',
      'DataBase (SQL/NoSQL)',
    ],
  },
  {
    name: 'Architecture',
    id: '87effba3-70df-42e7-ba9f-f52b40015327',
    items: [
      'Microfrontends',
      'Module Federation',
      'SystemJS',
      'BFF',
      'Principles of BI Systems Architecture',
      'Frontend Development Patterns',
    ],
  },
  {
    name: 'Algorithms',
    id: 'f0ff3695-b0a9-4a4d-b078-f2a96f1a34f3',
    items: ['Data Structures', 'Sorting', 'Searching', 'Big O Notation'],
  },
];

export default articles;
