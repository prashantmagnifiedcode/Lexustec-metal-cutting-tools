import bcrypt from "bcrypt";
import crypto from "crypto";
import dbConnect from "../db/mongodb";
import { RateLimit } from "../models/RateLimit";
import { User } from "../models/User";

const SALT_ROUNDS = 12;

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function checkRateLimit(key: string, limit: number, windowMs: number): Promise<boolean> {
  await dbConnect();
  
  const now = new Date();
  const expireAt = new Date(now.getTime() + windowMs);

  const rateLimit = await RateLimit.findOneAndUpdate(
    { key },
    { 
      $inc: { points: 1 },
      $setOnInsert: { expireAt }
    },
    { upsert: true, new: true }
  );

  if (rateLimit.points > limit) {
    return false; // Rate limit exceeded
  }
  return true; // Allowed
}

export async function handleFailedAttempt(email: string) {
  await dbConnect();
  
  const user = await User.findOne({ email });
  if (!user) return; // Don't reveal if user exists

  user.failedLoginAttempts += 1;

  // Lock out after 5 failed attempts
  if (user.failedLoginAttempts >= 5) {
    // Lock for 15 minutes
    user.lockUntil = new Date(Date.now() + 15 * 60 * 1000);
  }

  await user.save();
}

export async function resetFailedAttempts(email: string) {
  await dbConnect();
  await User.updateOne(
    { email },
    { $set: { failedLoginAttempts: 0, lockUntil: undefined } }
  );
}

export async function isAccountLocked(email: string): Promise<boolean> {
  await dbConnect();
  const user = await User.findOne({ email });
  if (!user) return false;

  if (user.lockUntil && user.lockUntil > new Date()) {
    return true; // Still locked
  }

  if (user.lockUntil && user.lockUntil <= new Date()) {
    // Lock expired, reset
    user.failedLoginAttempts = 0;
    user.lockUntil = undefined;
    await user.save();
  }

  return false;
}
