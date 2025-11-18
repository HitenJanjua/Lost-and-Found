import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const ItemDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [markingClaimed, setMarkingClaimed] = useState(false);

  useEffect(() => {
    fetchItem();
  }, [id]);

  const fetchItem = async () => {
    try {
      const response = await axios.get(`${API_URL}/items/${id}`);
      setItem(response.data);
    } catch (error) {
      console.error('Error fetching item:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkClaimed = async () => {
    if (window.confirm('Mark this item as claimed?')) {
      try {
        setMarkingClaimed(true);
        await axios.patch(`${API_URL}/items/${id}`, { claimed: true });
        fetchItem();
      } catch (error) {
        console.error('Error marking item as claimed:', error);
        alert('Failed to mark item as claimed');
      } finally {
        setMarkingClaimed(false);
      }
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="text-center py-12 text-text-light text-lg">Loading item details...</div>;
  }

  if (!item) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-sm">
        <p className="text-error text-lg mb-6">Item not found</p>
        <button onClick={() => navigate('/')} className="bg-primary text-white px-8 py-2 rounded-md font-medium hover:bg-blue-600 transition-colors">
          Go Back
        </button>
      </div>
    );
  }

  const getStatusColor = (status) => {
    return status === 'Lost' ? 'bg-error' : 'bg-success';
  };

  return (
    <div className="w-full">
      <button onClick={() => navigate('/')} className="text-primary text-base font-medium py-2 mb-6 hover:text-blue-600 transition-colors">
        ← Back to Browse
      </button>

      <div className="bg-white rounded-xl shadow-sm p-10">
        <div className="mb-8">
          <div className="flex gap-2 mb-4 flex-wrap">
            <span className={`${getStatusColor(item.status)} text-white px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide`}>
              {item.status}
            </span>
            {item.claimed && (
              <span className="bg-gray-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                ✓ Claimed
                {item.claimedBy && (
                  <span className="text-xs opacity-90">by Admin</span>
                )}
              </span>
            )}
          </div>
          <h1 className="text-4xl font-semibold text-text-dark">{item.title}</h1>
        </div>

        {item.imageUrl && (
          <div className="mb-8 rounded-lg overflow-hidden">
            <img 
              src={item.imageUrl} 
              alt={item.title} 
              className="w-full h-auto object-contain max-h-[600px] mx-auto"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/800x600?text=No+Image';
              }}
            />
          </div>
        )}

        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold text-text-dark mb-4">Description</h3>
            <p className="text-text-dark text-base leading-relaxed">{item.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 rounded-lg">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-text-light uppercase tracking-wide">Category</span>
              <span className="text-lg font-medium text-text-dark">{item.category}</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-text-light uppercase tracking-wide">Location</span>
              <span className="text-lg font-medium text-text-dark">{item.location}</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-text-light uppercase tracking-wide">Date {item.status === 'Lost' ? 'Lost' : 'Found'}</span>
              <span className="text-lg font-medium text-text-dark">{formatDate(item.dateFound)}</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-text-light uppercase tracking-wide">Contact</span>
              <span className="text-lg font-medium text-text-dark">{item.contactInfo}</span>
            </div>
          </div>

          {!item.claimed && isAdmin && (
            <div className="pt-6 border-t border-gray-200">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
                <p className="text-sm text-blue-800">
                  <strong>Admin Only:</strong> Mark this item as claimed when the owner has retrieved it.
                </p>
              </div>
              <button
                onClick={handleMarkClaimed}
                disabled={markingClaimed}
                className="bg-primary text-white px-8 py-2 rounded-md font-medium hover:bg-blue-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {markingClaimed ? 'Marking...' : 'Mark as Claimed'}
              </button>
            </div>
          )}
          {!item.claimed && !isAdmin && (
            <div className="pt-6 border-t border-gray-200">
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <p className="text-sm text-gray-700">
                  Only administrators can mark items as claimed. If you've found your item, please contact the administrator.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;

