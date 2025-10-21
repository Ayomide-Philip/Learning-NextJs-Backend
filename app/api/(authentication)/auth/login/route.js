import { NextResponse } from "next/server";
import User from "@/lib/models/user";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_EXPIRES_IN, JWT_SECRET, TOKEN_NAME } from "@/config/env.config";
import { cookies } from "next/headers";
export async function POST(req) {
  try {
    const { email, password } = await req.json();
    const user = await User.findOne({ email });

    if (!user) {
      return new NextResponse(
        JSON.stringify({ error: "User does not exists" }),
        {
          status: 400,
          headers: {
            "content-type": "application/json",
          },
        }
      );
    }

    const checkPassword = await bcrypt.compare(password, user.password);
    if (!checkPassword) {
      return new NextResponse(JSON.stringify({ error: "Incorrect password" }), {
        status: 400,
        headers: {
          "content-type": "application/json",
        },
      });
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    const cookie = await cookies();
    cookie.set(TOKEN_NAME, token);

    return new NextResponse(
      JSON.stringify({
        user: {
          id: user._id,
        },
        token,
      }),
      {
        status: 200,
        headers: {
          "content-type": "application/json",
        },
      }
    );
  } catch (err) {
    console.log(err);
    return new NextResponse(JSON.stringify({ error: "An error occurred while logging you in" }), {
      status: 400,
      headers: {
        "content-type": "application/json",
      },
    });
  }
}
