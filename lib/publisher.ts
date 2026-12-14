// Verification and seller declaration are independent of serving ads.
export function validPublisher(value?: string): value is string {
  return !!value && /^ca-pub-\d{16}$/.test(value);
}
export function adConfigured(
  client?: string,
  slot?: string,
  approved?: string,
) {
  return (
    approved === "yes" && validPublisher(client) && /^\d+$/.test(slot || "")
  );
}
export function publicInbox(value?: string) {
  const email = value?.trim();
  return email && /^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)
    ? email
    : null;
}
