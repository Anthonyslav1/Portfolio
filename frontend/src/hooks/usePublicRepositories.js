import { useQuery } from "@tanstack/react-query";
import snapshot from "@/data/repositories.json";
import { publicRepositories } from "@/lib/github.mjs";

export function usePublicRepositories() {
  return useQuery({
    queryKey: ["public-repositories", "Anthonyslav1"],
    queryFn: ({ signal }) => publicRepositories(fetch, AbortSignal.any([signal, AbortSignal.timeout(30000)])),
    initialData: snapshot,
    initialDataUpdatedAt: 0,
    staleTime: 60_000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchInterval: 5 * 60_000,
    refetchIntervalInBackground: false,
    retry: false,
  });
}
