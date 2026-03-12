const API_URL = 'http://localhost:5000/api';

const getAuthToken = () => localStorage.getItem('token');

const request = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const isFormData = options.body instanceof FormData;
  
  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token && { 'x-auth-token': token }),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ msg: 'Something went wrong' }));
    throw new Error(error.msg || 'Something went wrong');
  }

  return response.json();
};

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  register: (userData) => request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  getMe: () => request('/auth/me'),

  // Memos
  getMemos: (filters = {}) => {
    const params = new URLSearchParams(filters);
    return request(`/memos?${params.toString()}`);
  },
  getMemoById: (id) => request(`/memos/${id}`),
  createMemo: (memoData) => request('/memos', {
    method: 'POST',
    body: memoData instanceof FormData ? memoData : JSON.stringify(memoData),
  }),
  updateMemo: (id, memoData) => request(`/memos/${id}`, {
    method: 'PUT',
    body: memoData instanceof FormData ? memoData : JSON.stringify(memoData),
  }),
  deleteMemo: (id) => request(`/memos/${id}`, { method: 'DELETE' }),
  requestDeletion: (id) => request(`/memos/${id}/request-deletion`, { method: 'POST' }),
  // Inbox: all memos visible to the user (internal + public)
  getInboxMemos: (filters = {}) => {
    const params = new URLSearchParams(filters);
    return request(`/memos?${params.toString()}`);
  },
  // Sent: memos created by the current user
  getSentMemos: () => {
    const user = localStorage.getItem('user');
    const userId = user ? JSON.parse(user).id : null;
    return request(`/memos?author_id=${userId}`);
  },
  // Archive: memos with visibility = 'Draft'
  getArchivedMemos: () => request('/memos?visibility=Draft'),

  // Blog
  getBlogPosts: () => request('/blog'),
  getBlogPostById: (id) => request(`/blog/${id}`),
  createBlogPost: (data) => request('/blog', { method: 'POST', body: JSON.stringify(data) }),

  // Users
  getUsers: () => request('/users'),
  createUser: (data) => request('/users', { method: 'POST', body: JSON.stringify(data) }),
  updateUser: (id, data) => request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteUser: (id) => request(`/users/${id}`, { method: 'DELETE' }),
  updateProfile: (data) => request('/users/profile', { method: 'PUT', body: JSON.stringify(data) }),
  changePassword: (data) => request('/users/change-password', { method: 'PUT', body: JSON.stringify(data) }),
  uploadAvatar: (formData) => request('/users/upload-avatar', { 
    method: 'POST', 
    body: formData 
  }),

  // Departments
  getDepartments: () => request('/departments'),
  createDepartment: (data) => request('/departments', { method: 'POST', body: JSON.stringify(data) }),
  updateDepartment: (id, data) => request(`/departments/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteDepartment: (id) => request(`/departments/${id}`, { method: 'DELETE' }),

  // Analytics
  getAnalytics: () => request('/analytics'),

  // Notifications
  getNotifications: () => request('/notifications'),
  markNotificationRead: (id) => request(`/notifications/${id}/read`, { method: 'PUT' }),
  markAllNotificationsRead: () => request('/notifications/read-all', { method: 'PUT' }),

  // AI
  chatWithAssistant: (message) => request('/ai/chat', { method: 'POST', body: JSON.stringify({ message }) }),
  getAISuggestions: (context, type) => request('/ai/suggest', { method: 'POST', body: JSON.stringify({ context, type }) }),

  // Activity Log
  getActivityLog: () => request('/activity'),

  // Faculties & Departments (public - no auth required)
  getFaculties: () => fetch(`${API_URL}/faculties`).then(r => r.json()),
};

export const departments = [
  "Administration",
  "Academic Affairs",
  "Computer Science",
  "Engineering",
  "Student Affairs",
  "Finance",
  "Human Resources",
  "Library Services",
];
