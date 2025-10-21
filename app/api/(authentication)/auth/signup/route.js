import { NextResponse } from "next/server";

export async function POST(req) {
  const { name, email, username, password } = await req.json();
  console.log(name, email, username, password);

  if (!name || name.length < 5) {
    return new NextResponse(
      JSON.stringify({ error: "Name is required or less than 5 characters" }),
      {
        status: 400,
        headers: { "content-type": "application/json" },
      }
    );
  }

  if (!email || !email.includes("@") || email.length < 5) {
    return new NextResponse(JSON.stringify({ error: "Email is required" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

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
}
