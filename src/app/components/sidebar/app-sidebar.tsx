"use client";

import * as React from "react";

import { NavUser } from "@/app/components/sidebar/nav-user";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail
} from "@/components/ui/sidebar";
import { AddGroupModal } from "../modal/add-group";
import { AddInstanceModal } from "../modal/add-instance";
import { AddIntegrationModal } from "../modal/add-integration";
import { navData } from "./nav-data";
import { NavIntegrations } from "./nav-integrations";
import { NavPlatforms } from "./nav-platforms";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
      </SidebarHeader>
      <ScrollArea className="h-full">
        <SidebarContent>
          <AddGroupModal />
          <AddIntegrationModal />
          <NavIntegrations items={navData.navMain} />
          <Separator className="bg-primary data-[orientation=horizontal]:w-auto mx-2.5 data-[orientation=horizontal]:h-0.5" />
          <AddInstanceModal />
          <NavPlatforms items={navData.platforms} />
          {/* <NavSetting settings={navData.setting} /> */}
        </SidebarContent>
      </ScrollArea>
      <SidebarFooter>
        <NavUser user={navData.user} />
      </SidebarFooter>
      <SidebarRail disabled />
    </Sidebar>
  );
}
