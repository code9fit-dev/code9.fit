import { getMolliePayment } from "@/lib/payments/mollie";
import { setPurchaseStatus } from "@/lib/purchases";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KNOWN = ["paid", "failed", "canceled", "expired", "pending"] as const;

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const id = form?.get("id");
  if (typeof id !== "string" || !id.startsWith("tr_")) {
    return new Response("ignored", { status: 200 });
  }
  const payment = await getMolliePayment(id);
  const status = payment?.status as (typeof KNOWN)[number] | undefined;
  if (payment && status && (KNOWN as readonly string[]).includes(status)) {
    await setPurchaseStatus(id, status, status === "paid" ? new Date().toISOString() : null);
  }
  return new Response("ok", { status: 200 });
}
