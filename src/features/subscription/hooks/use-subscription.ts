import { authClient } from "@/lib/auth-client";
import { useQuery } from "@tanstack/react-query";

export const useSubscription = () => {
  return useQuery({
    queryKey: ["subscription"],
    queryFn: async () => {
      const { data } = await authClient.customer.state();
      return data;
    },
  });
};

export const useHasActiveSubscription = () => {
  const { data: customerState, isLoading } = useSubscription();

  const hasActiveSubcription =
    customerState?.active_subscriptions &&
    customerState.active_subscriptions.length > 0;

  return {
    hasActiveSubcription,
    isLoading,
  };
};
