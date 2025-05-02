import { DataServiceClient } from "@/lib/data-service-client";
import { Platform } from "@/types/types";
import { queryOptions, useQuery } from "@tanstack/react-query";

export const PLATFORMS_KEYS = {
    GET_PLATFORMS: "get-platforms",
}

export const getPlatformsQueryOptions = queryOptions({
  queryKey: [PLATFORMS_KEYS.GET_PLATFORMS],
  queryFn: async () => {
    const response = await DataServiceClient.get<Platform[]>(
      "/platforms"
    );
    return response.data;
  },
});

export const usePlatforms = () => {
  const platformsQuery = useQuery(getPlatformsQueryOptions);

  return {
    getPlatformsQueryOptions,
    platformsQuery,
  };
};
