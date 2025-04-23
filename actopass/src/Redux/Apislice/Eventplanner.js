import { api } from "../Api";

export const Organizerslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getOrganizer: builder.query({
      query: () => "api/Search/GetAllAsync-Organizer/1/10",
      transformResponse: (response) => response.data.Organizer,
    }),
  }),
  overrideExisting: true,
});

export const { useGetOrganizerQuery } = Organizerslice;
