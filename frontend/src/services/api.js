import axios from "axios";

const client = axios.create({
  baseURL: "/api",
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
