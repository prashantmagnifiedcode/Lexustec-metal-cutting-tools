import { NextResponse, NextRequest } from "next/server";
import dbConnect from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { Token } from "@/lib/models/Token";
import { hashToken } from "@/lib/utils/security";

export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json();

    if (!token) {
      return NextResponse.json({ error: "Token is required" }, { status: 400 });
    }

    const hashedToken = hashToken(token);

    await dbConnect();

    const dbToken = await Token.findOne({
      token: hashedToken,
      type: "VERIFY_EMAIL",
      expiresAt: { $gt: new Date() }
    });

    if (!dbToken) {
      return NextResponse.json({ error: "Invalid or expired token" }, { status: 400 });
    }

    const user = await User.findById(dbToken.userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    user.emailVerified = true;
    await user.save();

    await Token.deleteOne({ _id: dbToken._id });

    return NextResponse.json({ message: "Email verified successfully" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
