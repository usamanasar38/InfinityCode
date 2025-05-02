import { BlocksIcon, ComputerIcon, GroupIcon, LucideIcon } from "lucide-react";

export type IntegrationGroup =
  {
      title: string;
      isStandalone: false;
      integrations: {
        title: string;
        url: string;
      }[];
    }
  | {
      title: string;
      isStandalone: true;
      url: string;
    };

export type NavIntegration = {
  title: string;
  icon?: LucideIcon;
  groups: IntegrationGroup[];
};

const navMain: NavIntegration[] = [
  {
    title: "ServiceNow",
    // icon: SquareTerminal,
    groups: [
      {
        title: "IT Integrations",
        isStandalone: false,
        integrations: [
          {
            title: "Splunk",
            url: "#",
          },
          {
            title: "Cisco",
            url: "#",
          },
          {
            title: "SailPoint",
            url: "#",
          },
        ],
      },
      {
        title: "SAP Integrations",
        isStandalone: false,
        integrations: [
          {
            title: "Sales",
            url: "#",
          },
          {
            title: "Logistics",
            url: "#",
          },
          {
            title: "Materials",
            url: "#",
          },
        ],
      },
      {
        title: "Workday Integration",
        isStandalone: true,
        url: "#",
      },
    ],
  },
  {
    title: "Atlassian",
    // icon: Bot,
    groups: [
      {
        title: "IT Integrations",
        isStandalone: false,
        integrations: [
          {
            title: "Splunk",
            url: "#",
          },
          {
            title: "Cisco",
            url: "#",
          },
          {
            title: "SailPoint",
            url: "#",
          },
        ],
      },
      {
        title: "SAP Integrations",
        isStandalone: false,
        integrations: [
          {
            title: "Sales",
            url: "#",
          },
          {
            title: "Logistics",
            url: "#",
          },
          {
            title: "Materials",
            url: "#",
          },
        ],
      },
      {
        title: "Workday Integration",
        isStandalone: true,
        url: "#",
      },
    ],
  },
  {
    title: "Salesforce",
    // icon: BookOpen,
    groups: [
      {
        title: "IT Integrations",
        isStandalone: false,
        integrations: [
          {
            title: "Splunk",
            url: "#",
          },
          {
            title: "Cisco",
            url: "#",
          },
          {
            title: "SailPoint",
            url: "#",
          },
        ],
      },
      {
        title: "SAP Integrations",
        isStandalone: false,
        integrations: [
          {
            title: "Sales",
            url: "#",
          },
          {
            title: "Logistics",
            url: "#",
          },
          {
            title: "Materials",
            url: "#",
          },
        ],
      },
      {
        title: "Workday Integration",
        isStandalone: true,
        url: "#",
      },
    ],
  },
  {
    title: "Pega",
    // icon: Settings2,
    groups: [
      {
        title: "IT Integrations",
        isStandalone: false,
        integrations: [
          {
            title: "Splunk",
            url: "#",
          },
          {
            title: "Cisco",
            url: "#",
          },
          {
            title: "SailPoint",
            url: "#",
          },
        ],
      },
      {
        title: "SAP Integrations",
        isStandalone: false,
        integrations: [
          {
            title: "Sales",
            url: "#",
          },
          {
            title: "Logistics",
            url: "#",
          },
          {
            title: "Materials",
            url: "#",
          },
        ],
      },
      {
        title: "Workday Integration",
        isStandalone: true,
        url: "#",
      },
    ],
  },
];

// This is sample data.
export const navData = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain,
  platforms: [
    {
      title: "ServiceNow",
      url: "#",
      // icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Dev Instance",
          url: "#",
        },
        {
          title: "Test Instance",
          url: "#",
        },
        {
          title: "Stage Instance",
          url: "#",
        },
        {
          title: "Prod Instance",
          url: "#",
        },
      ],
    },
    {
      title: "Atlassian",
      url: "#",
      // icon: Bot,
      items: [
        {
          title: "Dev Instance",
          url: "#",
        },
        {
          title: "Test Instance",
          url: "#",
        },
        {
          title: "Stage Instance",
          url: "#",
        },
        {
          title: "Prod Instance",
          url: "#",
        },
      ],
    },
    {
      title: "Salesforce",
      url: "#",
      // icon: BookOpen,
      items: [
        {
          title: "Dev Instance",
          url: "#",
        },
        {
          title: "Test Instance",
          url: "#",
        },
        {
          title: "Stage Instance",
          url: "#",
        },
        {
          title: "Prod Instance",
          url: "#",
        },
      ],
    },
    {
      title: "Pega",
      url: "#",
      // icon: Settings2,
      items: [
        {
          title: "Dev Instance",
          url: "#",
        },
        {
          title: "Test Instance",
          url: "#",
        },
        {
          title: "Stage Instance",
          url: "#",
        },
        {
          title: "Prod Instance",
          url: "#",
        },
      ],
    },
  ],
  setting: [
    {
      name: "Integrations",
      url: "/setting/integrations",
      icon: BlocksIcon,
    },
    {
      name: "Groups",
      url: "/setting/groups",
      icon: GroupIcon,
    },
    {
      name: "Instances",
      url: "/setting/instances",
      icon: ComputerIcon,
    },
  ],
};
