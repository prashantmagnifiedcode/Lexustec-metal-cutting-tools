import { NextResponse, NextRequest } from "next/server";
import dbConnect from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { Token } from "@/lib/models/Token";
import { generateToken, hashToken, checkRateLimit } from "@/lib/utils/security";
import { ForgotPasswordSchema } from "@/lib/validations/auth";
import { sendEmail } from "@/lib/utils/email";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const isAllowed = await checkRateLimit(`forgot_password_${ip}`, 3, 15 * 60 * 1000); // 3 attempts per 15 min
    if (!isAllowed) {
      return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
    }

    const body = await req.json();
    const validatedData = ForgotPasswordSchema.safeParse(body);

    if (!validatedData.success) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }

    const { email } = validatedData.data;

    await dbConnect();

    const user = await User.findOne({ email });
    
    // Always return the same message to prevent email enumeration
    const genericMessage = "If an account with that email exists, we have sent a password reset link.";

    if (!user) {
      return NextResponse.json({ message: genericMessage }, { status: 200 });
    }

    // Optional: Rate limit per user email as well
    const emailAllowed = await checkRateLimit(`forgot_password_email_${email}`, 3, 15 * 60 * 1000);
    if (!emailAllowed) {
       return NextResponse.json({ message: genericMessage }, { status: 200 });
    }

    // Invalidate existing reset tokens
    await Token.deleteMany({ userId: user._id, type: "RESET_PASSWORD" });

    const resetToken = generateToken();
    const hashedResetToken = hashToken(resetToken);
    
    // Token expires in 15 minutes
    await Token.create({
      userId: user._id,
      token: hashedResetToken,
      type: "RESET_PASSWORD",
      expiresAt: new Date(Date.now() + 15 * 60 * 1000), 
    });

    // Send reset email
    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`;
    await sendEmail({
      to: email,
      subject: "Reset your password",
      html: `<p>You requested a password reset. Click the link below to reset it (expires in 15 minutes):</p><a href="${resetUrl}">${resetUrl}</a>`,
    });

    return NextResponse.json({ message: genericMessage }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
