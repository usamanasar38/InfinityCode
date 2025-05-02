import { DataServiceClient } from "@/lib/data-service-client";
import { IntegrationSchemaType } from "@/schemas/integrations";
import { Integration } from "@/types/types";
import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const INTEGRATIONS_KEYS = {
  GET_INTEGRATIONS: "get-integrations",
  ADD_INTEGRATION: "add-integration",
  UPDATE_INTEGRATION: "update-integration",
  DELETE_INTEGRATION: "delete-integration",
};

export const getIntegrationsQueryOptions = queryOptions({
  queryKey: [INTEGRATIONS_KEYS.GET_INTEGRATIONS],
  queryFn: async () => {
    const response = await DataServiceClient.get<Integration[]>(
      "/integrations"
    );
    return response.data;
  },
});

export const useIntegrations = () => {
  const queryClient = useQueryClient();


  const integrationsQuery = useQuery(getIntegrationsQueryOptions);

  const createIntegrationMutation = useMutation({
    mutationKey: [INTEGRATIONS_KEYS.ADD_INTEGRATION],
    mutationFn: async (integration: IntegrationSchemaType) => {
      const response = await DataServiceClient.post<Integration>(
        "/integrations",
        {
          ...integration,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [INTEGRATIONS_KEYS.GET_INTEGRATIONS],
      });
    },
  });

  const updateIntegrationMutation = useMutation({
    mutationKey: [INTEGRATIONS_KEYS.UPDATE_INTEGRATION],
    mutationFn: async (integration: Integration) => {
      const response = await DataServiceClient.put<Integration>(
        "/integrations",
        {
          ...integration,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [INTEGRATIONS_KEYS.GET_INTEGRATIONS],
      });
    },
  });

  const mutationDelete = useMutation({
    mutationKey: [INTEGRATIONS_KEYS.DELETE_INTEGRATION],
    mutationFn: async (id: number) => {
      const response = await DataServiceClient.delete(
        "/integrations",
        {},
        {
          id,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [INTEGRATIONS_KEYS.GET_INTEGRATIONS],
      });
    },
  });

  return {
    integrationsQuery,
    createIntegrationMutation,
    updateIntegrationMutation,
    mutationDelete,
  };
};
