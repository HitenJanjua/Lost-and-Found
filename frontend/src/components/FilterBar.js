import React from 'react';

const FilterBar = ({ filters, onFilterChange }) => {
  const handleChange = (key, value) => {
    onFilterChange({ [key]: value });
  };

  return (
    <div 
      className="bg-white/95 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-gray-200/50 flex gap-6 flex-wrap mb-8 relative overflow-hidden"
      style={{ pointerEvents: 'auto', zIndex: 100 }}
    >
      {/* Decorative gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-success/5 pointer-events-none"></div>
      
      <div className="flex flex-col gap-2.5 flex-1 min-w-[160px] relative z-10">
        <label className="text-sm font-bold text-text-dark flex items-center gap-2.5">
          <div className="p-1.5 bg-primary/10 rounded-lg">
            <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          Status
        </label>
        <select
          value={filters.status}
          onChange={(e) => handleChange('status', e.target.value)}
          className="px-4 py-3 border-2 border-gray-200 rounded-xl text-base text-text-dark bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all font-medium hover:border-gray-300"
          style={{ pointerEvents: 'auto' }}
        >
          <option value="">All Status</option>
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>
      </div>

      <div className="flex flex-col gap-2.5 flex-1 min-w-[160px] relative z-10">
        <label className="text-sm font-bold text-text-dark flex items-center gap-2.5">
          <div className="p-1.5 bg-success/10 rounded-lg">
            <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => handleChange('category', e.target.value)}
          className="px-4 py-3 border-2 border-gray-200 rounded-xl text-base text-text-dark bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all font-medium hover:border-gray-300"
          style={{ pointerEvents: 'auto' }}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
          <option value="Accessories">Accessories</option>
          <option value="ID">ID</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="flex flex-col gap-2.5 flex-[2] min-w-[200px] relative z-10">
        <label className="text-sm font-bold text-text-dark flex items-center gap-2.5">
          <div className="p-1.5 bg-error/10 rounded-lg">
            <svg className="w-4 h-4 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          Search
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search by title, description, or location..."
            value={filters.search}
            onChange={(e) => handleChange('search', e.target.value)}
            className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl text-base text-text-dark bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all font-medium hover:border-gray-300"
            style={{ pointerEvents: 'auto' }}
          />
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;

