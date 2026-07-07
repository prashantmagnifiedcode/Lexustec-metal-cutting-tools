import mongoose, { Schema, Document, Model } from "mongoose";

export interface IToken extends Document {
  userId: mongoose.Types.ObjectId;
  token: string; // Hashed token stored in DB
  type: "VERIFY_EMAIL" | "RESET_PASSWORD" | "REFRESH";
  expiresAt: Date;
  createdAt: Date;
}

const TokenSchema: Schema<IToken> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    token: {
      type: String,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      enum: ["VERIFY_EMAIL", "RESET_PASSWORD", "REFRESH"],
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// TTL index to automatically remove expired tokens
TokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const Token: Model<IToken> =
  mongoose.models.Token || mongoose.model<IToken>("Token", TokenSchema);
