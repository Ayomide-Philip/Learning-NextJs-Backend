import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { TOKEN_NAME } from "./config/env.config";

export const config = {
  matcher: ["/api/:path*"],
};

export default async function middleware(req) {
  if (req.url.includes("/api/auth")) {
    return NextResponse.next();
  }
  const cookie = await cookies();
  console.log(cookie);
  return NextResponse.next();
}
