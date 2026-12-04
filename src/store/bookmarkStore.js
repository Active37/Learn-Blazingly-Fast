import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useBookmarkStore = create(
  persist(
    (set) => ({
      bookmarks: [],

      addBookmark(slug) {
        set((state) => state.bookmarks.includes(slug)
          ? state
          : { bookmarks: [...state.bookmarks, slug] })
      },

      removeBookmark(slug) {
        set((state) => ({
          bookmarks: state.bookmarks.filter((savedSlug) => savedSlug !== slug),
        }))
      },
    }),
    {
      name: 'learnblazinglyfast-bookmarks',
      partialize: (state) => ({ bookmarks: state.bookmarks }),
    }
  )
)
