import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import CONFIG from "../config";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: CONFIG.API_URL,
    prepareHeaders: (headers) => {
      let token = localStorage.getItem("AuthorizationKey");

      if (!token) {
        const user = JSON.parse(localStorage.getItem("user"));
        token = user?.AuthorizationKey || user?.AuthorizationKey || null;
        if (token) {
          localStorage.setItem("AuthorizationKey", token);
        }
      }

      // Set headers
      if (token) headers.set("Authorization", `Bearer ${token}`);
      headers.set("Content-Type", "application/json");
      headers.set("Accept", "application/json");
      headers.set("Accept-Language", "en-US,en;q=0.9");

      return headers;
    },
  }),
  endpoints: (builder) => ({}),
});
