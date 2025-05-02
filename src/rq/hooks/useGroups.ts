import { DataServiceClient } from "@/lib/data-service-client";
import { GroupSchemaType } from "@/schemas/group";
import { Group } from "@/types/types";
import {
  queryOptions,
  useMutation,
  useQuery
} from "@tanstack/react-query";
import { getQueryClient } from "../get-query-client";

export const GROUPS_KEYS = {
  GET_GROUPS: "get-groups",
  ADD_GROUP: "add-group",
  UPDATE_GROUP: "update-group",
  DELETE_GROUP: "delete-group",
};
const queryClient = getQueryClient();

export const getGroupsQueryOptions = queryOptions({
  queryKey: [GROUPS_KEYS.GET_GROUPS],
  queryFn: async () => {
    const response = await DataServiceClient.get<Group[]>("/groups");
    return response.data;
  },
});

export const useGroups = () => {

  const groupsQuery = useQuery(getGroupsQueryOptions);

  const createGroupMutation = useMutation({
    mutationKey: [GROUPS_KEYS.ADD_GROUP],
    mutationFn: async (group: GroupSchemaType) => {
      const response = await DataServiceClient.post<Group>("/groups", {
        ...group,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GROUPS_KEYS.GET_GROUPS] });
    },
  });

  const updateGroupMutation = useMutation({
    mutationKey: [GROUPS_KEYS.ADD_GROUP],
    mutationFn: async (group: Group) => {
      const response = await DataServiceClient.put<Group>("/groups", {
        ...group,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GROUPS_KEYS.GET_GROUPS] });
    },
  });

  const mutationDelete = useMutation({
    mutationKey: [GROUPS_KEYS.DELETE_GROUP],
    mutationFn: async (id: string) => {
      const response = await DataServiceClient.delete(
        "/groups",
        {},
        {
          id,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GROUPS_KEYS.GET_GROUPS] });
    },
  });

  return {
    groupsQuery,
    createGroupMutation,
    updateGroupMutation,
    mutationDelete,
  };
};
