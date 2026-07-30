import { useState, useEffect, useCallback } from 'react';
import { fetchPosts, fetchPostBySlug } from '../lib/api';

export function useDebounce(value, delay = 600) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

export function useInfinitePosts(search = '', categories = []) {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const categoryString = Array.isArray(categories) ? categories.join(',') : '';

  useEffect(() => {
    setPosts([]);
    setPage(1);
    setHasMore(true);
  }, [search, categoryString]);

  useEffect(() => {
    let isMounted = true;

    const loadPosts = async () => {
      setLoading(true);
      try {
        const newPosts = await fetchPosts({
          page,
          per_page: 10,
          search: search || undefined,
          category: categoryString || undefined,
        });

        if (!isMounted) return;

        if (!newPosts || newPosts.length === 0) {
          setHasMore(false);
        } else {
          setPosts((prevPosts) => {
            const existingIds = new Set(prevPosts.map((p) => String(p.id)));
            const filteredNewPosts = newPosts.filter((p) => !existingIds.has(String(p.id)));
            return [...prevPosts, ...filteredNewPosts];
          });

          if (newPosts.length < 10) {
            setHasMore(false);
          }
        }
      } catch (error) {
        console.error('Error in useInfinitePosts:', error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadPosts();

    return () => {
      isMounted = false;
    };
  }, [page, search, categoryString]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      setPage((prevPage) => prevPage + 1);
    }
  }, [loading, hasMore]);

  return { posts, loading, hasMore, loadMore };
}

export function useScholarshipDetail(slug) {
  const [scholarship, setScholarship] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;

    let isMounted = true;

    const loadScholarshipData = async () => {
      setLoading(true);
      setError(null);

      try {
        const detail = await fetchPostBySlug(slug);

        if (!isMounted) return;
        setScholarship(detail);

        if (detail && detail.category) {
          const categoryPosts = await fetchPosts({
            category: detail.category,
            per_page: 10,
          });

          if (isMounted) {
            const filteredRelated = categoryPosts
              .filter((p) => String(p.id) !== String(detail.id) && p.slug !== detail.slug)
              .slice(0, 3);
            setRelatedPosts(filteredRelated);
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadScholarshipData();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  return { scholarship, relatedPosts, loading, error };
}

export function useOfflineDetector(redirectUrl = '/game.html') {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOffline = () => {
      setIsOnline(false);
      if (typeof window !== 'undefined') {
        window.location.href = redirectUrl;
      }
    };

    const handleOnline = () => {
      setIsOnline(true);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    // Initial check
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      handleOffline();
    }

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, [redirectUrl]);

  return isOnline;
}
