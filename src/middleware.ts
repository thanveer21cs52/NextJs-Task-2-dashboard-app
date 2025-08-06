import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;


  if (pathname === "/" ) {
    return NextResponse.next();
  }
  if(request.cookies.get("token")) {
    return NextResponse.next()}

  return NextResponse.redirect(new URL("/", request.url));
}


export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"], 
};
