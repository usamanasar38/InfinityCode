export interface Platform {
    id: string;
    name: string;
}

export interface Group {
    id: string;
    name: string;
    platformId: string;
};

export interface Integration {
    id: string;
    name: string;
    description: string;
    yaml: string;
    notes?: string;
    platformId: string;
    groupId?: string; // Optional for standalone integrations
}

export interface Instance {
    id: string;
    name: string;
    platformId: string;
    platformUserId: string; // User ID specific to the platform
    password: string;
    connectionString?: string; // Optional
    notes?: string;
}
