import { api } from "../Api";

export const Organizerslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getOrganizer: builder.query({
      query: () => "gateway/organizer/list",
      transformResponse: (response) => response.data.Organizer,
    }),
  }),
  overrideExisting: true,
});
export const { useGetOrganizerQuery } = Organizerslice;
