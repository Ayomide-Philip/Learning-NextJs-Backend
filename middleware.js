import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { JWT_SECRET, TOKEN_NAME } from "./config/env.config";
import { jwtVerify } from "jose";
import { ConnectToDatabase } from "@/lib/database";
import User from "@/lib/models/user";

export const config = {
  matcher: ["/api/:path*"],
};

export const runtime = "nodejs";

export async function middleware(req) {
  await ConnectToDatabase();
  try {
    if (req.url.includes("/api/auth")) {
      return NextResponse.next();
    }

    const cookie = await cookies();
    const token = cookie.get(TOKEN_NAME)?.value;

    if (!token) {
      return new NextResponse(
        JSON.stringify({ error: "Unauthorized Access" }),
        {
          status: 401,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const verifytoken = await jwtVerify(
      token,
      new TextEncoder().encode(JWT_SECRET)
    );
    console.log(verifytoken);

    const user = await User.findById(verifytoken?.payload?.id).select("_id");

    if (!user) {
      return new NextResponse(JSON.stringify({ error: "User Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const response = NextResponse.next();
    response.headers.set("id", user._id.toString());
    return response;
  } catch (err) {
    if (err.code === "ERR_JWT_EXPIRED") {
      return new NextResponse(JSON.stringify({ error: "Session Expired" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new NextResponse(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
}
