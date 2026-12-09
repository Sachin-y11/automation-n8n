import { TRPCError, initTRPC } from "@trpc/server";
import superjson from "superjson";
import { auth } from "@/lib/auth";

export const createTRPCContext = async ({ headers }: { headers: Headers }) => ({
  headers,
  session: await auth.api.getSession({ headers }),
});

const t = initTRPC
  .context<Awaited<ReturnType<typeof createTRPCContext>>>()
  .create({
    transformer: superjson,
  });

export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  const { session } = ctx;
  if (!session) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  if (!session.user.emailVerified) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Email verification required",
    });
  }

  return next({ ctx: { ...ctx, session } });
});

export const premiumProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (!process.env.POLAR_ACCESS_TOKEN?.trim()) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Premium subscription verification is not configured.",
    });
  }

  const customerState = await auth.api.state({ headers: ctx.headers });
  if (customerState.active_subscriptions.length === 0) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "An active subscription is required.",
    });
  }

  return next({ ctx });
});
