import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import dbConnect from "./lib/db/mongodb";
import { User } from "./lib/models/User";
import { verifyPassword, handleFailedAttempt, resetFailedAttempts, isAccountLocked } from "./lib/utils/security";
import { SignInSchema } from "./lib/validations/auth";

export const { auth, signIn, signOut, handlers: { GET, POST } } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = SignInSchema.safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          
          await dbConnect();
          
          // Check lockout
          const locked = await isAccountLocked(email);
          if (locked) {
            throw new Error("Account is temporarily locked due to too many failed attempts. Please try again later.");
          }

          const user = await User.findOne({ email }).select("+hashedPassword");
          
          if (!user || !user.hashedPassword) {
            await handleFailedAttempt(email); // Keep generic response time consistent if possible, though here we just record it
            return null; // Return generic error
          }

          // if (!user.emailVerified) {
          //   throw new Error("Please verify your email before logging in.");
          // }

          const passwordsMatch = await verifyPassword(password, user.hashedPassword);

          if (passwordsMatch) {
            await resetFailedAttempts(email);
            return {
              id: user._id.toString(),
              email: user.email,
              role: user.role,
            };
          } else {
            await handleFailedAttempt(email);
          }
        }

        return null;
      },
    }),
  ],
});
