import type { Education, Experience, SkillGroup } from '@/types/content'

/** Software development roles — shown in full. */
export const devExperience: Experience[] = [
  {
    id: 'hype-dhaka',
    role: 'Web Developer',
    organization: 'HYPE Dhaka',
    location: 'Dhaka, Bangladesh',
    start: '2018-06',
    end: '2022-06',
    summary: 'One of two developers at a small digital agency, often the only developer on a project.',
    highlights: [
      'Built 12 client websites, mostly on WordPress and WooCommerce, and maintained 5 live client sites.',
      'Built a Laravel review-campaign microsite with an admin panel so the client’s team could manage entries without developer help.',
      'Built a PHP and MySQL contest site that took 3,000 registrations in two weeks, with server-side validation on every form.',
      'Agreed scope, features and deadlines directly with clients.',
      'Tracked down and fixed backend and database bugs on live client sites.',
    ],
    tags: ['PHP', 'Laravel', 'WordPress', 'WooCommerce', 'MySQL', 'JavaScript', 'jQuery'],
  },
]

/** Non-development roles — shown compactly, focused on transferable skills. */
export const otherExperience: Experience[] = [
  {
    id: 'sobeys',
    role: 'Cash Office Supervisor',
    organization: 'Sobeys',
    location: "St. John's, NL",
    start: '2024-05',
    end: '2025-12',
    highlights: [
      'Reconciled about $4,000 in daily cash and deposits; trained about 10 new employees and supervised the front-store team.',
    ],
    tags: [],
  },
  {
    id: 'intact',
    role: 'Claims Customer Representative',
    organization: 'Intact Insurance',
    location: "St. John's, NL",
    start: '2022-11',
    end: '2024-04',
    highlights: [
      'Handled up to 30 claims a day across several internal systems; rated “Exceeds Expectations” in 2023.',
    ],
    tags: [],
  },
]

export const education: Education[] = [
  {
    id: 'mun-masc',
    degree: 'MASc, Software Engineering',
    institution: 'Memorial University of Newfoundland',
    location: "St. John's, NL",
    start: '2025-09',
    end: '2027-04',
    inProgress: true,
  },
  {
    id: 'brac-bsc',
    degree: 'BSc, Computer Science',
    institution: 'BRAC University',
    location: 'Dhaka, Bangladesh',
    end: '2020',
    inProgress: false,
    note: 'Verified by World Education Services (WES)',
  },
]

/** Every skill on the résumé, once, arranged as a full-stack app is built (see SkillGroup). */
export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    summary: 'What users see',
    placement: 'layer',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'TanStack Query', 'Bootstrap', 'HTML', 'CSS'],
  },
  {
    label: 'Backend',
    summary: 'How it talks',
    placement: 'layer',
    skills: ['Node.js', 'Express', 'FastAPI', 'Python', 'PHP', 'Laravel', 'Java', 'REST APIs', 'JWT'],
  },
  {
    label: 'Data',
    summary: 'Where data lives',
    placement: 'layer',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Supabase', 'SQL', 'SQLAlchemy', 'Alembic'],
  },
  {
    label: 'Delivery',
    summary: 'How it ships',
    placement: 'layer',
    skills: ['Docker', 'GitHub Actions', 'Git', 'GitHub'],
  },
  { label: 'Testing', summary: 'How I know it works', placement: 'rail', skills: ['Pytest', 'Vitest', 'Jest'] },
  { label: 'AI', summary: 'Models in the loop', placement: 'rail', skills: ['OpenAI API', 'Gemini API', 'scikit-learn', 'Claude Code'] },
  { label: 'CMS', summary: 'Sites clients run', placement: 'rail', skills: ['WordPress', 'WooCommerce', 'Elementor'] },
]
