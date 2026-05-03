import axios from 'axios'

export const coreApi = axios.create({
  baseURL: 'http://localhost:5074/api',
})

export const analystApi = axios.create({
  baseURL: 'http://127.0.0.1:8000',
})

const authHeaders = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
})

export const fetchAssets = (token) =>
  coreApi.get('/Assets', authHeaders(token))

export const analyzeAssets = (token, assets) =>
  analystApi.post('/analyze', assets, authHeaders(token))

export const createAsset = (token, payload) =>
  coreApi.post('/Assets', payload, authHeaders(token))

export const updateAsset = (token, assetId, payload) =>
  coreApi.put(`/Assets/${assetId}`, payload, authHeaders(token))

export const removeAsset = (token, assetId) =>
  coreApi.delete(`/Assets/${assetId}`, authHeaders(token))