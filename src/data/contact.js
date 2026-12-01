export async function submitContact(formData) {
  formData.append("access_key", "ce277496-dafd-41c9-8761-c764cc7273fd");
  const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
  return { ok: response.ok, data: await response.json() };
}
