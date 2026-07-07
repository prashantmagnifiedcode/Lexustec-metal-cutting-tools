import { NextResponse, NextRequest } from "next/server";
import dbConnect from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { Token } from "@/lib/models/Token";
import { hashPassword, hashToken, resetFailedAttempts } from "@/lib/utils/security";
import { ResetPasswordSchema } from "@/lib/validations/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = ResetPasswordSchema.safeParse(body);

    if (!validatedData.success) {
      return NextResponse.json({ error: "Invalid data", issues: validatedData.error.issues }, { status: 400 });
    }

    const { token, password } = validatedData.data;
    const hashedToken = hashToken(token);

    await dbConnect();

    const dbToken = await Token.findOne({
      token: hashedToken,
      type: "RESET_PASSWORD",
      expiresAt: { $gt: new Date() }
    });

    if (!dbToken) {
      return NextResponse.json({ error: "Invalid or expired token" }, { status: 400 });
    }

    const user = await User.findById(dbToken.userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Update password
    user.hashedPassword = await hashPassword(password);
    
    // If account was locked, unlock it
    user.failedLoginAttempts = 0;
    user.lockUntil = undefined;
    
    await user.save();

    // Delete used token (single-use)
    await Token.deleteOne({ _id: dbToken._id });

    // Also reset failed attempts tracker securely
    await resetFailedAttempts(user.email);

    return NextResponse.json({ message: "Password reset successfully" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
