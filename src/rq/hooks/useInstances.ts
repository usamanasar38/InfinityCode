import { DataServiceClient } from "@/lib/data-service-client";
import { InstanceSchemaType } from "@/schemas/instance";
import { Instance } from "@/types/types";
import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const INSTANCES_KEYS = {
  GET_INSTANCES: "get-instances",
  ADD_INSTANCE: "add-instance",
  UPDATE_INSTANCE: "update-instance",
  DELETE_INSTANCE: "delete-instance",
};

export const getInstancesQueryOptions = queryOptions({
  queryKey: [INSTANCES_KEYS.GET_INSTANCES],
  queryFn: async () => {
    const response = await DataServiceClient.get<Instance[]>(
      "/instances"
    );
    return response.data;
  },
});

export const useInstances = () => {
  const queryClient = useQueryClient();


  const instancesQuery = useQuery(getInstancesQueryOptions);

  const createInstanceMutation = useMutation({
    mutationKey: [INSTANCES_KEYS.ADD_INSTANCE],
    mutationFn: async (instance: InstanceSchemaType) => {
      const response = await DataServiceClient.post<Instance>(
        "/instances",
        {
          ...instance,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [INSTANCES_KEYS.GET_INSTANCES],
      });
    },
  });

  const updateInstanceMutation = useMutation({
    mutationKey: [INSTANCES_KEYS.UPDATE_INSTANCE],
    mutationFn: async (instance: Instance) => {
      const response = await DataServiceClient.put<Instance>("/instances", {
        ...instance,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [INSTANCES_KEYS.GET_INSTANCES],
      });
    },
  });

  const mutationDelete = useMutation({
    mutationKey: [INSTANCES_KEYS.DELETE_INSTANCE],
    mutationFn: async (id: number) => {
      const response = await DataServiceClient.delete(
        "/instances",
        {},
        {
          id,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [INSTANCES_KEYS.GET_INSTANCES],
      });
    },
  });

  return {
    instancesQuery,
    createInstanceMutation,
    updateInstanceMutation,
    mutationDelete,
  };
};
