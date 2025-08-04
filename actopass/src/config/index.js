const CONFIG = {
  // BACK_URL: process.env.VITE_BACKEND_URL,
  // BACK_URL: "http://localhost:9000",
  // API_URL: import.meta.env.VITE_API_BASE_URL,

  MERCHANT_ID: import.meta.env.VITE_MERCHANT_ID,
  SALT_INDEX: import.meta.env.VITE_SALT_INDEX,
  SALT: import.meta.env.VITE_SALT,
  BASE_URL: import.meta.env.VITE_BASE_URL,
  PHONE_PE_PAY_URL: import.meta.env.VITE_PHONE_PE_PAY_URL,
  PHONE_PE_BASE_URL: import.meta.env.VITE_PHONE_PE_BASE_URL,

  RAZORPAY_KEY_ID: import.meta.env.VITE_RAZORPAY_KEY_ID,
};

export default CONFIG;
