export interface ApiRecord {
    id: string;
    name: string;
    content: string;
    createdAt: string;   // ISO
    modifiedAt: string;  // ISO
    metadata: Record<string, string>;
}

export interface ApiRecordsListResponse {
    items: string[];
    npt?: string;
}
