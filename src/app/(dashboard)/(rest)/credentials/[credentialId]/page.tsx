import { ProtectedRoute } from "@/app/(dashboard)/protected-route";

type Props = {
  params: Promise<{
    credentialId: string;
  }>;
};

export default function CredentialIdPage({ params }: Props) {
  return (
    <ProtectedRoute>
      <CredentialDetails params={params} />
    </ProtectedRoute>
  );
}

async function CredentialDetails({ params }: Props) {
  const { credentialId } = await params;

  return <div>CredentialIdPage :{credentialId}</div>;
}
