import { useGroups } from "@/rq/hooks/useGroups";
import { useIntegrations } from "@/rq/hooks/useIntegrations";
import { usePlatforms } from "@/rq/hooks/usePlatforms";
import { Group } from "@/types/types";

export const usePlatformGroupsWithIntegrations = () => {
  const { platformsQuery } = usePlatforms();
  const { groupsQuery } = useGroups();
  const { integrationsQuery } = useIntegrations();
  if (
    platformsQuery.isLoading ||
    integrationsQuery.isLoading ||
    integrationsQuery.isLoading
  ) {
    return {
      data: [],
    };
  }
  const platformGroupsWithIntegrations =
    platformsQuery.data?.map((platform) => ({
      ...platform,
      groups:
        groupsQuery.data?.filter(group => group.platformId === platform.id).map((group: Group) => ({
          ...group,
          integrations:
            integrationsQuery.data?.filter(
              (integration) => integration.groupId === group.id
            ) || [],
        })) || [],
      platformStandAloneIntegrations:
        integrationsQuery.data?.filter((integration) => !integration.groupId) ||
        [],
    })) || [];

  const platformStandAloneIntegrations =
    integrationsQuery.data?.filter((integration) => !integration.groupId) || [];

  return {
    data: platformGroupsWithIntegrations,
  };
};
