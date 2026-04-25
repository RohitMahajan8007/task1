import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return { Authorization: `Bearer ${token}` };
};

const getTasks = async () => {
  const response = await axios.get(API_URL, { headers: getAuthHeader() });
  return response.data;
};

const createTask = async (title) => {
  const response = await axios.post(API_URL, { title }, { headers: getAuthHeader() });
  return response.data;
};

const updateTask = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data, { headers: getAuthHeader() });
  return response.data;
};

const deleteTask = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, { headers: getAuthHeader() });
  return response.data;
};

const taskService = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};

export default taskService;
