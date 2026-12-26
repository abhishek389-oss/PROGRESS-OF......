import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "../../../lib/db";

const ItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
  },
  { timestamps: true }
);

const Item = mongoose.models.Item || mongoose.model("Item", ItemSchema);

// डेटा लाने के लिए
export async function GET() {
  try {
    await connectDB();
    const items = await Item.find().sort({ createdAt: -1 });
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ error: "डेटा नहीं मिल पाया" }, { status: 500 });
  }
}

// डेटा सेव करने के लिए
export async function POST(req: Request) {
  try {
    await connectDB();
    const { title } = await req.json();
    const created = await Item.create({ title });
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "डेटा सेव नहीं हो पाया" }, { status: 500 });
  }
}
