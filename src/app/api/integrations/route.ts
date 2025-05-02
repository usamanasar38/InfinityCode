// app/api/integrations/route.ts
import { integrations } from "@/lib/data";
import { Integration } from "@/types/types";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function GET() {
  return NextResponse.json({
    data: integrations,
  });
}

export async function POST(request: Request) {
  const newIntegration: Integration = {
    id: uuidv4(),
    ...(await request.json()),
  };
  integrations.push(newIntegration);
  return NextResponse.json(
    {
      data: newIntegration,
    },
    { status: 201 }
  );
}

export async function PUT(request: Request) {
  const updatedIntegration: Integration = await request.json();
  const index = integrations.findIndex((i) => i.id === updatedIntegration.id);
  if (index === -1) {
    return NextResponse.json(
      { message: "Integration not found" },
      { status: 404 }
    );
  }
  integrations[index] = updatedIntegration;
  return NextResponse.json({
    data: integrations[index],
  });
}

export async function DELETE(request: Request) {
  const { id } = await request.json();
  const index = integrations.findIndex((i) => i.id === id);
  if (index === -1) {
    return NextResponse.json(
      { message: "Integration not found" },
      { status: 404 }
    );
  }
  integrations.splice(index, 1);
  return NextResponse.json(null, { status: 204 });
}
