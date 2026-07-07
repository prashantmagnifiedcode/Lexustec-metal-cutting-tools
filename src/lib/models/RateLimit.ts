import mongoose, { Schema, Document, Model } from "mongoose";

export interface IRateLimit extends Document {
  key: string; // IP or Email
  points: number;
  expireAt: Date;
}

const RateLimitSchema: Schema<IRateLimit> = new Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    points: {
      type: Number,
      required: true,
      default: 1,
    },
    expireAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Auto-delete when expired
RateLimitSchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

export const RateLimit: Model<IRateLimit> =
  mongoose.models.RateLimit || mongoose.model<IRateLimit>("RateLimit", RateLimitSchema);
