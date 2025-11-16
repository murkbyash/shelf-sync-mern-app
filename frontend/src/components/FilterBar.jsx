import React from 'react';
import { SearchIcon } from './icons';

// This component replaces SearchBar.jsx
const FilterBar = ({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  sortBy,
  setSortBy
}) => {
  return (
    <div className="filter-bar">
      {/* --- Search Input --- */}
      <div className="filter-group search-group">
        <label htmlFor="search" className="filter-label">Search</label>
        <div className="search-input-wrapper">
          <input
            type="text"
            id="search"
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="filter-input search-input"
          />
          <SearchIcon />
        </div>
      </div>
      
      {/* --- Status Filter Dropdown --- */}
      <div className="filter-group">
        <label htmlFor="status" className="filter-label">Status</label>
        <select 
          id="status"
          className="filter-select" 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="To Read">To Read</option>
          <option value="Reading">Reading</option>
          <option value="Finished">Finished</option>
        </select>
      </div>

      {/* --- Sort By Dropdown --- */}
      <div className="filter-group">
        <label htmlFor="sort" className="filter-label">Sort By</label>
        <select 
          id="sort"
          className="filter-select" 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="title_asc">Title (A-Z)</option>
          <option value="title_desc">Title (Z-A)</option>
          <option value="rating_asc">Rating (Low-High)</option>
          <option value="rating_desc">Rating (High-Low)</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;