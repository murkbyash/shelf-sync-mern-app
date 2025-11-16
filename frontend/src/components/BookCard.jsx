import React from 'react';
// --- 1. Import the new icon ---
import { EditIcon, DeleteIcon, StarIcon, ExternalLinkIcon } from './icons';

// Small helper component
const BookRating = ({ rating }) => (
  <div className="book-card-rating">
    {[1, 2, 3, 4, 5].map(star => (
      <StarIcon key={star} filled={star <= rating} />
    ))}
  </div>
);

const BookCard = ({ book, onEdit, onDelete }) => {
  // Determine the correct image source
  // book.cover will be "uploads/12345.jpg"
  // We add a "/" to the front to make it "/uploads/12345.jpg"
  // The Vite proxy will catch this and send it to the backend.
  const imgSrc = book.cover.startsWith('http') 
    ? book.cover 
    : `/${book.cover}`;

  // --- 2. Generate the Wikipedia search URL ---
  const wikiSearchQuery = `${encodeURIComponent(book.title)} ${encodeURIComponent(book.author)}`;
  const wikiUrl = `https://en.wikipedia.org/w/index.php?search=${wikiSearchQuery}`;

  return (
    <div className="book-card">
      <div className="book-card-image-container">
        <img
          src={imgSrc} // Use the new imgSrc variable
          alt={book.title}
          className="book-card-image"
          onError={(e) => { e.target.src = 'https://placehold.co/180x290/EEE/333?text=Image+Error'; }}
        />
        <span className={`book-card-badge status-${book.status.toLowerCase().replace(' ', '-')}`}>
          {book.status}
        </span>
      </div>
      <div className="book-card-content">
        <h3 title={book.title}>{book.title}</h3>
        <p>by {book.author}</p>
        <p className="book-year">Published: {book.year}</p>
        <BookRating rating={book.rating} />
        <p className="book-description">{book.description}</p>
      
      <div className="book-card-actions">
        {/* --- 3. Add the new link button --- */}
        <a
          href={wikiUrl}
          target="_blank" // Opens in a new tab
          rel="noopener noreferrer" // Security for new tabs
          className="button-icon wiki" // Added 'wiki' class for styling
          aria-label="Search on Wikipedia"
          title="Search on Wikipedia"
        >
          <ExternalLinkIcon />
        </a>

        <button
          onClick={() => onEdit(book)}
            className="button-icon"
            aria-label="Edit book"
          >
            <EditIcon />
          </button>
          <button
            onClick={() => onDelete(book._id)}
            className="button-icon delete"
            aria-label="Delete book"
          >
            <DeleteIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;