import React from 'react';
import { Link } from 'react-router-dom';

const ItemCard = ({ item }) => {
  const getStatusColor = (status) => {
    return status === 'Lost' ? 'bg-error' : 'bg-success';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Link to={`/item/${item._id}`} className="bg-white rounded-2xl shadow-md overflow-hidden block border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative">
      {/* Image Section */}
      {item.imageUrl && (
        <div className="relative w-full h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
          <img 
            src={item.imageUrl} 
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
            }}
          />
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Status badges */}
          <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
            <span className={`${getStatusColor(item.status)} text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg backdrop-blur-sm`}>
              {item.status}
            </span>
            {item.claimed && (
              <span className="bg-gray-500/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-xs font-semibold shadow-lg">
                Claimed
              </span>
            )}
          </div>

          {/* Hover overlay info */}
          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-white text-sm font-medium drop-shadow-lg">
              Click to view details →
            </p>
          </div>
        </div>
      )}
      
      <div className="p-7 space-y-5">
        {!item.imageUrl && (
          <div className="flex justify-between items-center mb-3">
            <span className={`${getStatusColor(item.status)} text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide shadow-md`}>
              {item.status}
            </span>
            {item.claimed && (
              <span className="bg-gray-500 text-white px-4 py-2 rounded-full text-xs font-semibold shadow-md">
                Claimed
              </span>
            )}
          </div>
        )}
        
        <div>
          <h3 className="text-2xl font-extrabold text-text-dark group-hover:text-primary transition-colors line-clamp-2 mb-3 leading-tight">
            {item.title}
          </h3>
          {item.description && (
            <p className="text-text-light text-sm line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          )}
        </div>
        
        <div className="pt-5 border-t-2 border-gray-100 space-y-3">
          <div className="flex items-center justify-between text-sm group-hover:gap-3 transition-all">
            <span className="text-text-light font-semibold flex items-center gap-2">
              <div className="p-1.5 bg-primary/10 rounded-lg">
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              Category
            </span>
            <span className="text-text-dark font-bold bg-gray-50 px-3 py-1 rounded-lg">{item.category}</span>
          </div>
          <div className="flex items-center justify-between text-sm group-hover:gap-3 transition-all">
            <span className="text-text-light font-semibold flex items-center gap-2">
              <div className="p-1.5 bg-success/10 rounded-lg">
                <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              Location
            </span>
            <span className="text-text-dark font-bold bg-gray-50 px-3 py-1 rounded-lg">{item.location}</span>
          </div>
          <div className="flex items-center justify-between text-sm group-hover:gap-3 transition-all">
            <span className="text-text-light font-semibold flex items-center gap-2">
              <div className="p-1.5 bg-error/10 rounded-lg">
                <svg className="w-4 h-4 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              Date
            </span>
            <span className="text-text-dark font-bold bg-gray-50 px-3 py-1 rounded-lg">{formatDate(item.dateFound)}</span>
          </div>
        </div>
      </div>
      
      <div className="px-7 pb-7 pt-5 border-t-2 border-gray-100 flex items-center justify-between bg-gradient-to-r from-primary/5 to-transparent group-hover:from-primary/10 transition-all rounded-b-2xl">
        <span className="text-primary font-bold text-sm flex items-center gap-2">
          <span>View Details</span>
        </span>
        <svg className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
};

export default ItemCard;

