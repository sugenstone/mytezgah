import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const items = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, url: true, name: true, type: true, size: true },
  });
  return NextResponse.json(items);
}
