import { api } from "../Api";

export const CityWiseslice = api.injectEndpoints({
  endpoints: (builder) => ({
    getwiseCity: builder.query({
      query: ({ city = "", page = 1, size = 12 }) => {
        if (!city) return `gateway/search/city-wise/${page}/${size}`;
        return `gateway/search/city-wise/${page}/${size}?searchBy=${encodeURIComponent(
          city
        )}`;
      },

      // providesTags: ["City"],
      providesTags: (result, error, { city }) => [{ type: "City", id: city }],

      transformResponse: (response) => {
        const data = response?.data || {};
        return {
          events: data.UpcomingEventsView || [],
          totalPages: data.TotalPages || 0,
          totalRecords: data.TotalRecords || 0,
          currentPage: data.CurrentPage || 1,
        };
      },
    }),

    getEventsDetails: builder.query({
      query: ({ eventMasterId }) => `gateway/event/details/${eventMasterId}`,
    }),
    getPremiumEvents: builder.query({
      query: ({ eventMasterId }) => `gateway/premium-event/${eventMasterId}`,
    }),

    getListofVenues: builder.query({
      query: ({ eventMasterId, OrganizerLoginid }) =>
        `gateway/venue/list/${OrganizerLoginid}/${eventMasterId}`,
    }),

    getEventsDateTime: builder.query({
      query: ({ eventMasterId }) => `gateway/event/datetime/${eventMasterId}`,
    }),

    // getTicketType: builder.query({
    //   query: ({ eventMasterId }) => `gateway/ticket/types/${eventMasterId}`,
    // }),
    // getTicketType: builder.query({
    //   query: ({ eventMasterId }) => `gateway/ticket/types/${eventMasterId}`,
    // }),
    getTicketType: builder.query({
      query: ({ eventMasterId, eventDate }) => {
        if (eventDate) {
          return `gateway/ticket/types/${eventMasterId}/${eventDate}`;
        }
        return `gateway/ticket/types/${eventMasterId}`;
      },
    }),

    getComboQtyDetails: builder.query({
      query: (eventMasterId) => `gateway/combo/qty/${eventMasterId}`,
    }),

    getComboTypeDetails: builder.query({
      query: ({ eventMasterId, TicketQty }) =>
        `gateway/combo/type/${eventMasterId}/${TicketQty}`,
    }),

    getSessionTypeDetails: builder.query({
      query: (eventMasterId) => `gateway/session/type/${eventMasterId}`,
    }),
  }),

  overrideExisting: true,
});

export const {
  useGetwiseCityQuery,
  useGetEventsDetailsQuery,
  useGetPremiumEventsQuery,
  useGetListofVenuesQuery,
  useGetEventsDateTimeQuery,
  useGetTicketTypeQuery,

  useGetComboQtyDetailsQuery,
  useGetComboTypeDetailsQuery,
  useGetSessionTypeDetailsQuery,
} = CityWiseslice;
