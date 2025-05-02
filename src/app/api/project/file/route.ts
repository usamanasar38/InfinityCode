import { NextRequest } from "next/server";
import {
  getFileContent,
  writeFileContent
} from "../../utils/files";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const filePath = searchParams.get("filePath")!;
  const data = getFileContent(filePath);
  return new Response(
    JSON.stringify({
      data,
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}

export async function PUT(request: NextRequest) {
  const { filePath, content } = await request.json();
  const data = writeFileContent(filePath, content);
  return new Response(
    JSON.stringify({
      data,
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}
