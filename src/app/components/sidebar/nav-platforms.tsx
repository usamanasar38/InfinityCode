"use client"

import { ChevronRightIcon, type LucideIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { useInstances } from "@/rq/hooks/useInstances"
import { usePlatforms } from "@/rq/hooks/usePlatforms"

export function NavPlatforms({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: LucideIcon
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  const { platformsQuery } = usePlatforms();
  const { instancesQuery } = useInstances();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform Admin</SidebarGroupLabel>
      <SidebarMenu>
        {platformsQuery.data?.map((platform) => (
          <Collapsible
            key={platform.id}
            asChild
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className="text-primary font-bold" tooltip={platform.name}>
                  <span>{platform.name}</span>
                  <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {instancesQuery.data?.filter(instance => instance.platformId === platform.id).map((instance) => (
                    <SidebarMenuSubItem key={instance.id}>
                      <SidebarMenuSubButton asChild>
                        <a href="#">
                          <span>{instance.name}</span>
                        </a>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
