import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { bearer, emailOTP, jwt, openAPI } from "better-auth/plugins";
import { prisma } from "@/lib/prisma";
import { nextCookies } from "better-auth/next-js";
import { polar, checkout, portal, usage } from "@polar-sh/better-auth";
import { createPolarCore } from "@polar-sh/sdk/2026-10";
import { Resend } from "resend";

function requiredEnv(name: string) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const appName = process.env.APP_NAME?.trim() || "Our App";
const appUrl = requiredEnv("BETTER_AUTH_URL").replace(/\/$/, "");
const resendFrom =
  process.env.RESEND_FROM_EMAIL?.trim() || "Auto <onboarding@resend.dev>";
const resend = new Resend(requiredEnv("RESEND_API_KEY"));
const polarAccessToken = process.env.POLAR_ACCESS_TOKEN?.trim();
const polarClient = polarAccessToken
  ? createPolarCore({
      accessToken: polarAccessToken,
      environment:
        process.env.POLAR_ENVIRONMENT === "production"
          ? "production"
          : "sandbox",
    })
  : null;
const polarProductId = process.env.POLAR_PRODUCT_ID?.trim();

if (polarAccessToken && !polarProductId) {
  throw new Error("Missing required environment variable: POLAR_PRODUCT_ID");
}

const trustedOrigins = [
  appUrl,
  ...(process.env.BETTER_AUTH_TRUSTED_ORIGINS?.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean) ?? []),
];

async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  const { error } = await resend.emails.send({
    from: resendFrom,
    to: [to],
    subject,
    html,
  });

  if (error) {
    throw new Error(`Resend failed: ${error.message}`);
  }
}

export const auth = betterAuth({
  appName,
  baseURL: appUrl,
  secret: requiredEnv("BETTER_AUTH_SECRET"),
  trustedOrigins,
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["credential"],
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    requireEmailVerification: true,
    resetPasswordTokenExpiresIn: 60 * 60,
    async sendResetPassword({ user, url }) {
      await sendEmail({
        to: user.email,
        subject: `Reset your ${appName} password`,
        html: `
          <h1>Reset your password</h1>
          <p>Choose a new password by following this secure link:</p>
          <p><a href="${url}">Reset password</a></p>
          <p>This link expires soon. If you did not request it, you can ignore this email.</p>
        `,
      });
    },
  },
  emailVerification: {
    autoSignInAfterVerification: true,
    async sendVerificationEmail({ user, url }) {
      await sendEmail({
        to: user.email,
        subject: `Verify your ${appName} email`,
        html: `
          <h1>Verify your email</h1>
          <p>Confirm your email address to finish creating your ${appName} account:</p>
          <p><a href="${url}">Verify email</a></p>
        `,
      });
    },
  },
  rateLimit: { enabled: true, window: 60, max: 20 },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    freshAge: 60 * 5,
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
    },
  },
  plugins: [
    emailOTP({
      expiresIn: 300,
      otpLength: 6,
      disableSignUp: true,
      async sendVerificationOTP({ email, otp, type }) {
        const copy =
          type === "sign-in"
            ? "sign in"
            : type === "email-verification"
              ? "verify your email"
              : "reset your password";

        await sendEmail({
          to: email,
          subject: `${otp} is your ${appName} verification code`,
          html: `
            <h1>Your verification code</h1>
            <p>Use this code to ${copy}: <strong>${otp}</strong></p>
            <p>The code expires in 5 minutes. If you did not request it, you can ignore this email.</p>
          `,
        });
      },
    }),
    ...(polarClient
      ? [
          polar({
            client: polarClient,
            createCustomerOnSignUp: true,
            use: [
              checkout({
                products: polarProductId
                  ? [
                      {
                        productId: polarProductId,
                        slug: "pro",
                      },
                    ]
                  : [],
                successUrl: `${appUrl}/success?checkout_id={CHECKOUT_ID}`,
                authenticatedUsersOnly: true,
              }),
              portal(),
              usage(),
            ],
          }),
        ]
      : []),
    bearer(),
    openAPI(),
    jwt(),
    nextCookies(),
  ],
});
