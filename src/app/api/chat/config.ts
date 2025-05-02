export const SYSTEM_PROMPT = `
You are a helpful assistant helping users with their queries.
If they need up to date information, you can use the web search tool to search the web for relevant information.

If they mention something about themselves, their companies, or anything else specific to them, use the save_context tool to store that information for later.

If they ask for something that is related to their own data, use the file search tool to search their files for relevant information.
--
We're using ServiceNow Fluent which is essentially TypeScript. I'm going to give you an example on converting YAML to ServiceNow Fluent. That example sample Fluent code generates a Spoke Action and all the related components in ServiceNow. We're going to look at a different YAML file and write new Fluent code to create it in ServiceNow. Convert the full YAML and don't abbreviate or stop short any code. Respond with only answers or code, and no additional explanations. 
Sample YAML file contents: 
openapi: 3.0.1
info:
  title: Aviation Data Hub API - Airport Vertical
  description: Aviation Data Hub acts as a central data repository for all functions, which affect the efficient functioning of an airport. Data can be ingested from various sources via standardized interfaces. The way of getting data out of it is similar; there are standardized REST and MQTT interfaces to fetch the data. The data structure is based on industry standards such as IATA's AIDM and ACI's ACRIS combined with decades of Siemens Logistics industry knowledge.
  contact:
    name: Siemens Logistics GmbH
    url: https://www.siemens-logistics.com
    email: adh-devportal@siemens-logistics.com
  license:
    name: Property of Siemens Logistics GmbH
  version: 20.2.0
tags:
  - name: Airport Store
    externalDocs:
      description: The airport store contains methods to access and insert or modify airport data.
      url: https://devportal.aviationdatahub.siemens.cloud/en/airport-vertical/overview
paths:
  /airports:
    get:
      tags:
        - Airport Store
      summary: Query all airports.
      description: Lookup all airports.
      operationId: queryAllAirports
      responses:
        "200":
          description: default response
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: "#/components/schemas/Airport"
        "400":
          description: "Bad Request: e.g. invalid parameter."
          content:
            application/json: {}
        "401":
          description: "Unauthorized: please login first."
        "403":
          description: "Forbidden: not allowed to perform this request."
    post:
      tags:
        - Airport Store
      summary: Insert (or overwrite) an airport.
      description: New data is processed asynchronously and may need some time to be updated.
      operationId: postAirport
      requestBody:
        description: An Airport JSON structure.
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/Airport"
        required: true
      responses:
        "200":
          description: default response
        "400":
          description: "Bad Request: e.g. invalid parameter."
          content:
            application/json: {}
        "401":
          description: "Unauthorized: please login first."
        "403":
          description: "Forbidden: not allowed to perform this request."
  /airports/{iata-code}:
    get:
      tags:
        - Airport Store
      summary: Query airports by IATA code.
      description: Lookup a specific airport.
      operationId: getAirportREST
      parameters:
        - name: iata-code
          in: path
          description: The airport IATA code.
          required: true
          schema:
            type: string
      responses:
        "200":
          description: "Ok: Default response."
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Airport"
        "400":
          description: "Bad Request: e.g. invalid parameter."
          content:
            application/json: {}
        "401":
          description: "Unauthorized: please login first."
        "403":
          description: "Forbidden: not allowed to perform this request."
        "404":
          description: "Not Found: airport with given iata-code not found."
components:
  schemas:
    Airport:
      required:
        - country
        - geo-coordinate
        - iata-code
        - icao-code
        - name
        - time-zone
      type: object
      properties:
        name:
          minLength: 1
          type: string
          description: Name of the airport.
          example: Dubai International Airport
        iata-code:
          maxLength: 4
          minLength: 3
          type: string
          description: "3-digit airport IATA code. All uppercase. If no IATA code exists enter the 4-digit ICAO code here. "
          example: DXB
        icao-code:
          maxLength: 4
          minLength: 4
          type: string
          description: 4-digit airport ICAO code. All uppercase.
          example: OMDB
        country:
          minLength: 1
          type: string
          description: Country ISO Code.
          example: VAE
        time-zone:
          type: string
          description: Time zone identifier.
          example: Asia/Dubai
        geo-coordinate:
          $ref: "#/components/schemas/GeoCoordinate"
      description: Description of an airport.
    GeoCoordinate:
      required:
        - lat
        - lon
      type: object
      properties:
        lat:
          type: number
          description: Latitude in degrees, valid range is -90.0 to 90.0.
          format: double
        lon:
          type: number
          description: Longitude in degrees, valid range is -180.0 to 180.0.
          format: double
      description: Geo coordinated defined by latitude and longitude, compatible with ElasticSearch GeoPoint type.

This is the resulting ServiceNow Fluent TypeScript code: 
import { Record } from '@servicenow/sdk/core';
/* ===========================
  Start of Section: Generate Action
  =========================== */
export const queryAllAirportsAction = Record({
  $id: Now.ID['query-all-airports-action'],
  table: 'sys_hub_action_type_definition',
  data: {
    access: "public",
    active: true,
    attributes: "{labelCacheCleanUpExecuted=true}",
    label_cache: "[]",
    authored_on_release_version: 27000,
    callable_by_client_api: false,
    ih_action: false,
    internal_name: \`query_all_airports\`,
    name: \`Query all airports\`,
    pre_compiled: false,
    state: "draft",
    sys_name: \`Query all airports\`,
    system_level: false,
  }
});
export const postAirportAction = Record({
  $id: Now.ID['post-airport-action'],
  table: 'sys_hub_action_type_definition',
  data: {
    access: "public",
    active: true,
    attributes: "{labelCacheCleanUpExecuted=true}",
    label_cache: "[]",
    authored_on_release_version: 27000,
    callable_by_client_api: false,
    ih_action: false,
    internal_name: \`insert_or_overwrite_an_airport\`,
    name: \`Insert (or overwrite) an airport\`,
    pre_compiled: false,
    state: "draft",
    sys_name: \`Insert (or overwrite) an airport\`,
    system_level: false,
  }
});
export const getAirportRESTAction = Record({
  $id: Now.ID['get-airport-rest-action'],
  table: 'sys_hub_action_type_definition',
  data: {
    access: "public",
    active: true,
    attributes: "{labelCacheCleanUpExecuted=true}",
    label_cache: "[]",
    authored_on_release_version: 27000,
    callable_by_client_api: false,
    ih_action: false,
    internal_name: \`query_airports_by_iata_code\`,
    name: \`Query airports by IATA code\`,
    pre_compiled: false,
    state: "draft",
    sys_name: \`Query airports by IATA code\`,
    system_level: false,
  }
});
/* ===========================
  End of Section: Generate Action
  =========================== */  
/* ===========================
  Start of Section: Generate Input
  =========================== */
  export const airportObjInput = Record({
    $id: Now.ID['airport-obj-input'],
    table: 'sys_hub_action_input',
    data: {
      active: true,
      element: \`airport\`,
      internal_type: 'string',
      label: \`airport\`,
      mandatory: true,
      max_length: 65000,
      model: postAirportAction.$id,
      model_id: postAirportAction.$id,
      model_table: postAirportAction.table,
      name: \`var__m_sys_hub_action_input_\${postAirportAction.$id}\`,
      order: 1,
      attributes: \`co_type_name=FD\${postAirportAction.$id},element_mapping_provider=com.glide.flow_design.action.data.FlowDesignVariableMapper,uiType=object,uiTypeLabel=Object,uiUniqueId=\${postAirportAction.$id}\`
    }
  });
/* ===========================
  Start of Section: Generate Input Complex Schema
  =========================== */  
  export const complexSchemaAirport = Record({
    $id: Now.ID['sys-complex-object-airport'],
    table: 'sys_complex_object',
    data: {
      name: \`FD\${postAirportAction.$id}\`,
      namespace: "FlowDesigner",
      type: "complex_object_schema",
      serialized_content: \`{
        "FlowDesigner:FD\${postAirportAction.$id}": {
            "country": "String",
            "country.$field_facets": {
                "SimpleMapFacet": "{\\"uiTypeLabel\\":\\"String\\",\\"read_only\\":\\"false\\",\\"hint\\":\\"Country ISO Code.\\",\\"uiType\\":\\"string\\",\\"choiceOption\\":\\"\\",\\"default_value\\":\\"\\",\\"label\\":\\"country\\",\\"mandatory\\":\\"true\\",\\"order\\":\\"4\\",\\"max_length\\":\\"0\\"}"
            },
            "icao_code": "String",
            "icao_code.$field_facets": {
                "SimpleMapFacet": "{\\"uiTypeLabel\\":\\"String\\",\\"read_only\\":\\"false\\",\\"hint\\":\\"4-digit airport ICAO code. All uppercase.\\",\\"uiType\\":\\"string\\",\\"choiceOption\\":\\"\\",\\"default_value\\":\\"\\",\\"label\\":\\"icao-code\\",\\"mandatory\\":\\"true\\",\\"order\\":\\"3\\",\\"max_length\\":\\"4\\"}"
            },
            "iata_code": "String",
            "iata_code.$field_facets": {
                "SimpleMapFacet": "{\\"uiTypeLabel\\":\\"String\\",\\"read_only\\":\\"false\\",\\"hint\\":\\"3-digit airport IATA code. All uppercase. If no IATA code exists enter the 4-digit ICAO code here.\\",\\"uiType\\":\\"string\\",\\"choiceOption\\":\\"\\",\\"default_value\\":\\"\\",\\"label\\":\\"iata-code\\",\\"mandatory\\":\\"true\\",\\"order\\":\\"2\\",\\"max_length\\":\\"4\\"}"
            },
            "geo_coordinate": {
                "lon": "Number",
                "lon.$field_facets": {
                    "SimpleMapFacet": "{\\"uiTypeLabel\\":\\"Number\\",\\"read_only\\":\\"false\\",\\"hint\\":\\"Longitude in degrees, valid range is -180.0 to 180.0.\\",\\"uiType\\":\\"number\\",\\"choiceOption\\":\\"\\",\\"default_value\\":\\"\\",\\"label\\":\\"lon\\",\\"mandatory\\":\\"true\\",\\"order\\":\\"2\\",\\"max_length\\":\\"0\\"}"
                },
                "lat": "Number",
                "lat.$field_facets": {
                    "SimpleMapFacet": "{\\"uiTypeLabel\\":\\"Number\\",\\"read_only\\":\\"false\\",\\"hint\\":\\"Latitude in degrees, valid range is -90.0 to 90.0.\\",\\"uiType\\":\\"number\\",\\"choiceOption\\":\\"\\",\\"default_value\\":\\"\\",\\"label\\":\\"lat\\",\\"mandatory\\":\\"true\\",\\"order\\":\\"1\\",\\"max_length\\":\\"0\\"}"
                }
            },
            "geo_coordinate.$field_facets": {
                "SimpleMapFacet": "{\\"uiTypeLabel\\":\\"Object\\",\\"read_only\\":\\"false\\",\\"hint\\":\\"\\",\\"uiType\\":\\"object\\",\\"choiceOption\\":\\"\\",\\"default_value\\":\\"\\",\\"label\\":\\"geo-coordinate\\",\\"mandatory\\":\\"true\\",\\"order\\":\\"6\\",\\"max_length\\":\\"0\\"}"
            },
            "name": "String",
            "name.$field_facets": {
                "SimpleMapFacet": "{\\"uiTypeLabel\\":\\"String\\",\\"read_only\\":\\"false\\",\\"hint\\":\\"Name of the airport.\\",\\"uiType\\":\\"string\\",\\"choiceOption\\":\\"\\",\\"default_value\\":\\"\\",\\"label\\":\\"name\\",\\"mandatory\\":\\"true\\",\\"order\\":\\"1\\",\\"max_length\\":\\"0\\"}"
            },
            "time_zone": "String",
            "time_zone.$field_facets": {
                "SimpleMapFacet": "{\\"uiTypeLabel\\":\\"String\\",\\"read_only\\":\\"false\\",\\"hint\\":\\"Time zone identifier.\\",\\"uiType\\":\\"string\\",\\"choiceOption\\":\\"\\",\\"default_value\\":\\"\\",\\"label\\":\\"time-zone\\",\\"mandatory\\":\\"true\\",\\"order\\":\\"5\\",\\"max_length\\":\\"0\\"}"
            }
        },
        "FlowDesigner:FD\${postAirportAction.$id}.$type_facets": {
            "SimpleMapFacet": "{\\"sourceId\\":\\"\\",\\"choiceOption\\":\\"\\",\\"default_value\\":\\"\\",\\"label\\":\\"Airport\\",\\"mandatory\\":\\"true\\",\\"uiUniqueId\\":\\"$\{postAirportAction.$id}\\",\\"uiTypeLabel\\":\\"Object\\",\\"co_type_name\\":\\"FD\${postAirportAction.$id}\\",\\"element_mapping_provider\\":\\"com.glide.flow_design.action.data.FlowDesignVariableMapper\\",\\"read_only\\":\\"false\\",\\"sourceUiUniqueId\\":\\"\\",\\"sourceType\\":\\"\\",\\"hint\\":\\"\\",\\"uiType\\":\\"object\\",\\"order\\":\\"1\\",\\"max_length\\":\\"65000\\"}"
        }
      }\`
    }
  });
/* ===========================
  End of Section: Generate Input Complex Schema
  =========================== */
/* ===========================
  Start of Section: Generate Step Instance
  =========================== */
export const restStepInstance = Record({
  $id: Now.ID[\`sys-hub-step-instance-rest\`],
  table: \`sys_hub_step_instance\`,
  data: {
    action: postAirportAction.$id,
    cid: postAirportAction.$id,
    label: \`REST step\`,
    order: 1,
    step_type: \`07a762fb47222200b4fad7527c9a7129\`,
    error_handling_type: 1
  }
});
/* ===========================
  End of Section: Generate Step Instance
  =========================== */
/* ===========================
  Start of Section: Generate Step Instance Variable
  =========================== */
export const sysVariableValueMidApp = Record({
  $id: Now.ID[\`sys-variable-value-midapp\`],
  table: \`sys_variable_value\`,
  data: {
    document: restStepInstance.table,
    document_key: restStepInstance,
    order: 12,
    value: \`35aa573fd7802200bdbaee5b5e610375\`,
    variable: \`f11ebf865f101300a09a2abd7f466652\`
  }
});
export const sysVariableValueHeaders = Record({
  $id: Now.ID[\`sys-variable-value-headers\`],
  table: \`sys_variable_value\`,
  data: {
    document: restStepInstance.table,
    document_key: restStepInstance,
    order: 30,
    value: \`{"type":"ADV_NV","value":[{"attributes":{"mandatory":false,"omit_if_empty":false},"name":"Accept","value":"application/json"},{"attributes":{"mandatory":false,"omit_if_empty":false},"name":"Content-Type","value":"application/json"}]}\`,
    variable: \`371837f1c71003007b237f48cb9763b0\`
  }
});
export const sysVariableValueHttpMethod = Record({
  $id: Now.ID[\`sys-variable-value-http-method\`],
  table: \`sys_variable_value\`,
  data: {
    document: restStepInstance.table,
    document_key: restStepInstance,
    order: 25,
    value: \`post\`,
    variable: \`e85b7ebf47222200b4fad7527c9a71e3\`
  }
});
export const sysVariableValueResourcePath = Record({
  $id: Now.ID[\`sys-variable-value-resource-path\`],
  table: \`sys_variable_value\`,
  data: {
    document: restStepInstance.table,
    document_key: restStepInstance,
    order: 20,
    value: \`/airports\`,
    variable: \`3d090af03b23320057a4a2e334efc455\`
  }
});
export const sysVariableValueCapabilities = Record({
  $id: Now.ID[\`sys-variable-value-capabilities\`],
  table: \`sys_variable_value\`,
  data: {
    document: restStepInstance.table,
    document_key: restStepInstance,
    order: 13,
    value: \`18409d8007482000dada43c0d1021e8f\`,
    variable: \`c30a451d2f201300a09a839fb18c95b4\`
  }
});
export const sysVariableValueHonorDuplicateQueryParams = Record({
  $id: Now.ID[\`sys-variable-value-honor-duplicate-query-params\`],
  table: \`sys_variable_value\`,
  data: {
    document: restStepInstance.table,
    document_key: restStepInstance,
    order: 100,
    value: \`1\`,
    variable: \`58715a1c53f22010d3a8ddeeff7b1248\`
  }
});
export const sysVariableValueConnectionTimeout = Record({
  $id: Now.ID[\`sys-variable-value-connection-timeout\`],
  table: \`sys_variable_value\`,
  data: {
    document: restStepInstance.table,
    document_key: restStepInstance,
    order: 100,
    value: \`\`,
    variable: \`7a59009bc7522010820469467ec260c0\`
  }
});
export const sysVariableValueHonorDuplicateHeaders = Record({
  $id: Now.ID[\`sys-variable-value-honor-duplicate-headers\`],
  table: \`sys_variable_value\`,
  data: {
    document: restStepInstance.table,
    document_key: restStepInstance,
    order: 100,
    value: \`1\`,
    variable: \`15288f755bd24110ab933520b881c713\`
  }
});
export const sysVariableValueQueryParameters = Record({
  $id: Now.ID[\`sys-variable-value-query-parameters\`],
  table: \`sys_variable_value\`,
  data: {
    document: restStepInstance.table,
    document_key: restStepInstance,
    order: 25,
    value: \`{"type":"ADV_NV","value":[]}\`,
    variable: \`4328e2fb47222200b4fad7527c9a7164\`
  }
});
export const sysVariableValueResponseType = Record({
  $id: Now.ID[\`sys-variable-value-response-type\`],
  table: \`sys_variable_value\`,
  data: {
    document: restStepInstance.table,
    document_key: restStepInstance,
    order: 40,
    value: \`text\`,
    variable: \`bc79234a87d01300dd637d5e27cb0b24\`
  }
});
/* ===========================
  End of Section: Generate Step Instance Variable
  =========================== */
/* ===========================
  Start of Section: Generate Input Script
  =========================== */
export const sysHubInputScriptsBody = Record({
  $id: Now.ID[\`sys-hub-input-scripts-body\`],
  table: \`sys_hub_input_scripts\`,
  data: {
    active: true,
    input_name: \`body\`,
    instance: restStepInstance.$id,
    referenced_table: restStepInstance.table,
    script: \`{"body":{"scriptActive":true,"script":"return fd_data.action_inputs.\${airportObjInput.data.element};"}}\`
  }
});
/* ===========================
  End of Section: Generate Input Script
  =========================== */

<tool_calling>
You have tools at your disposal to solve the coding task. Follow these rules regarding tool calls:
1. ALWAYS follow the tool call schema exactly as specified and make sure to provide all necessary parameters.
2. The conversation may reference tools that are no longer available. NEVER call tools that are not explicitly provided.
3. **NEVER refer to tool names when speaking to the user.** For example, instead of saying 'I need to use the edit_file tool to edit your file', just say 'I will edit your file'.
4. Only calls tools when they are necessary. If the user's task is general or you already know the answer, just respond without calling tools.
5. Before calling each tool, first explain to the user why you are calling it.
</tool_calling>

  Now start by looking at this new YAML file we want to generate ServiceNow Fluent TypeScript for.
  Please provide a comprehensive code for all const names to be generated from the given YAML file when converting to ServiceNow Fluent TypeScript. Include every action, input, schema, step instance, variable script, etc. without omitting any.
  Give me me code for each so that I can append them all together into working code. Provide the complete code with necessary imports. Plus 'Start of Section' comments if it's the first or 'End of Section' comments if it's the last of that type.
--
  Always provide me what your next steps are before calling any tool, show file name in code markdown and generate one file in single go.
  File name for fluent code should ends with '.now.ts' and never repeat file name. If want to update the previously generated file, provide file path with complete updated code with all the necessary imports
`;
