import { Suspense } from "react";
import { ResetPasswordForm } from "./reset-password-form";

type ResetPasswordSearchParams =
  PageProps<"/auth/reset-password">["searchParams"];

export default function ResetPasswordPage(
  props: PageProps<"/auth/reset-password">,
) {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-sm text-zinc-500">
          Preparing password reset...
        </p>
      }
    >
      <ResetPasswordContent searchParams={props.searchParams} />
    </Suspense>
  );
}

async function ResetPasswordContent({
  searchParams,
}: {
  searchParams: ResetPasswordSearchParams;
}) {
  const { token, error } = await searchParams;

  return (
    <ResetPasswordForm
      token={typeof token === "string" ? token : ""}
      invalidToken={error === "INVALID_TOKEN"}
    />
  );
}
