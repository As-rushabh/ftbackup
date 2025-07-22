const verifyOtp = async (mobile, otp) => {
  try {
    const response = await fetch(
      "https://actopass-react.onrender.com/gateway/auth/verify-otp",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, otp }),
      }
    );
    return await response.json();
  } catch (err) {
    console.error("verifyOtp error:", err);
    return { success: false, message: "Network error" };
  }
};

export default verifyOtp;
