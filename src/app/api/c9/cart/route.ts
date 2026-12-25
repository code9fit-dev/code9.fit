import { NextRequest, NextResponse } from "next/server";
import { cartLine, applyStudent } from "@/lib/c9-pricing";
import { isStudentCode, studentFrom, hasRedeemed } from "@/lib/c9-student";
import { checkPromo } from "@/lib/c9-promo";
import { clientFrom } from "@/lib/c9-client";

export const dynamic = "force-dynamic";

// GET /api/c9/cart?tier=premium&program=peachy-pump[&code=C9STUDY]   (subscription: &coaches=1|2|3)
// → { line, code?: { status, message } }   one line, priced on the server.
// Checkout must build the line the same way (cartLine + applyStudent) — never trust the browser's amount —
// and call redeemStudentCode(email) after a successful payment that used the code.
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const res = await cartLine(q.get("tier"), q.get("program"), q.get("coaches"));
  if ("error" in res) return NextResponse.json(res, { status: 400, headers: { "Cache-Control": "no-store" } });

  let line = res.line, code: { status: string; message: string } | undefined;
  const raw = q.get("code");
  if (raw) {
    const c = isStudentCode(raw);
    const student = studentFrom(req);
    if (!c) {                                            // not the student code → a promotion code?
      const r = await checkPromo(raw, line, clientFrom(req));
      if (r.ok) { line = r.line; code = { status: "applied", message: r.promo.label + " applied." }; }
      else code = { status: r.status, message: r.message };
    }
    else if (!student) code = { status: "needs_student", message: "This code is for students. Confirm your student email to use it." };
    else if (await hasRedeemed(student)) code = { status: "used", message: "This student email has already used the code." };
    else {
      const after = applyStudent(line, c);
      code = after.discount
        ? { status: "applied", message: "Student price applied." }
        : { status: "no_change", message: line.billing === "free" ? "Free is already free." : "Premium is already at its lowest price during the OG 33." };
      line = after;
    }
  }
  return NextResponse.json({ line, code }, { headers: { "Cache-Control": "no-store" } });
}
