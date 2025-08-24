import React, { useState, useEffect } from 'react';
import { User } from 'lucide-react';

// Import custom hooks
import { useUsers } from './hooks/useUsers';
import { usePagination } from './hooks/usePagination';
import { useSearch } from './hooks/useSearch';

// Import components
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import UserDetailModal from './components/UserDetailModal';
import Pagination from './components/Pagination';
import LoadingSkeleton from './components/LoadingSkeleton';

// Import styles
import './App.css';

function App() {
  const { users, loading, error } = useUsers();
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    filteredData
  } = useSearch(users);

  const {
    currentPage,
    totalPages,
    paginatedData,
    goToPage,
    resetPagination,
    hasNextPage,
    hasPrevPage
  } = usePagination(filteredData, 6);

  // Reset pagination when search changes
  useEffect(() => {
    resetPagination();
  }, [filteredData.length, resetPagination]);

  const handleViewDetails = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  if (loading) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>🌟 User Directory</h1>
          <p>Loading users...</p>
        </header>
        <LoadingSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>🌟 User Directory</h1>
          <div className="error-message">
            <p>❌ Error: {error}</p>
            <button onClick={() => window.location.reload()} className="retry-btn">
              Try Again
            </button>
          </div>
        </header>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌟 User Directory</h1>
        <p>Discover and connect with our community</p>
      </header>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        sortBy={sortBy}
        onSortChange={setSortBy}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
      />

      <div className="results-info">
        <p>
          Showing {paginatedData.length} of {filteredData.length} users
          {searchTerm && <span> for "{searchTerm}"</span>}
        </p>
      </div>

      {filteredData.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <User size={48} />
          </div>
          <h3>No users found</h3>
          <p>Try adjusting your search criteria</p>
          <button onClick={() => setSearchTerm('')} className="clear-search-btn">
            Clear Search
          </button>
        </div>
      ) : (
        <>
          <div className="users-grid">
            {paginatedData.map(user => (
              <UserCard
                key={user.id}
                user={user}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
            hasNextPage={hasNextPage}
            hasPrevPage={hasPrevPage}
          />
        </>
      )}

      <UserDetailModal
        user={selectedUser}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;