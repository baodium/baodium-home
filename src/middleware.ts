import { NextResponse, type NextRequest } from "next/server";
import {
  APEX_HOST,
  APEX_ORIGIN,
  LABS_HOST,
  WWW_HOST,
  apexLocation,
  mapLabsHostPath,
  mapLegacyPath,
} from "@/lib/redirects";

function hostOf(request: NextRequest): string {
  const raw =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    "";
  return raw.split(":")[0]?.toLowerCase() ?? "";
}

export function middleware(request: NextRequest) {
  const host = hostOf(request);
  const { pathname, search } = request.nextUrl;

  if (host === WWW_HOST) {
    const url = new URL(`${APEX_ORIGIN}${pathname}${search}`);
    return NextResponse.redirect(url, 308);
  }

  if (host === LABS_HOST) {
    const mapped = mapLabsHostPath(pathname);
    const location = apexLocation(mapped) + search;
    return NextResponse.redirect(location, 308);
  }

  // Local / preview: allow Host override tests without touching loopback pages.
  if (host !== APEX_HOST && host !== "127.0.0.1" && host !== "localhost") {
    return NextResponse.next();
  }

  const renamed = mapLegacyPath(pathname);
  if (renamed) {
    return NextResponse.redirect(apexLocation(renamed) + search, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Skip Next internals and static assets; run on every public page path.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|mjs|map|txt|xml|woff2?)$).*)",
  ],
};
