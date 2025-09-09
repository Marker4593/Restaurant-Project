
import axios from 'axios';
const API_BASE = 'https://f0de5f29-9d77-419c-8be9-169ccb882360.mock.pstmn.io/resterrant';

export const fetchRestaurants = () => axios.get(`${API_BASE}/resterrant`).then(r => r.data);
export const fetchRestaurant = (id) => axios.get(`${API_BASE}/resterrant/${id}`).then(r=>r.data);
// ถ้ามี orders:
export const postOrder = (payload) => axios.post(`${API_BASE}/orders`, payload).then(r=>r.data);
