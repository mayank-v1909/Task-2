function SearchBar({ searchQuery, onSearchChange, totalCount, filteredCount }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by name, email, or course..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <span className="count-badge">
        Showing {filteredCount} of {totalCount}
      </span>
    </div>
  );
}

export default SearchBar;