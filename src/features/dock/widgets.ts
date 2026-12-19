import type { ComponentType } from 'react'
import { Clapperboard, CloudSun, GitCommitHorizontal, TrendingUp, Trophy, type LucideIcon } from 'lucide-react'
import { MarketsWidget } from './markets/MarketsWidget'

export interface DockWidget {
  id: string
  /** Short name, shown as the tooltip and the panel title. */
  label: string
  icon: LucideIcon
  /** One line under the panel title. */
  description: string
  /** Example rows for the "coming soon" preview: what the live panel will list. */
  preview: { title: string; detail: string }[]
  /**
   * Where the live data will come from. "backend" means it needs an API key,
   * so it must go through the backend (never a VITE_ variable in the browser).
   */
  source: 'backend' | 'public'
  /** The live panel. Widgets without one show the "coming soon" preview. */
  content?: ComponentType
  /** Wider panel on larger screens, for widgets with charts. */
  wide?: boolean
}

export const dockWidgets: DockWidget[] = [
  {
    id: 'markets',
    label: 'Markets',
    icon: TrendingUp,
    description: 'Prices I keep an eye on: crypto and ETFs.',
    preview: [
      { title: 'BTC', detail: 'Bitcoin' },
      { title: 'ETH', detail: 'Ethereum' },
      { title: 'VFV', detail: 'Vanguard S&P 500 (TSX)' },
      { title: 'XEQT', detail: 'iShares All-Equity (TSX)' },
    ],
    source: 'backend',
    content: MarketsWidget,
    wide: true,
  },
  {
    id: 'football',
    label: 'Football',
    icon: Trophy,
    description: 'Latest scores and upcoming matches.',
    preview: [
      { title: 'Live and recent', detail: 'Scores from the big leagues' },
      { title: 'Next up', detail: 'Kick-off times in your time zone' },
      { title: 'Standings', detail: 'Top of the table' },
    ],
    source: 'backend',
  },
  {
    id: 'movies',
    label: 'Movies',
    icon: Clapperboard,
    description: 'Top-rated new releases worth a watch.',
    preview: [
      { title: 'Top rated', detail: 'This month’s best-reviewed films' },
      { title: 'In cinemas', detail: 'What’s showing now' },
      { title: 'My pick', detail: 'One I’d recommend' },
    ],
    source: 'backend',
  },
  {
    id: 'weather',
    label: 'St. John’s now',
    icon: CloudSun,
    description: 'Local time and weather where I am, handy for scheduling a call.',
    preview: [
      { title: 'Local time', detail: 'Newfoundland Time (UTC−3:30)' },
      { title: 'Weather', detail: 'Temperature, wind and the next few hours' },
    ],
    source: 'public',
  },
  {
    id: 'github',
    label: 'GitHub activity',
    icon: GitCommitHorizontal,
    description: 'What I’ve been building lately.',
    preview: [
      { title: 'Recent commits', detail: 'Latest pushes across public repos' },
      { title: 'Most active repo', detail: 'This month' },
    ],
    source: 'public',
  },
]
