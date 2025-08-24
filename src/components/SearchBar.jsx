import React from 'react';
import { Search, SortAsc } from 'lucide-react';

const SearchBar = ({ searchTerm, onSearchChange, sortBy, onSortChange, sortOrder, onSortOrderChange }) => {
    return (
        <div className="search-container">
            <div className="search-input-wrapper">
                <Search className="search-icon" size={20} />
                <input
                    type="text"
                    placeholder="Search users by name, email, or company..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="search-input"
                />
            </div>
            <div className="sort-controls">
                <select
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="sort-select"
                >
                    <option value="name">Name</option>
                    <option value="email">Email</option>
                    <option value="company.name">Company</option>
                </select>
                <button
                    onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
                    className="sort-order-btn"
                    title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}
                >
                    <SortAsc className={sortOrder === 'desc' ? 'rotate-180' : ''} size={20} />
                </button>
            </div>
        </div>
    );
};

export default SearchBar;