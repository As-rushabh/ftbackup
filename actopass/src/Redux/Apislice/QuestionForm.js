import { api } from "../Api";

export const EventSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    getEventMaster: builder.query({
      query: (EventMasterid) => `api/HomeScreen/EventMaster/${EventMasterid}`,
    }),

    uploadBase64Image: builder.mutation({
      query: (base64Image) => ({
        url: "api/HomeScreen/Base64ConvertImage",
        method: "POST",
        body: { base64ImageGet: base64Image },
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),

    submitEventAnswers: builder.mutation({
      query: (answerPayload) => ({
        url: "api/HomeScreen/EventMaster/Multiple_answer",
        method: "POST",
        body: answerPayload,
        headers: {
          "Content-Type": "application/json",
        },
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
