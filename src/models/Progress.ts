import mongoose, { Schema, model, models } from "mongoose";

const ProgressSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "nimcet-2027" },
    checkedIds: { type: [String], default: [] },
  },
  { timestamps: true }
);

if (models.Progress && !models.Progress.schema.path("key")) {
  delete mongoose.models.Progress;
}

export const Progress = models.Progress || model("Progress", ProgressSchema);
