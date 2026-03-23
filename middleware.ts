import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const PROTECTED_ROUTES = ["/post", "/checkout", "/dashboard"];

export async function middleware(request: NextRequest) {
  const { response, supabase } = await updateSession(request);
  const needsAuth = PROTECTED_ROUTES.some((route) => request.nextUrl.pathname.startsWith(route));

  if (!needsAuth) return response;

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth";
    url.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
