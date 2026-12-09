import { ProtectedRoute } from "@/app/(dashboard)/protected-route";

export default function ExecutionPage() {
  return (
    <ProtectedRoute>
      <div>ExecutionPage</div>
    </ProtectedRoute>
  );
}
