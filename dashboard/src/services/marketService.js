import { analystApi } from './api'

export async function fetchMarketNews(token) {

  const response = await analystApi.get(
    '/market-news',
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  return response.data
}


export async function fetchSentiment(
  ticker,
  token
) {

  const response = await analystApi.get(
    `/sentiment/${ticker}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  return response.data
}