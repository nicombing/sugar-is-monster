import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  signAdminPasscodeCookie,
  timingSafeEqualString,
} from "@/lib/mission-control/crypto";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/mission-control/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      mode?: "passcode" | "supabase";
      passcode?: string;
      email?: string;
      password?: string;
    };

    if (body.mode === "supabase" && isSupabaseConfigured()) {
      const supabase = await createServerSupabaseClient();
      if (!supabase || !body.email || !body.password) {
        return NextResponse.json({ error: "Email & kata sandi wajib diisi." }, { status: 400 });
      }
      const { error } = await supabase.auth.signInWithPassword({
        email: body.email,
        password: body.password,
      });
      if (error) {
        return NextResponse.json({ error: "Email atau kata sandi tidak cocok." }, { status: 401 });
      }
      return NextResponse.json({ ok: true });
    }

    const expectedPasscode = process.env.DASHBOARD_ADMIN_PASSCODE;
    if (!expectedPasscode) {
      return NextResponse.json(
        { error: "DASHBOARD_ADMIN_PASSCODE belum dikonfigurasi di server." },
        { status: 400 }
      );
    }

    if (!body.passcode || !timingSafeEqualString(body.passcode, expectedPasscode)) {
      return NextResponse.json({ error: "Kode akses tidak cocok." }, { status: 401 });
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_SESSION_COOKIE, signAdminPasscodeCookie(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Permintaan login tidak valid." }, { status: 400 });
  }
}

export async function DELETE() {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) await supabase.auth.signOut();
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(ADMIN_SESSION_COOKIE);
  return response;
}
