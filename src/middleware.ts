import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, verifySession } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const noindex = (r: NextResponse) => { r.headers.set("X-Robots-Tag", "noindex, nofollow"); return r; };
  if (req.nextUrl.pathname === "/admin/login") return noindex(NextResponse.next());
  if (await verifySession(req.cookies.get(COOKIE)?.value)) return noindex(NextResponse.next());
  return noindex(NextResponse.redirect(new URL("/admin/login", req.url)));
}
export const config = { matcher: ["/admin/:path*"] };
