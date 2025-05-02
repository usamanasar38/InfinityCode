import { SupportedPlatforms } from "@/types/global";
import { Group, Instance, Integration, Platform } from "@/types/types";
import { v4 as uuidv4 } from "uuid";

const ServiceNowPlatform = {
  id: uuidv4(),
  name: SupportedPlatforms.ServiceNow,
}
const AtlassianPlatform = {
  id: uuidv4(),
  name: SupportedPlatforms.Atlassian,
}
const SalesforcePlatform = {
  id: uuidv4(),
  name: SupportedPlatforms.Salesforce,
}
const PegaPlatform = {
  id: uuidv4(),
  name: SupportedPlatforms.Pega,
}

let platforms: Platform[] = [
  ServiceNowPlatform,
  AtlassianPlatform,
  SalesforcePlatform,
  PegaPlatform,
];

const itIntegration = {
  id: uuidv4(),
  name: "IT Integrations",
  platformId: ServiceNowPlatform.id
};

const sapIntegration = {
  id: uuidv4(),
  name: "SAP Integrations",
  platformId: ServiceNowPlatform.id
};

let groups: Group[] = [
  itIntegration,
  sapIntegration,
];

let integrations: Integration[] = [
  {
    id: uuidv4(),
    name: 'Splunk',
    platformId: ServiceNowPlatform.id,
    groupId: itIntegration.id,
    description: 'Splunk integration for ServiceNow',
    yaml: 'splunk.yaml',
  },
  {
    id: uuidv4(),
    name: 'Cisco',
    platformId: ServiceNowPlatform.id,
    groupId: itIntegration.id,
    description: 'Cisco integration for ServiceNow',
    yaml: 'cisco.yaml',
  },
  {
    id: uuidv4(),
    name: 'SailPoint',
    platformId: ServiceNowPlatform.id,
    groupId: itIntegration.id,
    description: 'SailPoint integration for ServiceNow',
    yaml: 'cisco.yaml',
  },
  {
    id: uuidv4(),
    name: 'Sales',
    platformId: ServiceNowPlatform.id,
    groupId: sapIntegration.id,
    description: 'Sales Sap integration for ServiceNow',
    yaml: 'sales.yaml',
  },
];
let instances: Instance[] = [
  {
    id: uuidv4(),
    name: 'Dev Instance',
    platformId: ServiceNowPlatform.id,
    platformUserId: 'dev_user',
    password: 'dev_password',
    connectionString: '',
    notes: 'Dev instance for ServiceNow',
  },
  {
    id: uuidv4(),
    name: 'Test Instance',
    platformId: ServiceNowPlatform.id,
    platformUserId: 'test_user',
    password: 'test_password',
    connectionString: '',
    notes: 'Test instance for ServiceNow',
  },
  {
    id: uuidv4(),
    name: 'Stage Instance',
    platformId: ServiceNowPlatform.id,
    platformUserId: 'stage_user',
    password: 'stage_password',
    connectionString: '',
    notes: 'Stage instance for ServiceNow',
  },
  {
    id: uuidv4(),
    name: 'Prod Instance',
    platformId: ServiceNowPlatform.id,
    platformUserId: 'prod_user',
    password: 'prod_password',
    connectionString: '',
    notes: 'Prod instance for ServiceNow',
  },
];

export { groups, instances, integrations, platforms };

