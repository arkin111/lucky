import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
})

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const fortuneApi = {
  getDaily: (sign: string) => api.get(`/fortune/daily/${sign}`),
  getZodiacFortune: (zodiac: string) => api.get(`/fortune/zodiac/${zodiac}`),
}

export const baziApi = {
  calculate: (data: { year: number; month: number; day: number; hour: number; gender: string }) =>
    api.post('/bazi/calculate', data),
  getReport: (id: string) => api.get(`/bazi/report/${id}`),
}

export const tarotApi = {
  drawSingle: () => api.get('/tarot/single'),
  drawSpread: (spreadType: string) => api.post('/tarot/spread', { spreadType }),
}

export const dreamApi = {
  interpret: (keyword: string) => api.post('/dream/interpret', { keyword }),
}

export const aiApi = {
  chat: (message: string, context?: string) => api.post('/ai/chat', { message, context }),
  generateReport: (type: string, data: Record<string, unknown>) =>
    api.post('/ai/report', { type, data }),
}

export const userApi = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
  register: (data: { email: string; password: string; name: string }) =>
    api.post('/auth/register', data),
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data: Record<string, unknown>) => api.put('/user/profile', data),
}

export const paymentApi = {
  createOrder: (productId: string) => api.post('/payment/order', { productId }),
  getPlans: () => api.get('/payment/plans'),
}

export default api
