import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import { GenerateCodeTool } from "../utils/ai-tools";
import { BuildCodeTool } from "../utils/ai-tools/build-code-tool";
import { createFluentFilesPaths } from "../utils/files";
import { SYSTEM_PROMPT } from "./config";

function errorHandler({ error }: { error: unknown }) {
  if (error == null) {
    console.error("unknown error");
    return;
  }

  if (typeof error === "string") {
    console.error(error);
    return;
  }

  if (error instanceof Error) {
    console.error(error.message);
    return;
  }
  console.error("Error in streamText", error);
}

function preparePrompt () {
  return [
    SYSTEM_PROMPT,
    `Here's list of all the fluent files in fluent project. Don't put generated files in 'src/fluent/generated' folder`,
    createFluentFilesPaths(),
  ].join("\n")
}

export async function POST(req: Request) {
  const { messages, tools } = await req.json();

  const result = streamText({
    model: openai.responses("gpt-4o"),
    messages,
    // forward system prompt and tools from the frontend
    system: preparePrompt(),
    tools: {
      generateCode: GenerateCodeTool,
      buildCode: BuildCodeTool,
    },
    maxSteps: 100,
    toolCallStreaming: true,
    onError: errorHandler,
  });

  return result.toDataStreamResponse();
}
