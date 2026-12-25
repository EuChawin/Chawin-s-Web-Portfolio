import { NextResponse } from "next/server";

const origoformUrl = (
  process.env.NEXT_PUBLIC_ORIGOFORM_URL || "https://origoform.vercel.app"
).replace(/\/+$/, "");

/**
 * Legacy commercial inquiry endpoint decommissioned after splitting Origoform
 * into its own standalone site. Use Origoform's hardened /api/inquiries instead.
 */
export async function POST() {
  return NextResponse.json(
    {
      error: "Commercial inquiries have moved to Origoform.",
      redirectUrl: `${origoformUrl}/start`,
    },
    { status: 410 }
  );
}
