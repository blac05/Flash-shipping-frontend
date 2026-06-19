import axios from 'axios'
import toast from 'react-hot-toast'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// Response interceptor — handle errors globally
api.interceptors.response.use(
  res => res,
  err => {
    const msg = err.response?.data?.message || 'Something went wrong'
    if (err.response?.status === 401) {
      // Clear auth and redirect
      localStorage.removeItem('flash-auth')
      window.location.href = '/login'
      return Promise.reject(err)
    }
    if (err.response?.status !== 404) toast.error(msg)
    return Promise.reject(err)
  }
)

export default api
