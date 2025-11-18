import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const PostItem = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Other',
    location: '',
    contactInfo: '',
    status: 'Found',
    imageUrl: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      await axios.post(`${API_URL}/items`, formData);
      setSuccess(true);
      setFormData({
        title: '',
        description: '',
        category: 'Other',
        location: '',
        contactInfo: '',
        status: 'Found',
        imageUrl: ''
      });
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Please log in to post items');
        setTimeout(() => {
          navigate('/login');
        }, 1500);
      } else {
        setError(err.response?.data?.error || 'Failed to post item. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center">
      <div className="bg-white rounded-xl shadow-sm p-10 w-full max-w-2xl">
        <div className="mb-6">
          <h2 className="text-3xl font-semibold text-text-dark mb-2">Post a Lost or Found Item</h2>
          <p className="text-text-light mb-2">Help someone find their lost item or claim a found item</p>
          {user && (
            <p className="text-sm text-text-light">
              Logged in as: <span className="font-semibold text-text-dark">{user.name}</span>
            </p>
          )}
        </div>

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 border border-green-200"
          >
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Item posted successfully! Your item is pending admin approval and will be visible once approved.
            </div>
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 text-error p-4 rounded-xl mb-6 border border-red-200"
          >
            {error}
          </motion.div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> All posted items require admin approval before being visible to the public.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="status" className="font-medium text-text-dark text-sm">Type *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
              className="px-3 py-2 border border-gray-200 rounded-md text-base text-text-dark bg-white focus:outline-none focus:border-primary transition-colors"
            >
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="font-medium text-text-dark text-sm">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g., Black iPhone 13"
              className="px-3 py-2 border border-gray-200 rounded-md text-base text-text-dark bg-white focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="imageUrl" className="font-medium text-text-dark text-sm">Image URL *</label>
            <input
              type="url"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              required
              placeholder="https://example.com/image.jpg"
              className="px-3 py-2 border border-gray-200 rounded-md text-base text-text-dark bg-white focus:outline-none focus:border-primary transition-colors"
            />
            <p className="text-xs text-text-light">Please provide a direct image URL</p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="description" className="font-medium text-text-dark text-sm">Description (Optional)</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe the item in detail (optional)..."
              className="px-3 py-2 border border-gray-200 rounded-md text-base text-text-dark bg-white focus:outline-none focus:border-primary transition-colors resize-y min-h-[100px]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="category" className="font-medium text-text-dark text-sm">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="px-3 py-2 border border-gray-200 rounded-md text-base text-text-dark bg-white focus:outline-none focus:border-primary transition-colors"
              >
                <option value="Electronics">Electronics</option>
                <option value="Clothing">Clothing</option>
                <option value="Books">Books</option>
                <option value="Accessories">Accessories</option>
                <option value="ID">ID</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="location" className="font-medium text-text-dark text-sm">Location *</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                placeholder="e.g., Library, Building A"
                className="px-3 py-2 border border-gray-200 rounded-md text-base text-text-dark bg-white focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contactInfo" className="font-medium text-text-dark text-sm">Contact Information *</label>
            <input
              type="text"
              id="contactInfo"
              name="contactInfo"
              value={formData.contactInfo}
              onChange={handleChange}
              required
              placeholder="Email or phone number"
              className="px-3 py-2 border border-gray-200 rounded-md text-base text-text-dark bg-white focus:outline-none focus:border-primary transition-colors"
            />
          </div>


          <div className="flex gap-4 justify-end pt-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-8 py-2 bg-gray-100 text-text-dark rounded-md font-medium hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-2 bg-primary text-white rounded-md font-medium hover:bg-blue-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Posting...' : 'Post Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostItem;

