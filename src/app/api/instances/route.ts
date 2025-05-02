import { instances } from "@/lib/data";
import { Instance } from "@/types/types";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function GET() {
  return NextResponse.json({ data: instances });
}

export async function POST(request: Request) {
  const newInstance: Instance = { id: uuidv4(), ...(await request.json()) };
  instances.push(newInstance);
  return NextResponse.json({ data: newInstance }, { status: 201 });
}

export async function PUT(request: Request) {
  const updatedInstance: Instance = await request.json();
  const index = instances.findIndex((i) => i.id === updatedInstance.id);
  if (index !== -1) {
    return NextResponse.json(
      { message: "Instance not found" },
      { status: 404 }
    );
  }
  instances[index] = updatedInstance;
  return NextResponse.json({ data: instances[index] });
}

export async function DELETE(request: Request) {
  const { id } = await request.json();
  const index = instances.findIndex((i) => i.id === id);
  if (index !== -1) {
    return NextResponse.json(
      { message: "Instance not found" },
      { status: 404 }
    );
  }
  instances.splice(index, 1);
  return NextResponse.json(null, { status: 204 });
}
