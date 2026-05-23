const BASE = 'http://localhost:2510/api';

function getToken() {
  return localStorage.getItem('nu_token');
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, { ...options, headers });

  if (res.status === 401) {
    localStorage.removeItem('nu_token');
    localStorage.removeItem('nu_user');
    window.location.href = '/login';
  }

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data as T;
}

export const api = {
  // Auth
  register: (body: object) => request<{ token: string; user: object }>('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: object) => request<{ token: string; user: object }>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  me: () => request<{ user: object }>('/auth/me'),

  // Products
  getProducts: (params?: Record<string, string>) => {
    const qs = params ? '?' + new URLSearchParams(params).toString() : '';
    return request<{ products: object[] }>(`/products${qs}`);
  },
  getProduct: (id: string) => request<{ product: object }>(`/products/${id}`),
  createProduct: (body: object) => request<{ product: object }>('/products', { method: 'POST', body: JSON.stringify(body) }),
  updateProduct: (id: string, body: object) => request<{ product: object }>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteProduct: (id: string) => request<{ message: string }>(`/products/${id}`, { method: 'DELETE' }),

  // Farmer
  farmerProducts: () => request<{ products: object[] }>('/farmer/products'),
  farmerOrders: () => request<{ orders: object[] }>('/farmer/orders'),
  farmerStats: () => request<{ totalEarnings: number; pendingOrders: number; completedOrders: number; activeListings: number }>('/farmer/stats'),

  // Buyer
  buyerOrders: () => request<{ orders: object[] }>('/buyer/orders'),
  buyerRFQs: () => request<{ rfqs: object[] }>('/buyer/rfqs'),
  buyerStats: () => request<{ totalSpent: number; ordersPlaced: number; rfqPosted: number; activeOrders: number }>('/buyer/stats'),

  // Orders
  createOrder: (body: object) => request<{ order: object }>('/orders', { method: 'POST', body: JSON.stringify(body) }),
  updateOrderStatus: (id: string, status: string) => request<{ order: object }>(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),

  // Auctions
  getAuctions: () => request<{ auctions: object[] }>('/auctions'),
  placeBid: (id: string, amount: number) => request<{ auction: object; message: string }>(`/auctions/${id}/bid`, { method: 'POST', body: JSON.stringify({ amount }) }),

  // RFQ
  getRFQs: () => request<{ rfqs: object[] }>('/rfq'),
  createRFQ: (body: object) => request<{ rfq: object }>('/rfq', { method: 'POST', body: JSON.stringify(body) }),
};
