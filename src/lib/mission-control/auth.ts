import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, verifyAdminPasscodeCookie } from "./crypto";
import { createServerSupabaseClient, isSupabaseConfigured } from "./supabase";

export function isDashboardAuthRequired(): boolean {
  return Boolean(process.env.DASHBOARD_ADMIN_PASSCODE) || isSupabaseConfigured();
}

export async function isDashboardAuthenticated(): Promise<boolean> {
  // If neither Supabase nor Admin Passcode is configured yet, allow local/preview setup mode
  if (!isDashboardAuthRequired()) {
    return true;
  }

  // 1. Check signed HttpOnly passcode cookie
  if (process.env.DASHBOARD_ADMIN_PASSCODE) {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
    if (verifyAdminPasscodeCookie(token)) {
      return true;
    }
  }

  // 2. Check Supabase Auth session
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      if (data.user) return true;
    }
  }

  return false;
}
