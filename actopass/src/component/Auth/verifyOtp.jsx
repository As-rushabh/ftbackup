export const verifyOtp = (mobile, otp) =>
  fetch("/gateway/auth/verify-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mobile, otp }),
  }).then((res) => res.json());
