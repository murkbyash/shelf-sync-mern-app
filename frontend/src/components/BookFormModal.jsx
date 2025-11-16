import React, { useState, useEffect, useRef } from 'react';

const BookFormModal = ({ onClose, onSubmit, initialData }) => {
  // Form state for text fields
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    author: initialData?.author || '',
    year: initialData?.year || '',
    description: initialData?.description || '',
    status: initialData?.status || 'To Read',
    rating: initialData?.rating || 0,
  });
  // Separate state for the file
  const [coverFile, setCoverFile] = useState(null);
  const [formError, setFormError] = useState('');
  const modalRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleFileChange = (e) => {
    setCoverFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author || !formData.year) {
      setFormError('Title, Author, and Year are required.');
      return;
    }

    // We now send FormData, not JSON
    const data = new FormData();
    data.append('title', formData.title);
    data.append('author', formData.author);
    data.append('year', formData.year);
    data.append('description', formData.description);
    data.append('status', formData.status);
    data.append('rating', formData.rating);
    
    // Only append the file if one was selected
    if (coverFile) {
      data.append('cover', coverFile);
    }

    onSubmit(data); // Pass the FormData object to the parent
  };

  return (
    <div className="modal-overlay">
      <div ref={modalRef} className="modal-content">
        <h2>
          {initialData ? 'Edit Book' : 'Add New Book'}
        </h2>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          {formError && <div className="form-error">{formError}</div>}
          
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className="form-input" required />
          </div>
          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input type="text" id="author" name="author" value={formData.author} onChange={handleChange} className="form-input" required />
          </div>
          <div className="form-group">
            <label htmlFor="year">Publication Year *</label>
            <input type="number" id="year" name="year" placeholder="e.g., 1997" value={formData.year} onChange={handleChange} className="form-input" required />
          </div>

          <div className="form-group-flex">
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select id="status" name="status" value={formData.status} onChange={handleChange} className="form-input">
                <option value="To Read">To Read</option>
                <option value="Reading">Reading</option>
                <option value="Finished">Finished</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="rating">Rating (0-5)</label>
              <select id="rating" name="rating" value={formData.rating} onChange={handleChange} className="form-input">
                <option value="0">0 Stars</option>
                <option value="1">1 Star</option>
                <option value="2">2 Stars</option>
                <option value="3">3 Stars</option>
                <option value="4">4 Stars</option>
                <option value="5">5 Stars</option>
              </select>
            </div>
          </div>

          <div className="form-.group">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" rows="3" value={formData.description} onChange={handleChange} className="form-textarea"></textarea>
          </div>
          <div className="form-group">
            <label htmlFor="cover">Cover Image</label>
            <input type="file" id="cover" name="cover" onChange={handleFileChange} className="form-input" />
            {!coverFile && initialData?.cover && (
              <p className="form-note">Current cover: {initialData.cover.split('/').pop()}</p>
            )}
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="button-secondary">
              Cancel
            </button>
            <button type="submit" className="button-primary">
              {initialData ? 'Update Book' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookFormModal;