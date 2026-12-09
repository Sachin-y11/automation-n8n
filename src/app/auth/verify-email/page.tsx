import { Suspense } from "react";
import { VerifyEmailForm } from "./verify-email-form";

type VerifyEmailSearchParams = PageProps<"/auth/verify-email">["searchParams"];

export default function VerifyEmailPage(
  props: PageProps<"/auth/verify-email">,
) {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-sm text-zinc-500">
          Loading verification form...
        </p>
      }
    >
      <VerifyEmailContent searchParams={props.searchParams} />
    </Suspense>
  );
}

async function VerifyEmailContent({
  searchParams,
}: {
  searchParams: VerifyEmailSearchParams;
}) {
  const { email } = await searchParams;

  return (
    <VerifyEmailForm initialEmail={typeof email === "string" ? email : ""} />
  );
}
