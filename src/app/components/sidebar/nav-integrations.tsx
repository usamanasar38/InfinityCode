"use client";

import { ChevronRightIcon } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { usePlatformGroupsWithIntegrations } from "@/hooks/useGroupsWithIntegrations";
import { Fragment } from "react";
import { NavIntegration } from "./nav-data";

export function NavIntegrations({ items }: { items: NavIntegration[] }) {
  const { data } = usePlatformGroupsWithIntegrations();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Integrations</SidebarGroupLabel>
      <SidebarMenu>
        {data.map((platform) => (
          <Collapsible key={platform.id} asChild className="group/collapsible">
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton tooltip={platform.name}>
                  <span className="font-bold">{platform.name}</span>
                  <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {platform.groups?.map((group) => {
                    return (
                      <Fragment key={group.id}>
                        <SidebarMenuSubItem>
                          <span className="font-bold text-primary">
                            {group.name}
                          </span>
                          <div className="px-2.5">
                            {group.integrations.map((integration) => (
                              <div className="group/menu-sub-item relative" key={integration.id}>
                                <SidebarMenuSubButton asChild>
                                  <a href="#">
                                    <span>{integration.name}</span>
                                  </a>
                                </SidebarMenuSubButton>
                              </div>
                            ))}
                          </div>
                        </SidebarMenuSubItem>
                        {platform.platformStandAloneIntegrations.map(
                          (integration) => (
                            <SidebarMenuSubItem key={integration.id}>
                              <SidebarMenuSubButton
                                asChild
                                className="font-bold"
                              >
                                <a href="">
                                  <span>{integration.name}</span>
                                </a>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          )
                        )}
                      </Fragment>
                    );
                  })}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
