import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import CONFIG from "../config";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: CONFIG.API_URL,
    prepareHeaders: (headers) => {
      let token = localStorage.getItem("token");

      if (!token) {
        const user = JSON.parse(localStorage.getItem("user"));
        token = user?.AuthorizationKey || user?.token || "";
        if (token) {
          localStorage.setItem("token", token);
        }
      }

      // Set headers
      if (token) headers.set("Authorization", `Bearer ${token}`);
      headers.set("Content-Type", "application/json");
      headers.set("Accept", "application/json");
      headers.set("GUID", CONFIG.GUID);
      headers.set("Accept-Language", "en-US,en;q=0.9");

      return headers;
    },
  }),
  endpoints: (builder) => ({}),
});
