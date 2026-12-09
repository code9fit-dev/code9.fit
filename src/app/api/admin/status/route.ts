export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Reports which server keys are configured (booleans only — never the values). */
export async function GET() {
  return Response.json({
    anthropic: !!process.env.ANTHROPIC_API_KEY,
    mollie: !!process.env.MOLLIE_API_KEY,
    supabase: !!(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ),
  });
}
