import { NextResponse } from "next/server";
import Blog from "@/lib/models/blog";

export async function GET() {
  try {
    const blog = await Blog.find({});
    return new NextResponse(JSON.stringify({ blog }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(err);
    return new NextResponse(
      JSON.stringify({ error: "An error occurred while fetching all blogs" }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

export async function POST(request) {
  try {
    const { title, content, image } = await request.json();

    if (!title || title.length < 5) {
      return new NextResponse(
        JSON.stringify({ error: "Missing title or less than 5 characters" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    if (!content || content.length < 5) {
      return new NextResponse(
        JSON.stringify({ error: "Missing content or less than 5 characters" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    if (!image || image.length < 5) {
      return new NextResponse(
        JSON.stringify({ error: "Missing image or less than 5 characters" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const blog = await Blog.create({
      title,
      content,
      image,
      user: request.headers.get("id"),
    });

    return new NextResponse(JSON.stringify({ blog }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.log(err);
    return new NextResponse(
      JSON.stringify({ error: "An error occurred while creating blog" }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
