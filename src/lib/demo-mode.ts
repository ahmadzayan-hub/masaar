// Explicit demo-mode gate. Demo data / demo writes are a local-development
// convenience only: they require BOTH an explicit opt-in flag AND a
// non-production NODE_ENV. A production deploy that is missing its Supabase
// environment must fail loudly instead of silently discarding writes while
// reporting success.
export function isExplicitDemoMode(
  env: Record<string, string | undefined> = process.env
): boolean {
  return env.NODE_ENV !== "production" && env.MASAAR_DEMO_MODE === "1";
}
