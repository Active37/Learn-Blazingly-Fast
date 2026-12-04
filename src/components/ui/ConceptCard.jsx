import { Link } from 'react-router'
import BookmarkButton from './BookmarkButton.jsx'

const DIFF_STYLE = {
  beginner:     'bg-green-900/30 text-green-400 border-green-900',
  intermediate: 'bg-yellow-900/30 text-yellow-400 border-yellow-900',
  advanced:     'bg-red-900/30 text-red-400 border-red-900',
}

export default function ConceptCard({ concept, prog = {} }) {
  const { slug, title, domain, category, difficulty } = concept

  return (
    <article className="group relative flex flex-col gap-3 p-4 rounded-xl border border-surface-600 bg-surface-800 hover:border-surface-400 hover:bg-surface-700 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer">
      <Link
        to={`/concept/${slug}`}
        aria-label={`Open lesson: ${title}`}
        className="absolute inset-0 z-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      />
      <div aria-hidden="true" className="relative z-10 pointer-events-none flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between pr-10">
          <DomainBadge domain={domain} />
          <StatusDot passed={prog.exercise_passed} viewed={prog.viewed} />
        </div>

        <div className="flex-1">
          <p className="font-semibold text-sm text-gray-100 leading-snug group-hover:text-white transition-colors">
            {title}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">{category}</p>
        </div>

        <span className={`self-start text-xs px-2 py-0.5 rounded border font-medium ${DIFF_STYLE[difficulty]}`}>
          {difficulty}
        </span>
      </div>
      <BookmarkButton slug={slug} title={title} className="absolute top-3 right-3 z-20" />
    </article>
  )
}

const DOMAIN_BADGE_STYLE = {
  DSA:                    'bg-dsa-600/20 text-dsa-400',
  ML:                     'bg-ml-500/20 text-ml-400',
  AI:                     'bg-ai-500/20 text-ai-400',
  Frontend:               'bg-frontend-500/20 text-frontend-400',
  Backend:                'bg-backend-500/20 text-backend-400',
  'Software Engineering': 'bg-se-500/20 text-se-400',
  'Business Logic':        'bg-blue-600/20 text-blue-400',
}

function DomainBadge({ domain }) {
  const style = DOMAIN_BADGE_STYLE[domain] ?? 'bg-gray-500/20 text-gray-400'
  const label = domain === 'Software Engineering' ? 'SE' : domain

  return (
    <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${style}`}>
      {label}
    </span>
  )
}

function StatusDot({ passed, viewed }) {
  if (passed) return <span className="text-green-400 text-sm leading-none" title="Exercise passed">✓</span>
  if (viewed) return <span className="text-gray-400 text-base leading-none" title="Visited">•</span>
  return null
}
