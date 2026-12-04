import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import SavedLessons from './SavedLessons.jsx'
import { useBookmarkStore } from '../store/bookmarkStore.js'
import { useConceptStore } from '../store/conceptStore.js'

describe('SavedLessons', () => {
  beforeEach(() => {
    localStorage.clear()
    useBookmarkStore.setState({ bookmarks: [] })
    useConceptStore.getState().setConcepts([
      {
        slug: 'binary-search',
        title: 'Binary Search',
        domain: 'DSA',
        category: 'Searching',
        difficulty: 'beginner',
      },
    ])
  })

  it('shows an empty state with a link to browse lessons', () => {
    render(
      <MemoryRouter>
        <SavedLessons />
      </MemoryRouter>
    )

    expect(screen.getByText(/haven’t saved any lessons yet/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Browse lessons' })).toHaveAttribute('href', '/browse')
  })

  it('shows bookmarked lessons and removes them from the list', () => {
    useBookmarkStore.getState().addBookmark('binary-search')

    render(
      <MemoryRouter>
        <SavedLessons />
      </MemoryRouter>
    )

    expect(screen.getByRole('link', { name: 'Open lesson: Binary Search' })).toHaveAttribute('href', '/concept/binary-search')
    fireEvent.click(screen.getByRole('button', { name: 'Remove Binary Search from saved lessons' }))

    expect(screen.getByText(/haven’t saved any lessons yet/i)).toBeInTheDocument()
  })
})
