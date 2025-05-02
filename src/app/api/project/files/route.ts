import { createFilesTree, PROJECT_DIRECTORY } from "../../utils/files";

export async function GET() {
  return new Response(
    JSON.stringify({
      data: createFilesTree(PROJECT_DIRECTORY),
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}
