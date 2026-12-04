import { beforeEach, describe, expect, it } from 'vitest'
import { useBookmarkStore } from './bookmarkStore.js'

describe('useBookmarkStore', () => {
  beforeEach(() => {
    localStorage.clear()
    useBookmarkStore.setState({ bookmarks: [] })
  })

  it('does not add duplicate bookmarks', () => {
    const { addBookmark } = useBookmarkStore.getState()

    addBookmark('binary-search')
    addBookmark('binary-search')

    expect(useBookmarkStore.getState().bookmarks).toEqual(['binary-search'])
  })

  it('removes a bookmark', () => {
    const { addBookmark, removeBookmark } = useBookmarkStore.getState()

    addBookmark('binary-search')
    removeBookmark('binary-search')

    expect(useBookmarkStore.getState().bookmarks).toEqual([])
  })

  it('rehydrates bookmarks from localStorage', async () => {
    useBookmarkStore.getState().addBookmark('binary-search')
    const persisted = localStorage.getItem('learnblazinglyfast-bookmarks')

    useBookmarkStore.setState({ bookmarks: [] })
    localStorage.setItem('learnblazinglyfast-bookmarks', persisted)
    await useBookmarkStore.persist.rehydrate()

    expect(useBookmarkStore.getState().bookmarks).toEqual(['binary-search'])
  })
})
