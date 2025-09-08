// import { api } from "../Api";

// export const ticketSlice = api.injectEndpoints({
//   endpoints: (builder) => ({
//     getUserTickets: builder.query({

//       query: ({ mobile, type = "Upcoming" }) =>
//         `gateway/tickets/${mobile}/${type}`,
//     }),
//     getTicketById: builder.query({
//       query: (BookTicketid) => `gateway/ticket/${BookTicketid}`,
//     }),

//     getTicketSessionType: builder.query({
//       query: ({ eventMasterId }) =>
//         `/gateway/ticket/session/types/${eventMasterId}`,
//     }),
//   }),
//   overrideExisting: true,
// });

// export const {
//   useGetUserTicketsQuery,
//   useGetTicketByIdQuery,
//   useGetTicketSessionTypeQuery,
// } = ticketSlice;

import { api } from "../Api";

export const ticketSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    getUserTickets: builder.query({
      query: ({ mobile, type = "Upcoming" }) =>
        `gateway/tickets/${mobile}/${type}`,
    }),
    getTicketById: builder.query({
      query: (BookTicketid) => `gateway/ticket/${BookTicketid}`,
    }),
    getTicketSessionType: builder.query({
      query: ({ eventMasterId }) =>
        `/gateway/ticket/session/types/${eventMasterId}`,
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetUserTicketsQuery,
  useGetTicketByIdQuery,
  useGetTicketSessionTypeQuery,
} = ticketSlice;
