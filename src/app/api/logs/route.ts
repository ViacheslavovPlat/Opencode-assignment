import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { page, fieldName, value, message } = body;

    if (!page || typeof page !== "string") {
      return NextResponse.json(
        { error: "page is required and must be a string" },
        { status: 400 }
      );
    }

    if (!fieldName || typeof fieldName !== "string") {
      return NextResponse.json(
        { error: "fieldName is required and must be a string" },
        { status: 400 }
      );
    }

    if (typeof value !== "string") {
      return NextResponse.json(
        { error: "value is required and must be a string" },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "message is required and must be a string" },
        { status: 400 }
      );
    }

    const log = await prisma.errorLog.create({
      data: { page, fieldName, value, message },
    });

    return NextResponse.json(log, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create log entry" },
      { status: 500 }
    );
  }
}
