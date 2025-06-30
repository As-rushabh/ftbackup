import { api } from "../Api";

export const EventSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    getEventMaster: builder.query({
      query: (EventMasterid) => `gateway/event/${EventMasterid}`,
    }),

    uploadBase64Image: builder.mutation({
      query: (base64Image) => ({
        url: "gateway/event/upload-image",
        method: "POST",
        body: { base64ImageGet: base64Image },
      }),
    }),

    submitEventAnswers: builder.mutation({
      query: (answerPayload) => ({
        url: "gateway/event/submit-answers",
        method: "POST",
        body: answerPayload,
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetEventMasterQuery,
  useUploadBase64ImageMutation,
  useSubmitEventAnswersMutation,
} = EventSlice;
