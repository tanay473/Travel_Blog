// travel-blog-frontend/src/api/blogApi.jsx

import axios from 'axios';

function normalizeApiBaseUrl(rawUrl) {
  const base = (rawUrl || 'http://localhost:5000/api').trim().replace(/\/+$/, '');
  return base.endsWith('/api') ? base : `${base}/api`;
}

const API_BASE_URL = normalizeApiBaseUrl(process.env.REACT_APP_API_URL);

async function parseJsonResponse(res) {
  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await res.json()
    : await res.text();

  if (!res.ok) {
    const message = (typeof data === 'object' && data && (data.error || data.message)) || `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return data;
}

async function postJson(path, body) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return parseJsonResponse(res);
}

const blogApi = {
  getAllPosts: async (params = {}) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts`, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  },

  getPostsByTag: async (tag) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts/tag/${encodeURIComponent(tag)}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching posts for tag ${tag}:`, error);
      throw error;
    }
  },

  getPostById: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching post with ID ${id}:`, error);
      throw error;
    }
  },

  createPost: async (postData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/posts`, postData);
      return response.data;
    } catch (error) {
      console.error('Error creating post:', error.response ? error.response.data : error.message);
      throw error;
    }
  },

  previewNlpTags: async (postData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/posts/nlp-preview`, postData);
      return response.data;
    } catch (error) {
      console.error('Error previewing NLP tags:', error);
      throw error;
    }
  },

  generateTagsForPost: async (id) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/posts/${id}/generate-tags`);
      return response.data;
    } catch (error) {
      console.error(`Error generating tags for post ${id}:`, error);
      throw error;
    }
  },

  updatePost: async (id, postData) => {
    try {
      const response = await axios.patch(`${API_BASE_URL}/posts/${id}`, postData);
      return response.data;
    } catch (error) {
      console.error(`Error updating post with ID ${id}:`, error.response ? error.response.data : error.message);
      throw error;
    }
  },

  deletePost: async (id) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/posts/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting post with ID ${id}:`, error.response ? error.response.data : error.message);
      throw error;
    }
  },

  getDestinationCommunity: async (destination) => {
    const res = await fetch(`${API_BASE_URL}/destinations/${encodeURIComponent(destination)}/community`);
    return parseJsonResponse(res);
  },

  getExperienceRanked: async (experienceType, destination) => {
    const params = new URLSearchParams();
    if (experienceType) params.set('experienceType', experienceType);
    if (destination) params.set('destination', destination);
    const res = await fetch(`${API_BASE_URL}/posts/experience-ranked?${params}`);
    return parseJsonResponse(res);
  },

  reportPost: async (postId, data) => postJson(`/posts/${postId}/report`, data),

  addExpenseSubmission: async (postId, expenseData) => postJson(`/posts/${postId}/expenses`, expenseData),

  verifyExifMetadata: async (data) => postJson('/posts/verify-exif', data),
};

export default blogApi;
