const API = "https://api.mollie.com/v2/payments";

export interface MollieCreate {
  amountCents: number;
  description: string;
  redirectUrl: string;
  webhookUrl?: string;
  metadata: Record<string, string>;
}

export async function createMolliePayment(input: MollieCreate): Promise<{ url: string; paymentId: string } | { error: string; status: number }> {
  const key = process.env.MOLLIE_API_KEY;
  if (!key) return { error: "Mollie isn't configured. Set MOLLIE_API_KEY.", status: 501 };

  const res = await fetch(API, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: { currency: "EUR", value: (input.amountCents / 100).toFixed(2) },
      description: input.description,
      redirectUrl: input.redirectUrl,
      ...(input.webhookUrl ? { webhookUrl: input.webhookUrl } : {}),
      metadata: input.metadata,
    }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) return { error: data?.detail ?? "Mollie rejected the payment.", status: 502 };
  const url = data?._links?.checkout?.href;
  if (!url) return { error: "Mollie did not return a checkout URL.", status: 502 };
  return { url, paymentId: String(data.id) };
}

export async function getMolliePayment(id: string) {
  const key = process.env.MOLLIE_API_KEY;
  if (!key) return null;
  const res = await fetch(`${API}/${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${key}` } });
  if (!res.ok) return null;
  return (await res.json()) as { id: string; status: string; amount: { value: string; currency: string }; metadata: Record<string, string> | null };
}
