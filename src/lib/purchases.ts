import { getSupabaseAdminClient } from "@/lib/supabase/admin";

export type PurchaseTier = "One-Time" | "Subscription" | "Premium";

export interface NewPurchase {
  userId: string;
  tier: PurchaseTier;
  coachSlug: string | null;
  programSlug: string | null;
  amountCents: number;
}

export async function createPendingPurchase(input: NewPurchase): Promise<string | null> {
  const db = getSupabaseAdminClient();
  if (!db) return null;
  const { data, error } = await db
    .from("purchases")
    .insert({
      user_id: input.userId,
      tier: input.tier,
      coach_slug: input.coachSlug,
      program_slug: input.programSlug,
      amount_cents: input.amountCents,
    })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  return data.id as string;
}

export async function attachMolliePayment(purchaseId: string, molliePaymentId: string) {
  const db = getSupabaseAdminClient();
  if (!db) return;
  const { error } = await db
    .from("purchases")
    .update({ mollie_payment_id: molliePaymentId })
    .eq("id", purchaseId);
  if (error) throw new Error(error.message);
}

export async function setPurchaseStatus(
  molliePaymentId: string,
  status: "paid" | "failed" | "canceled" | "expired" | "pending",
  paidAt: string | null,
) {
  const db = getSupabaseAdminClient();
  if (!db) return;
  const { error } = await db
    .from("purchases")
    .update({ status, paid_at: paidAt })
    .eq("mollie_payment_id", molliePaymentId);
  if (error) throw new Error(error.message);
}
