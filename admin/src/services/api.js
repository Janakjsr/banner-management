import axios from 'axios';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000
});

function toFormData(data) {
  const formData = new FormData();
  formData.append('title', data.title);
  formData.append('description', data.description || '');
  formData.append('link_url', data.link_url || '');
  formData.append('status', data.status);
  formData.append('display_order', data.display_order);
  if (data.image) {
    formData.append('image', data.image);
  }
  if (data.image_url) {
    formData.append('image_url', data.image_url);
  }
  return formData;
}

export function getImageUrl(imageUrl) {
  if (!imageUrl) {
    return '';
  }
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl;
  }
  return `${API_BASE_URL}${imageUrl}`;
}

export async function fetchBanners() {
  const response = await api.get('/banners');
  return response.data;
}

export async function fetchBanner(id) {
  const response = await api.get(`/banners/${id}`);
  return response.data;
}

export async function createBanner(data) {
  const response = await api.post('/banners', toFormData(data), {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
}

export async function updateBanner(id, data) {
  const response = await api.put(`/banners/${id}`, toFormData(data), {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
}

export async function deleteBanner(id) {
  await api.delete(`/banners/${id}`);
}
