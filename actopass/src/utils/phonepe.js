export async function initiatePhonePePayment(data) {
  const res = await fetch("/api/phonepe/pay", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function checkPhonePeStatus(txId) {
  const res = await fetch(`/api/phonepe/status/${txId}`);
  return res.json();
}
