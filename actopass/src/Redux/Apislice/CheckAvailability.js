import { api } from "../Api";

export const checkAvailabilitySlice = api.injectEndpoints({
  tagTypes: ["CheckAvailability"],
  endpoints: (builder) => ({
    checkAvailability: builder.mutation({
      query: ({
        eventId,
        date,
        totalTickets,
        SubDeatils,
        mobileNumber,
        name,
        email,

        total,
        paymentAmount,
        DeviceType,
        discountPayload = {},
      }) => ({
        url: "gateway/availability/single",
        method: "POST",
        body: {
          EventMasterid: eventId,
          BookingDate: date,
          MobileNo: mobileNumber || "",
          BookTicket_Name: name || "",
          TotalTicketQty: totalTickets,
          SubDeatils: SubDeatils.map((ticket) => ({
            EventMasterid: eventId,
            BookingQty: ticket.quantity,
            TicketTypeid: ticket.ticketTypeid,
            EventPriceSchedularId: ticket.EventPriceSchedularId,
            TicketAmount: ticket.TicketAmount ?? 0,
            GSTPercentage: ticket.GSTPercentage || 0,
            GstPrice: ticket.GstPrice || 0,
            WithoutGstPrice: ticket.WithoutGstPrice || 0,
            EventMaster_Seatins: ticket.EventMaster_Seatins || "",
          })),
          TotalBookingAmount: total,
          EmailId: email || "",
          FinalAmount: paymentAmount,
          DeviceType: DeviceType,
          ...discountPayload,
        },
      }),
    }),

    checkAvailabilitySeasonPass: builder.mutation({
      query: ({
        eventId,
        totalTickets,
        SubDeatils,
        organizerId,

        mobileNumber,
        name,
        email,

        total,
        paymentAmount,
        DeviceType,
        discountPayload = {},
      }) => ({
        url: "gateway/availability/season",
        method: "POST",
        body: {
          EventMasterid: eventId,
          TotalTicketQty: totalTickets,
          MobileNo: mobileNumber || "",
          BookTicket_Name: name || "",
          TotalBookingAmount: total,
          EmailId: email || "",
          FinalAmount: paymentAmount,
          DeviceType: DeviceType,
          ...discountPayload,
          SubDeatils: SubDeatils.map((ticket) => ({
            EventMasterid: eventId,
            OrganizerLoginId: organizerId,
            BookingQty: ticket.quantity,
            TicketTypeid: ticket.ticketTypeid,
            EventMaster_SessionTypeid: ticket.sessionTypeid,
            EventPriceSchedularId: ticket.EventPriceSchedularId,
            BookingAmount: ticket.BookingAmount ?? 0,
            GSTPercentage: ticket.GSTPercentage || 0,
            GstPrice: ticket.GstPrice || 0,
            WithoutGstPrice: ticket.WithoutGstPrice || 0,
            EventMaster_Seatins: ticket.EventMaster_Seatins || "",
          })),
        },
      }),
    }),

    checkAvailabilityComboPass: builder.mutation({
      query: ({
        eventId,
        date,
        totalTickets,
        SubDeatils,
        organizerId,
        mobileNumber,
        name,
        email,

        total,
        paymentAmount,
        DeviceType,
        discountPayload = {},
      }) => ({
        url: "gateway/availability/combo",
        method: "POST",
        body: {
          // EventMasterid: eventId,
          // TotalTicketQty: totalTickets,
          // OrganizerLoginId: organizerId,
          // BookDate: date,
          // SubDeatils: SubDeatils.map((ticket) => ({
          //   EventMasterid: eventId,
          //   OrganizerLoginId: organizerId,
          //   BookingQty: ticket.quantity,
          //   TicketTypeid: ticket.ticketTypeid,
          //   EventMaster_ComoboTypeid: ticket.comboTypeid,
          //   EventMaster_Seatins: ticket.EventMaster_Seatins,
          // })),

          EventMasterid: eventId,
          BookingDate: date,
          MobileNo: mobileNumber || "",
          BookTicket_Name: name || "",
          TotalTicketQty: totalTickets,
          TotalBookingAmount: total,
          CouponcodeMasterid: 0,
          SubDeatils: SubDeatils.map((ticket) => ({
            EventMasterid: eventId,
            OrganizerLoginid: organizerId,
            BookingQty: ticket.quantity,
            TicketTypeid: ticket.ticketTypeid,

            EventPriceSchedularId: ticket.EventPriceSchedularId,

            EventMaster_ComoboTypeid: ticket.comboTypeid,

            BookingAmount: ticket.BookingAmount ?? 0,
            PerTicketAmount: ticket.PerTicketAmount ?? 0,
            PerTicketComboDiscount: ticket.PerTicketComboDiscount ?? 0,
            GSTPercentage: ticket.GSTPercentage || 0,
            GstPrice: ticket.GstPrice || 0,
            WithoutGstPrice: ticket.WithoutGstPrice || 0,
            EventMaster_Seatins: ticket.EventMaster_Seatins || "",
          })),
          EmailId: email || "",
          FinalAmount: paymentAmount,
          DeviceType: DeviceType,
          ...discountPayload,
        },
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useCheckAvailabilityMutation,
  useCheckAvailabilitySeasonPassMutation,
  useCheckAvailabilityComboPassMutation,
} = checkAvailabilitySlice;
