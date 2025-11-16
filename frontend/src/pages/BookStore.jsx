import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import FilterBar from '../components/FilterBar';
import useDebounce from '../hooks/useDebounce'; 
import BookList from '../components/BookList';
import BookFormModal from '../components/BookFormModal';
import { Spinner } from '../components/Spinner';
// --- 1. Import toast ---
import toast from 'react-hot-toast';

const Bookstore = ({ token, username, onLogout }) => {
  const [books, setBooks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false); // For "Load More"
  // --- 2. We no longer need the 'error' state ---
  // const [error, setError] = useState(null);

  // --- State for filters ---
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('title_asc');
  
  // --- State for pagination ---
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const API_URL = '/api/books';
  
  const getAuthHeaders = (isFormData = false) => {
    const headers = {
      'Authorization': `Bearer ${token}`
    };
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }
    return headers;
  };

  // --- 3. Updated fetchBooks to handle pagination ---
  const fetchBooks = useCallback(async (pageToFetch = 1, isLoadMore = false) => {
    if (isLoadMore) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
    }
    toast.dismiss();
    
    try {
      const params = new URLSearchParams({
        search: debouncedSearchQuery,
        status: statusFilter,
        sortBy: sortBy,
        page: pageToFetch,
      });

      const response = await fetch(`${API_URL}?${params.toString()}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.status === 401) onLogout(); 
      if (!response.ok) throw new Error('Network response was not ok');
      
      const data = await response.json();
      
      // If we are loading more, append data. Otherwise, set new data.
      if (isLoadMore) {
        setBooks(prevBooks => [...prevBooks, ...data.books]);
      } else {
        setBooks(data.books);
      }
      setPage(data.currentPage);
      setTotalPages(data.totalPages);

    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, [token, onLogout, debouncedSearchQuery, statusFilter, sortBy]);

  // --- 4. Update useEffect to reset page on filter change ---
  useEffect(() => {
    // When filters change, reset to page 1
    fetchBooks(1, false);
  }, [debouncedSearchQuery, statusFilter, sortBy, fetchBooks]);
  // Note: We've removed fetchBooks from its own useEffect

  // --- 5. Add handler for "Load More" button ---
  const handleLoadMore = () => {
    if (page < totalPages) {
      fetchBooks(page + 1, true);
    }
  };

  const handleAddClick = () => {
    setEditingBook(null);
    setShowModal(true);
  };

  const handleEditClick = (book) => {
    setEditingBook(book);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingBook(null);
  };

  // Handle form submission (Add or Update)
  const handleFormSubmit = async (formData) => {
    try {
      let url = API_URL;
      let method = 'POST';
      const headers = getAuthHeaders(true); 

      if (editingBook) {
        url = `${API_URL}/${editingBook._id}`;
        method = 'PUT';
      }

      const response = await fetch(url, {
        method,
        headers,
        body: formData,
      });

      if (response.status === 401) onLogout();
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Failed to submit form');
      }
      
      // --- 6. Use toast and refetch ---
      toast.success(editingBook ? 'Book updated successfully!' : 'Book added successfully!');
      // Reset to page 1 to see the new/updated book
      fetchBooks(1, false);
      handleCloseModal();
    } catch (err) {
      // --- 7. Use toast for errors ---
      toast.error(err.message);
    }
  };

  // Handle deleting a book
  const handleDeleteBook = async (bookId) => {
    // --- 8. Add confirmation toast ---
    toast((t) => (
      <span>
        Are you sure you want to delete this book?
        <button 
          className="toast-button-confirm"
          onClick={() => {
            toast.dismiss(t.id);
            proceedWithDelete(bookId);
          }}
        >
          Delete
        </button>
        <button className="toast-button-cancel" onClick={() => toast.dismiss(t.id)}>
          Cancel
        </button>
      </span>
    ), { duration: 6000 });
  };

  const proceedWithDelete = async (bookId) => {
    try {
      const response = await fetch(`${API_URL}/${bookId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.status === 401) onLogout();
      if (!response.ok) throw new Error('Failed to delete book');
      
      // --- 9. Use toast and refetch ---
      toast.success('Book deleted!');
      fetchBooks(1, false);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="app">
      <Header onAddBookClick={handleAddClick} onLogout={onLogout} username={username} />
      <main className="container">
        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
        {/* --- 10. Remove error div --- */}

        {isLoading ? (
          <Spinner />
        ) : (
          <BookList
            books={books}
            onEdit={handleEditClick}
            onDelete={handleDeleteBook}
          />
        )}
        
        {/* --- 11. Add Load More / Loading Spinner --- */}
        <div className="load-more-container">
          {isLoadingMore && <Spinner />}
          {!isLoading && !isLoadingMore && page < totalPages && (
            <button onClick={handleLoadMore} className="button-primary load-more-button">
              Load More
            </button>
          )}
          {!isLoading && books.length > 0 && page >= totalPages && (
            <p className="end-of-list-message">You've reached the end of your library.</p>
          )}
        </div>

      </main>
      {showModal && (
        <BookFormModal
          onClose={handleCloseModal}
          onSubmit={handleFormSubmit}
          initialData={editingBook}
        />
      )}

      {/* --- 1. Replace the simple footer with a more professional one --- */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 ShelfSync. All rights reserved.</p>
         
        </div>
        <p className="footer-built-with">
          Built with the MERN Stack (MongoDB, Express, React, Node.js)
        </p>
      </footer>
    </div>
  );
};

export default Bookstore;