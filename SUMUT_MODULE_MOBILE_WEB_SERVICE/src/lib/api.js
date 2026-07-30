export const BASE_URL = import.meta.env.VITE_API_URL || 'https://web.lksn26.id/api';

export async function fetchPosts(params = {}) {
  const queryParams = new URLSearchParams();

  if (params.page !== undefined) {
    queryParams.append('page', params.page);
  }
  if (params.per_page !== undefined) {
    queryParams.append('per_page', params.per_page);
  }
  if (params.order_by !== undefined) {
    queryParams.append('order_by', params.order_by);
  }
  if (params.search !== undefined) {
    queryParams.append('search', params.search);
  }
  if (params.regions !== undefined) {
    queryParams.append('regions', params.regions);
  }
  if (params.educations !== undefined) {
    queryParams.append('educations', params.educations);
  }
  if (params.language_certification !== undefined) {
    queryParams.append('language_certification', params.language_certification);
  }
  if (params.language_score !== undefined) {
    queryParams.append('language_score', params.language_score);
  }

  const queryString = queryParams.toString();
  const url = `${BASE_URL}/posts${queryString ? `?${queryString}` : ''}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch posts: ${response.statusText}`);
  }

  const data = await response.json();
  return Array.isArray(data) ? data : data.data || [];
}

export async function fetchPostBySlug(slug) {
  const response = await fetch(`${BASE_URL}/posts/${slug}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch post detail: ${response.statusText}`);
  }

  const data = await response.json();
  return data.data || data;
}

export async function fetchCategories() {
  const response = await fetch(`${BASE_URL}/categories`);
  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.statusText}`);
  }

  const data = await response.json();
  return Array.isArray(data) ? data : data.data || [];
}
