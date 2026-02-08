import { useState } from 'react'
import BookForm from './BookForm.jsx'
import BookList from './BookList.jsx'
import FilterSort from './FilterSort.jsx'

function App() {
  const [books, setBooks] = useState([])
  const [filter, setFilter] = useState('')
  const [sortBy, setSortBy] = useState('title')

  const addBook = (book) => {
    setBooks(prev => [...prev, book])
  }

  const deleteBook = (id) => {
    setBooks(prev => prev.filter(book => book.id !== id))
  }

  const filteredBooks = books
    .filter(book =>
      book.title.toLowerCase().includes(filter.toLowerCase())
    )
    .sort((a, b) =>
      a[sortBy].toString().localeCompare(b[sortBy].toString())
    )

  return (
    <>
      <BookForm onAdd={addBook} />
      <FilterSort onFilter={setFilter} onSort={setSortBy} />
      <BookList books={filteredBooks} onDelete={deleteBook} />
    </>
  )
}

export default App

