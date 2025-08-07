import { api } from "../Api";

export const Blogslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getblog: builder.query({
      query: ({ page = 1, limit = 10 }) =>
        `/gateway/discount/blog/${page}/${limit}`,
      transformResponse: (response) => {
        return response?.data?.BlogMaster || [];
      },
    }),
  }),
  overrideExisting: true,
});

export const { useGetblogQuery } = Blogslice;
