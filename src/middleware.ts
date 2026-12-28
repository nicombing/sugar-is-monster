import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const ADMIN_SESSION_COOKIE = "sim_mc_session";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isDashboardPage = pathname.startsWith("/dashboard") && pathname !== "/dashboard/login";
  const isDashboardApi =
    pathname.startsWith("/api/dashboard") && !pathname.startsWith("/api/dashboard/auth");

  if (!isDashboardPage && !isDashboardApi) {
    return NextResponse.next();
  }

  const supabaseEnabled = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const passcodeEnabled = Boolean(process.env.DASHBOARD_ADMIN_PASSCODE);

  // Local / pre-configuration preview mode when no auth provider is set yet
  if (!supabaseEnabled && !passcodeEnabled) {
    return NextResponse.next();
  }

  // Check passcode cookie presence (full HMAC verification also runs in server handlers/layouts)
  if (passcodeEnabled) {
    const hasPasscodeCookie = Boolean(request.cookies.get(ADMIN_SESSION_COOKIE)?.value);
    if (hasPasscodeCookie) {
      return NextResponse.next();
    }
  }

  // Check Supabase session in Edge middleware
  if (supabaseEnabled) {
    const response = NextResponse.next({ request });
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              request.cookies.set(name, value);
              response.cookies.set(name, value, options);
            });
          },
        },
      }
    );

    const { data } = await supabase.auth.getUser();
    if (data.user) {
      return response;
    }
  }

  if (isDashboardApi) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const loginUrl = new URL("/dashboard/login", request.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/dashboard/:path*"],
};
