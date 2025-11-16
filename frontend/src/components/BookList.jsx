import React from 'react';
import BookCard from './BookCard';

const BookList = ({ books, onEdit, onDelete }) => {
  if (books.length === 0) {
    return (
      <div className="book-list-empty">
        <h2>No books found.</h2>
        {/* Update the message to be more helpful */}
        <p>Try adjusting your search or filters, or add a new book!</p>
      </div>
    );
  }
  return (
    <div className="book-list">
      {books.map(book => (
        <BookCard key={book._id} book={book} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default BookList;