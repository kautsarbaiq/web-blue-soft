import axios from 'axios'
import { env } from '@/config/environment'

export const axiosInstance = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 10000,
})
