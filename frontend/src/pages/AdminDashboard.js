import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL;

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, approved
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItems();
  }, [filter]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError('');
      let endpoint = `${API_URL}/admin/items`;
      
      if (filter === 'pending') {
        endpoint += '?approved=false';
      } else if (filter === 'approved') {
        endpoint += '?approved=true';
      }
      
      const response = await axios.get(endpoint);
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching items:', error);
      setError('Failed to fetch items');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (itemId) => {
    try {
      const response = await axios.patch(`${API_URL}/admin/items/${itemId}/approve`);
      setItems(items.map(item => item._id === itemId ? response.data : item));
    } catch (error) {
      console.error('Error approving item:', error);
      alert('Failed to approve item');
    }
  };

  const handleReject = async (itemId) => {
    if (!window.confirm('Are you sure you want to reject/delete this item?')) {
      return;
    }
    
    try {
      await axios.delete(`${API_URL}/admin/items/${itemId}`);
      setItems(items.filter(item => item._id !== itemId));
    } catch (error) {
      console.error('Error rejecting item:', error);
      alert('Failed to reject item');
    }
  };

  const handleMarkFound = async (itemId) => {
    try {
      const response = await axios.patch(`${API_URL}/admin/items/${itemId}/mark-found`);
      setItems(items.map(item => item._id === itemId ? response.data : item));
    } catch (error) {
      console.error('Error marking item as found:', error);
      alert('Failed to update item status');
    }
  };

  const handleClaim = async (itemId) => {
    if (!window.confirm('Mark this item as claimed?')) {
      return;
    }
    
    try {
      const response = await axios.patch(`${API_URL}/admin/items/${itemId}/claim`);
      setItems(items.map(item => item._id === itemId ? response.data : item));
    } catch (error) {
      console.error('Error claiming item:', error);
      alert('Failed to mark item as claimed');
    }
  };

  const pendingCount = items.filter(item => !item.approved).length;
  const approvedCount = items.filter(item => item.approved).length;

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-text-light mt-2">Welcome, {user?.name}</p>
        </div>
        <div className="flex gap-4">
          <Link
            to="/"
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all"
          >
            Back to Home
          </Link>
          <button
            onClick={logout}
            className="px-6 py-3 bg-error text-white rounded-xl font-semibold hover:bg-red-600 transition-all"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
        >
          <div className="text-3xl font-bold text-text-dark">{items.length}</div>
          <div className="text-text-light mt-1">Total Items</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-yellow-50 rounded-2xl shadow-lg p-6 border border-yellow-200"
        >
          <div className="text-3xl font-bold text-yellow-600">{pendingCount}</div>
          <div className="text-yellow-700 mt-1">Pending Approval</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-green-50 rounded-2xl shadow-lg p-6 border border-green-200"
        >
          <div className="text-3xl font-bold text-green-600">{approvedCount}</div>
          <div className="text-green-700 mt-1">Approved</div>
        </motion.div>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 flex gap-4 border-b border-gray-200">
        {['all', 'pending', 'approved'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`pb-3 px-4 font-semibold transition-colors capitalize ${
              filter === f
                ? 'text-primary border-b-2 border-primary'
                : 'text-text-light hover:text-text-dark'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Items List */}
      {error && (
        <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-xl text-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
          <p className="text-text-light text-lg">No items found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Image */}
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full md:w-48 h-48 object-cover rounded-xl"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                    }}
                  />
                )}

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-text-dark mb-2">{item.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          item.status === 'Lost' ? 'bg-error text-white' : 'bg-success text-white'
                        }`}>
                          {item.status}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          item.approved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {item.approved ? 'Approved' : 'Pending'}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {item.description && (
                    <p className="text-text-light mb-4">{item.description}</p>
                  )}

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-text-light">Location:</span>
                      <p className="font-semibold text-text-dark">{item.location}</p>
                    </div>
                    <div>
                      <span className="text-text-light">Posted By:</span>
                      <p className="font-semibold text-text-dark">
                        {item.postedBy?.name || 'Unknown'}
                      </p>
                    </div>
                    <div>
                      <span className="text-text-light">Date:</span>
                      <p className="font-semibold text-text-dark">
                        {new Date(item.dateFound).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <span className="text-text-light">Contact:</span>
                      <p className="font-semibold text-text-dark">{item.contactInfo}</p>
                    </div>
                    {item.claimed && item.claimedBy && (
                      <div>
                        <span className="text-text-light">Claimed By:</span>
                        <p className="font-semibold text-text-dark">
                          {item.claimedBy?.name || 'Admin'}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 mt-4">
                    {!item.approved && (
                      <>
                        <button
                          onClick={() => handleApprove(item._id)}
                          className="px-6 py-2 bg-success text-white rounded-xl font-semibold hover:bg-green-600 transition-all"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(item._id)}
                          className="px-6 py-2 bg-error text-white rounded-xl font-semibold hover:bg-red-600 transition-all"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {item.status === 'Lost' && item.approved && !item.claimed && (
                      <button
                        onClick={() => handleMarkFound(item._id)}
                        className="px-6 py-2 bg-primary text-white rounded-xl font-semibold hover:bg-blue-600 transition-all"
                      >
                        Mark as Found
                      </button>
                    )}
                    {!item.claimed && item.approved && (
                      <button
                        onClick={() => handleClaim(item._id)}
                        className="px-6 py-2 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-all"
                      >
                        Mark as Claimed
                      </button>
                    )}
                    <Link
                      to={`/item/${item._id}`}
                      className="px-6 py-2 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

