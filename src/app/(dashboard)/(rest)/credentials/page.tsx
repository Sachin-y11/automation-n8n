import { ProtectedRoute } from "@/app/(dashboard)/protected-route";

export default function CredentialPage() {
  return (
    <ProtectedRoute>
      <div>CredentialPage</div>
    </ProtectedRoute>
  );
}
