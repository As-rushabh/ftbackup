import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl:
      import.meta.env.VITE_API_URL ||
      "https://actopass-react.onrender.com" ||
      "/",
    prepareHeaders: (headers, { getState }) => {
      const user = getState()?.auth?.user;
      const token =
        user?.AuthorizationKey ||
        sessionStorage.getItem("AuthorizationKey") ||
        localStorage.getItem("AuthorizationKey");

      if (!token) {
        return headers;
      }
      headers.set("Authorization", `Bearer ${token}`);
      headers.set("Content-Type", "application/json");
      headers.set("Accept", "application/json");
      headers.set("Accept-Language", "en-US,en;q=0.9");

      return headers;
    },
  }),
  endpoints: () => ({}),
});
