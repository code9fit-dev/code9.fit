import { getMolliePayment } from "@/lib/payments/mollie";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const id = form?.get("id");
  if (typeof id !== "string" || !id.startsWith("tr_")) {
    return new Response("ignored", { status: 200 });
  }
  const payment = await getMolliePayment(id);
  if (payment?.status === "paid") {
    // TODO(auth phase): persist the purchase (payment.metadata.tier / coachSlug / items) to the user's account.
  }
  return new Response("ok", { status: 200 });
}
