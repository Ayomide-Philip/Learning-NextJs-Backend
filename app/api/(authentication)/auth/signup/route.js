import { NextResponse } from "next/server";
import User from "@/lib/models/user";
import { ConnectToDatabase } from "@/lib/database";
import { hashPassword } from "@/lib/utility/hashPassword";
import jwt from "jsonwebtoken";
import { JWT_EXPIRES_IN, JWT_SECRET, TOKEN_NAME } from "@/config/env.config";
import { cookies } from "next/headers";

export async function POST(req) {
  const cookie = await cookies();
  try {
    const { name, email, username, password } = await req.json();
    await ConnectToDatabase();
    // checking if the email exist in our db
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return new NextResponse(
        JSON.stringify({ error: "User already exists" }),
        {
          status: 401,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }
    // check if the username already exist in the database
    const existingUserName = await User.findOne({ username });
    if (existingUserName) {
      return new NextResponse(
        JSON.stringify({ error: "Username already exists" }),
        {
          status: 401,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }
    // error handling for the name passed
    if (!name || name.length < 5) {
      return new NextResponse(
        JSON.stringify({ error: "Name is required or less than 5 characters" }),
        {
          status: 400,
          headers: { "content-type": "application/json" },
        }
      );
    }
    // error handling for the email address passed
    if (!email || !email.includes("@") || email.length < 5) {
      return new NextResponse(JSON.stringify({ error: "Email is required" }), {
        status: 400,
        headers: { "content-type": "application/json" },
      });
    }
    // error handling for the username passed
    if (!username || username.length < 5) {
      return new NextResponse(
        JSON.stringify({
          error: "Username is required or less than 5 characters",
        }),
        {
          status: 400,
          headers: { "content-type": "application/json" },
        }
      );
    }
    // adding the user to the db
    const user = await User.create({
      name,
      email,
      username,
      password: await hashPassword(password),
    });
    // generating the token for the user
    const token = jwt.sign({ id: user._id }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    cookie.set(TOKEN_NAME, token);

    return new NextResponse(
      JSON.stringify({
        token,
        user: {
          id: user._id,
        },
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
    return new NextResponse(JSON.stringify({error:"An error occurred when signing you up"}), {
        status: 400,
        headers: {
            "content-type": "application/json",
        }
    })
  }
}
