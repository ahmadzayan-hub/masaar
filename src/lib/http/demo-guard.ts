import { NextResponse } from "next/server";
import { hasSupabaseEnv } from "@/lib/supabase/server";
import { isExplicitDemoMode } from "@/lib/demo-mode";

/**
 * Guard for write routes that have a demo-mode echo fallback.
 * Returns null when the write may proceed (Supabase configured, or explicit
 * local demo mode). Otherwise returns a loud 500: the caller must return it
 * instead of an { ok: true, demo: true } response, so a misconfigured
 * production deploy can never appear to save data it discards.
 */
export function demoWriteBlock(route: string): NextResponse | null {
  if (hasSupabaseEnv() || isExplicitDemoMode()) return null;
  console.error(
    `[masaar] ${route}: Supabase environment is not configured ` +
      "(NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY). " +
      "Refusing demo write outside explicit local development " +
      "(MASAAR_DEMO_MODE=1, NODE_ENV != production). Nothing was saved."
  );
  return NextResponse.json(
    {
      ok: false,
      error:
        "Server misconfigured: Supabase environment is not configured. Nothing was saved.",
    },
    { status: 500 }
  );
}
