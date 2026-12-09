import { ProtectedRoute } from "@/app/(dashboard)/protected-route";

type Props = {
  params: Promise<{
    executionsId: string;
  }>;
};

export default function ExecutionsIdPage({ params }: Props) {
  return (
    <ProtectedRoute>
      <ExecutionDetails params={params} />
    </ProtectedRoute>
  );
}

async function ExecutionDetails({ params }: Props) {
  const { executionsId } = await params;

  return <div>ExecutionsIdPage :{executionsId}</div>;
}
