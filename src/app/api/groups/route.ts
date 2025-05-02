import { groups } from "@/lib/data";
import { Group } from "@/types/types";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function GET() {
  return NextResponse.json({ data: groups });
}

export async function POST(request: Request) {
  const newGroup: Group = { id: uuidv4(), ...(await request.json()) };
  groups.push(newGroup);
  return NextResponse.json({ data: newGroup }, { status: 201 });
}

export async function PUT(request: Request) {
  const updatedGroup: Group = await request.json();
  const groupIndex = groups.findIndex((group) => group.id === updatedGroup.id);
  if (groupIndex === -1) {
    return NextResponse.json({ message: "Group not found" }, { status: 404 });
  }
  groups[groupIndex] = updatedGroup;
  return NextResponse.json({ data: groups[groupIndex] }, { status: 200 });
}

export async function DELETE(request: Request) {
  const { id } = await request.json();
  const index = groups.findIndex((g) => g.id === id);
  if (index !== -1) {
    groups.splice(index, 1);
    return NextResponse.json(null, { status: 204 });
  } else {
    return NextResponse.json({ message: "Group not found" }, { status: 404 });
  }
}
