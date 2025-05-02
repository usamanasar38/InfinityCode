import { platforms } from "@/lib/data";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  return NextResponse.json({
    data: platforms,
  });
}
