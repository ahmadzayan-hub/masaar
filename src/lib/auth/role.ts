// Resolve the caller's app role for RBAC decisions in server code.
// The database policies are the real enforcement; this is for UX gating
// and for demo mode, where there is no Supabase session.
import { createClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { isExplicitDemoMode } from "@/lib/demo-mode";
import type { AppRole } from "@/lib/orders/lifecycle";

export async function getCurrentRole(): Promise<AppRole> {
  // Full local walkthrough only in explicit dev demo mode; a missing
  // Supabase env anywhere else must not silently grant owner.
  if (!hasSupabaseEnv()) return isExplicitDemoMode() ? "owner" : "readonly";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return "readonly";

  const { data } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  const role = data?.role as AppRole | undefined;
  return role && ["owner", "operator", "finance", "workshop", "readonly"].includes(role)
    ? role
    : "readonly";
}
