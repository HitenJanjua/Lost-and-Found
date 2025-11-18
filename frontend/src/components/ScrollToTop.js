import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const hasScrolledRef = useRef(false);

  useEffect(() => {
    // Scroll to top on route changes
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    // Also scroll to top on initial mount (page refresh)
    if (!hasScrolledRef.current) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      hasScrolledRef.current = true;
    }
  }, []);

  return null;
};

export default ScrollToTop;

