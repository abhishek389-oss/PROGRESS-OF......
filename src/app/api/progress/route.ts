import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Progress } from "@/models/Progress";

const KEY = "nimcet-2027";

export async function GET() {
  try {
    await connectDB();
    const doc = await Progress.findOne({ key: KEY }).lean();
    return NextResponse.json({
      checkedIds: doc ? (doc as { checkedIds?: string[] }).checkedIds || [] : [],
    });
  } catch (error) {
    console.error("GET /api/progress error:", error);
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await connectDB();

    if (Array.isArray(body.checkedIds)) {
      const uniqueIds = Array.from(
        new Set(body.checkedIds.filter((id: unknown) => typeof id === "string"))
      );
      const doc = await Progress.findOneAndUpdate(
        { key: KEY },
        { $set: { checkedIds: uniqueIds } },
        { upsert: true, new: true }
      ).lean();

      return NextResponse.json({
        checkedIds: (doc as { checkedIds?: string[] }).checkedIds || [],
      });
    }

    const { itemId, isDone } = body;
    if (!itemId || typeof isDone !== "boolean") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const update = isDone
      ? { $addToSet: { checkedIds: itemId } }
      : { $pull: { checkedIds: itemId } };

    const doc = await Progress.findOneAndUpdate(
      { key: KEY },
      update,
      { upsert: true, new: true }
    ).lean();

    return NextResponse.json({
      checkedIds: (doc as { checkedIds?: string[] }).checkedIds || [],
    });
  } catch (error) {
    console.error("POST /api/progress error:", error);
    return NextResponse.json({ error: "Failed to update progress" }, { status: 500 });
  }
}
