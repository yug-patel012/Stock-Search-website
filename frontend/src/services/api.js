import axios from "axios";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "/api";

const client = axios.create({
  baseURL: apiBaseUrl,
  timeout: 15000,
});

export const getStockAnalysis = async (ticker, period = "1M") => {
  const response = await client.get(`/stock/${ticker}`, {
    params: { period },
  });
  return response.data;
};

export const downloadStockReport = async (ticker, period = "1M") => {
  const response = await client.get(`/stock/${ticker}/report`, {
    params: { period },
    responseType: "blob",
  });
  return response.data;
};
