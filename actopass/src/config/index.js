// const CONFIG = {
//   API_URL: import.meta.env.VITE_API_URL,
//   GUID: import.meta.env.VITE_GUID,
// };

const CONFIG = {
  // API_URL: "https://actopassapidev1.actoscript.com/",
  // API_URL: "https://actopassapidevcore.actoscript.com/",
  API_URL: "https://actopassapilivecore.actoscript.com/",
  // API_URL: "https://actopassliveapi.actopass.co.in/",
  baseUrl: window.location.origin,
  urlwebsite: "https://actopassweb.actoscript.com",
  merchantId: "TESTPGPAYUATX",
  saltKey: "b80c575a-a6b6-4c42-8e6b-9b22d35d894c",
  saltIndex: 1,
  phonePeApiUrl: "https://api-preprod.phonepe.com/apis/pg-sandbox",
  phonePePayUrl: "https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/pay",
  phonePeRedirectPath: "/phonepe-redirect",
};

export default CONFIG;
