import {NextResponse} from "next/server";
import {ConnectToDatabase} from "@/lib/database";

export async function GET(){
    await ConnectToDatabase();
    return new NextResponse(JSON.stringify({
        success: true,
        message: 'Hello from backend!'
    }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}