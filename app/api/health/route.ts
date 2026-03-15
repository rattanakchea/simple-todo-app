import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    name: "simple-todo",
    version: "0.1.0",
  });
}
