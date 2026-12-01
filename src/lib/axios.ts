import axios from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "https://jsonplaceholder.typicode.com";

/**
 * The one shared Axios instance. The base URL is set here and nowhere else, so
 * API functions only ever deal in paths such as "/posts".
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: { "Content-Type": "application/json" },
});
