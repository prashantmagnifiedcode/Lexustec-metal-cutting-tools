import { NextResponse, NextRequest } from "next/server";
import dbConnect from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { Token } from "@/lib/models/Token";
import { hashPassword, generateToken, hashToken, checkRateLimit } from "@/lib/utils/security";
import { SignUpSchema } from "@/lib/validations/auth";
import { sendEmail } from "@/lib/utils/email";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "unknown";
    // Rate limit: 5 requests per 15 mins per IP for registration
    const isAllowed = await checkRateLimit(`register_${ip}`, 5, 15 * 60 * 1000);
    if (!isAllowed) {
      return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
    }

    const body = await req.json();
    const validatedData = SignUpSchema.safeParse(body);

    if (!validatedData.success) {
      return NextResponse.json({ error: "Invalid data", issues: validatedData.error.issues }, { status: 400 });
    }

    const { email, password } = validatedData.data;

    await dbConnect();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      // Return 200 to prevent email enumeration, or 400 with generic message
      return NextResponse.json({ error: "Email already in use" }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);
    
    const newUser = await User.create({
      email,
      hashedPassword,
      role: "user",
      emailVerified: false,
    });

    const verifyToken = generateToken();
    const hashedVerifyToken = hashToken(verifyToken);
    
    await Token.create({
      userId: newUser._id,
      token: hashedVerifyToken,
      type: "VERIFY_EMAIL",
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    });

    // Send verification email
    const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${verifyToken}`;
    // await sendEmail({
    //   to: email,
    //   subject: "Verify your email",
    //   html: `<p>Please verify your email by clicking the link below:</p><a href="${verifyUrl}">${verifyUrl}</a>`,
    // });

    return NextResponse.json({ message: "Registration successful. Please check your email to verify." }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
