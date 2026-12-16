export type BookingReceipt = { bookingId: string; timestamp: string };
export type BookingAttempt = { payload: string; id: string };
export const BOOKING_FALLBACK = "We couldn’t confirm your request. Please try again or contact us on WhatsApp.";

export async function submitBooking(
  fields: Record<string, unknown>,
  attempt: { current: BookingAttempt | null },
): Promise<BookingReceipt> {
  const payload = JSON.stringify(fields);
  if (attempt.current?.payload !== payload) {
    attempt.current = { payload, id: crypto.randomUUID() };
  }

  const response = await fetch("/api/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(20000),
    body: JSON.stringify({ ...fields, requestId: attempt.current.id }),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.success !== true ||
      typeof result.bookingId !== "string" || !result.bookingId.trim() ||
      typeof result.timestamp !== "string" || !result.timestamp.trim()) {
    throw new Error(BOOKING_FALLBACK);
  }
  attempt.current = null;
  return { bookingId: result.bookingId, timestamp: result.timestamp };
}
