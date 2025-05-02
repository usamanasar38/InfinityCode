import { exec } from "child_process";
import { NextResponse } from "next/server";
import { promisify } from "util";
import { buildAndDeployCode, buildCode } from "../../../utils/commands";

const execAsync = promisify(exec);

const authAlias = process.env.AUTH_ALIAS;

export async function POST() {
  const result = await buildCode();
  return NextResponse.json({
    data: result,
  });
}

export async function PUT() {
  const result = await buildAndDeployCode();
  return NextResponse.json({
    data: result,
  });
}
