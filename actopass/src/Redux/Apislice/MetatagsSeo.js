import { api } from "../Api";

export const MetatagsSeo = api.injectEndpoints({
  endpoints: (builder) => ({
    getMetaTags: builder.query({
      query: () => `/gateway/meta-tags`,
      transformResponse: (response) => {
        if (Array.isArray(response)) {
          return response;
        }
        return response?.metaTags || [];
      },
      transformErrorResponse: (response) => {
        return {
          status: response.status,
          message: response.data?.message || "Failed to fetch meta tags",
          data: [],
        };
      },
      providesTags: ["MetaTags"],
    }),
  }),
  overrideExisting: true,
});
export const { useGetMetaTagsQuery } = MetatagsSeo;
