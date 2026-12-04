import { Bookmark } from 'lucide-react'
import { useBookmarkStore } from '../../store/bookmarkStore.js'

export default function BookmarkButton({ slug, title, className = '' }) {
  const isBookmarked = useBookmarkStore((state) => state.bookmarks.includes(slug))
  const addBookmark = useBookmarkStore((state) => state.addBookmark)
  const removeBookmark = useBookmarkStore((state) => state.removeBookmark)

  function toggleBookmark() {
    if (isBookmarked) {
      removeBookmark(slug)
    } else {
      addBookmark(slug)
    }
  }

  const label = isBookmarked
    ? `Remove ${title} from saved lessons`
    : `Save ${title} to saved lessons`

  return (
    <button
      type="button"
      onClick={toggleBookmark}
      aria-label={label}
      aria-pressed={isBookmarked}
      title={label}
      className={`inline-flex items-center justify-center rounded-lg border border-surface-600 p-2 transition-colors hover:border-surface-400 hover:bg-surface-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 active:scale-95 ${
        isBookmarked ? 'text-blue-400' : 'text-gray-400 hover:text-gray-200'
      } ${className}`}
    >
      <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
    </button>
  )
}
