import { Link } from 'react-router'
import { useConceptStore } from '../store/conceptStore.js'
import { useProgressStore } from '../store/progressStore.js'
import { useBookmarkStore } from '../store/bookmarkStore.js'
import ConceptCard from '../components/ui/ConceptCard.jsx'
import SEO from '../components/ui/SEO.jsx'
import { getPageMeta } from '../utils/seo'

export default function SavedLessons() {
  const bookmarks = useBookmarkStore((state) => state.bookmarks)
  const concepts = useConceptStore((state) => state.concepts)
  const loaded = useConceptStore((state) => state.loaded)
  const progress = useProgressStore((state) => state.progress)
  const savedLessons = bookmarks
    .map((slug) => concepts.find((concept) => concept.slug === slug))
    .filter(Boolean)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <SEO {...getPageMeta('/saved')} />
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-white">Saved Lessons</h1>
        <p className="text-sm text-gray-400">
          Keep the lessons you want to revisit close at hand.
          {loaded && ` ${savedLessons.length} ${savedLessons.length === 1 ? 'lesson' : 'lessons'} saved.`}
        </p>
      </header>

      {!loaded ? (
        <p className="py-16 text-center text-sm text-gray-400" role="status">Loading lessons…</p>
      ) : savedLessons.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {savedLessons.map((concept) => (
            <ConceptCard
              key={concept.slug}
              concept={concept}
              prog={progress[concept.slug] ?? {}}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
          <div className="text-4xl opacity-20" aria-hidden="true">🔖</div>
          <p className="max-w-sm text-gray-400">
            You haven’t saved any lessons yet. Bookmark a lesson while browsing to find it here.
          </p>
          <Link
            to="/browse"
            className="rounded-xl border border-surface-700 bg-surface-800 px-5 py-2.5 text-sm font-bold text-gray-300 transition-colors hover:border-surface-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Browse lessons
          </Link>
        </div>
      )}
    </div>
  )
}
