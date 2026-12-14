import axios from 'axios'
import { TAuthResponse } from '@/types/auth.types'

export const NewAxios = axios.create({
  baseURL: 'http://localhost:4200',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

NewAxios.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
  return config
})
NewAxios.interceptors.response.use((config) => {
  return config
}, async (error) => {
  try{
     const originalRequest = error.config
  if(error.response.status == 403) {
    const response = await NewAxios.post<TAuthResponse>('auth/refresh')
    localStorage.setItem('token', response.data.tokens.accessToken)
    return NewAxios.request(originalRequest)
  }
  }catch (e) {
    console.log(e)
  }
 
})