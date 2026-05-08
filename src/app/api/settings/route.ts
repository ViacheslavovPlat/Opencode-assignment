import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    let settings = await prisma.uiSetting.findFirst();

    if (!settings) {
      settings = await prisma.uiSetting.create({ data: {} });
    }

    return NextResponse.json({
      disableButton1: settings.disableButton1,
      disableButton2: settings.disableButton2,
      disableButton3: settings.disableButton3,
      disableField1: settings.disableField1,
      disableField2: settings.disableField2,
      hideTable: settings.hideTable,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch settings" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      disableButton1,
      disableButton2,
      disableButton3,
      disableField1,
      disableField2,
      hideTable,
    } = body;

    if (
      typeof disableButton1 !== "boolean" ||
      typeof disableButton2 !== "boolean" ||
      typeof disableButton3 !== "boolean" ||
      typeof disableField1 !== "boolean" ||
      typeof disableField2 !== "boolean" ||
      typeof hideTable !== "boolean"
    ) {
      return NextResponse.json(
        { error: "All fields must be boolean" },
        { status: 400 }
      );
    }

    let settings = await prisma.uiSetting.findFirst();

    if (settings) {
      settings = await prisma.uiSetting.update({
        where: { id: settings.id },
        data: {
          disableButton1,
          disableButton2,
          disableButton3,
          disableField1,
          disableField2,
          hideTable,
        },
      });
    } else {
      settings = await prisma.uiSetting.create({
        data: {
          disableButton1,
          disableButton2,
          disableButton3,
          disableField1,
          disableField2,
          hideTable,
        },
      });
    }

    return NextResponse.json({
      disableButton1: settings.disableButton1,
      disableButton2: settings.disableButton2,
      disableButton3: settings.disableButton3,
      disableField1: settings.disableField1,
      disableField2: settings.disableField2,
      hideTable: settings.hideTable,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update settings" },
      { status: 500 }
    );
  }
}
