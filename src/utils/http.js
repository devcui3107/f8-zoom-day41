import axios from 'axios'

const BASE_API = import.meta.env.VITE_BASE_API

const httpInstance = axios.create({
  baseURL: BASE_API,
})

const get = async (path, config) => {
  const res = await httpInstance.get(path, config)
  return res.data
}

const http = { get }

export default http
