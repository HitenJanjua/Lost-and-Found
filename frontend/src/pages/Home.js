import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import ItemCard from '../components/ItemCard';
import FilterBar from '../components/FilterBar';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const Home = () => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    search: ''
  });

  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  // Hero animations based on scroll
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);
  const heroBlur = useTransform(scrollY, [0, 300], [0, 20]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 0.85]);
  const heroY = useTransform(scrollY, [0, 200], [0, -50]);
  
  // Content animations - make visible earlier
  const contentOpacityTransform = useTransform(scrollY, [50, 250], [0, 1], { clamp: true });
  const contentYTransform = useTransform(scrollY, [50, 250], [30, 0], { clamp: true });
  const contentBlurTransform = useTransform(scrollY, [50, 250], ["blur(10px)", "blur(0px)"], { clamp: true });
  
  // Check if content is in view
  const isContentInView = useInView(contentRef, { once: true, margin: "-100px" });

  // Track scroll state
  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setHasScrolled(latest > 100);
    });
    return () => unsubscribe();
  }, [scrollY]);
  
  // Also check scroll position on mount/scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setHasScrolled(currentScroll > 100);
      setScrollPosition(currentScroll);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Scroll to top on page load/refresh - use setTimeout to ensure it runs after render
    const scrollToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      // Force scroll again after a brief delay to override browser restore
      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }, 0);
    };
    
    scrollToTop();
    fetchItems();
    
    // Also reset scroll state
    setHasScrolled(false);
  }, []);

  useEffect(() => {
    applyFilters();
  }, [items, filters]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/items`);
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...items];

    if (filters.status) {
      filtered = filtered.filter(item => item.status === filters.status);
    }

    if (filters.category) {
      filtered = filtered.filter(item => item.category === filters.category);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase().trim();
      filtered = filtered.filter(item =>
        item.title?.toLowerCase().includes(searchLower) ||
        (item.description && item.description.toLowerCase().includes(searchLower)) ||
        item.location?.toLowerCase().includes(searchLower)
      );
    }

    setFilteredItems(filtered);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  // Animation variants
  const heroVariants = {
    initial: { opacity: 1, scale: 1, y: 0 },
    scrolled: { opacity: 0.3, scale: 0.85, y: -50 }
  };

  const badgeVariants = {
    initial: { opacity: 1, height: 'auto', marginBottom: '1rem' },
    scrolled: { opacity: 0, height: 0, marginBottom: 0 }
  };

  const titleVariants = {
    initial: { fontSize: '4rem' },
    scrolled: { fontSize: '2rem' }
  };

  const descriptionVariants = {
    initial: { opacity: 1, height: 'auto', marginTop: '1rem' },
    scrolled: { opacity: 0, height: 0, marginTop: 0 }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <div className="w-full relative overflow-hidden">
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          background: hasScrolled 
            ? 'linear-gradient(135deg, #F5F7FA 0%, #E8ECF1 100%)'
            : 'linear-gradient(135deg, #E3F2FD 0%, #F5F7FA 50%, #E8ECF1 100%)',
        }}
        transition={{ duration: 1 }}
      />

      {/* Hero Section - Centered on load, moves up on scroll */}
      <motion.div 
        ref={heroRef}
        className="text-center min-h-[100vh] flex flex-col items-center justify-center fixed top-0 left-0 right-0 z-40"
        style={{
          opacity: heroOpacity,
          scale: heroScale,
          y: heroY,
          filter: useTransform(scrollY, [0, 300], ["blur(0px)", "blur(20px)"]),
          pointerEvents: hasScrolled ? "none" : "auto",
        }}
      >
        {/* Decorative Elements */}
        <motion.div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasScrolled ? 0 : 0.3 }}
        >
          <motion.div
            className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-success rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            initial="initial"
            animate={hasScrolled ? "scrolled" : "initial"}
            variants={badgeVariants}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider bg-white/80 backdrop-blur-sm px-5 py-2.5 rounded-full inline-block shadow-lg border border-primary/20">
             For NITJ Students
            </span>
          </motion.div>
        </motion.div>
        
        <motion.h1 
          className="font-extrabold text-text-dark mt-6 relative"
          initial={{ opacity: 0, y: 30, fontSize: '6rem' }}
          animate={{ 
            opacity: 1, 
            y: 0,
            fontSize: hasScrolled ? '2.5rem' : '6rem'
          }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.span 
            className="bg-gradient-to-r from-primary via-blue-600 to-primary bg-clip-text text-transparent"
            style={{
              backgroundSize: '200% auto',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            Lost & Found
          </motion.span>
        </motion.h1>
        
        <motion.p 
          className="text-text-light max-w-2xl mx-auto leading-relaxed text-xl mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={hasScrolled ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Help reunite lost items with their owners. Browse items or post something you've found.
        </motion.p>
        
        {/* Scroll indicator */}
        <AnimatePresence>
          {!hasScrolled && !loading && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 1 }}
              className="mt-20"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-xs text-text-light uppercase tracking-wider font-medium">Scroll</span>
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Filter Bar - Enhanced design */}
      <div 
        className="pt-[100vh] mb-10 relative z-50"
        style={{ pointerEvents: 'auto' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={hasScrolled ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover={{ scale: 1.01 }}
          style={{ pointerEvents: 'auto' }}
        >
          <FilterBar filters={filters} onFilterChange={handleFilterChange} />
        </motion.div>
      </div>

      {/* Content Section - Fades in on scroll */}
      <div className="relative z-50" style={{ pointerEvents: 'auto' }}>
        <motion.div 
          ref={contentRef}
          className={`pt-0 ${scrollPosition > 250 || (!loading && scrollPosition > 50) ? 'opacity-100' : ''}`}
          style={{
            opacity: scrollPosition > 250 || (!loading && scrollPosition > 50) ? 1 : contentOpacityTransform,
            y: scrollPosition > 250 ? 0 : contentYTransform,
            filter: scrollPosition > 250 ? 'blur(0px)' : contentBlurTransform,
            pointerEvents: 'auto',
          }}
        >

        {/* Results Count - Enhanced */}
        {!loading && filteredItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-1 bg-gradient-to-b from-primary to-blue-400 rounded-full"></div>
              <div>
                <p className="text-text-light text-sm">
                  Showing <span className="font-bold text-text-dark text-lg">{filteredItems.length}</span> {filteredItems.length === 1 ? 'item' : 'items'}
                </p>
                <p className="text-xs text-text-light mt-0.5">
                  {items.length} total {items.length === 1 ? 'item' : 'items'} in database
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Content */}
        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32"
          >
            <motion.div
              className="relative"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            >
              <div className="rounded-full h-16 w-16 border-4 border-primary/20 border-t-primary"></div>
            </motion.div>
            <motion.p 
              className="text-text-light text-lg mt-6 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Loading items...
            </motion.p>
          </motion.div>
        ) : filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center py-24 bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-lg border border-gray-200"
          >
            <div className="max-w-md mx-auto">
              <motion.div
                className="mb-8"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <svg className="w-32 h-32 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </motion.div>
              <h3 className="text-3xl font-bold text-text-dark mb-4">No items found</h3>
              <p className="text-text-light text-lg mb-10 leading-relaxed">
                {items.length === 0 
                  ? "Be the first to post a lost or found item and help others!" 
                  : "Try adjusting your filters to see more results."}
              </p>
              <Link 
                to="/post" 
                className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-blue-600 text-white px-10 py-4 rounded-xl font-semibold hover:shadow-xl transition-all shadow-lg hover:scale-105 transform"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                Post an Item
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            // initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            style={{ pointerEvents: 'auto' }}
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item._id}
                variants={itemVariants}
                custom={index}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                style={{ pointerEvents: 'auto' }}
              >
                <ItemCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        )}
        </motion.div>
      </div>

      {/* Floating Action Button for Mobile - Enhanced */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={hasScrolled ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0, rotate: -180 }}
            exit={{ opacity: 0, scale: 0, rotate: 180 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
            className="fixed bottom-8 right-8 md:hidden z-50"
          >
            <Link 
              to="/post" 
              className="bg-gradient-to-r from-primary to-blue-600 text-white p-5 rounded-full shadow-2xl hover:shadow-primary/50 transition-all block relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <svg className="w-7 h-7 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;

