import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { JWT_SECRET, TOKEN_NAME } from "./config/env.config";
import { jwtVerify } from "jose";
import User from "@/lib/models/user";
import { ConnectToDatabase } from "./lib/database";

export const config = {
  matcher: ["/api/:path*"],
};

export default async function middleware(req) {
  try {
    if (req.url.includes("/api/auth")) {
      return NextResponse.next();
    }
    
    const cookie = await cookies();
    const token = cookie.get(TOKEN_NAME).value;

    if (!token) {
      return new NextResponse(
        JSON.stringify({ error: "Unauthorized Access" }),
        {
          status: 401,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const {
      payload: { id },
    } = await jwtVerify(token, new TextEncoder().encode(JWT_SECRET));
    console.log(id);

  

    return NextResponse.next();
  } catch (err) {
    console.log(err);
  }
}
