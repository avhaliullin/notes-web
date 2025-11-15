// src/shared/api/hooks/useRecordsQuery.ts
import { useQuery } from "@tanstack/react-query";
import {
    listRecordsByMetadata,
    type ListRecordsParams,
} from "@/shared/api/client";

export interface UseRecordsQueryParams {
    key: string;
    value?: string;
    order?: "asc" | "desc";
    enabled?: boolean;
}

export function useRecordsQuery(params: UseRecordsQueryParams) {
    const { key, value, order = "desc", enabled = true } = params;

    return useQuery({
        queryKey: ["records", { key, value, order }],
        enabled: enabled && !!key,
        queryFn: () =>
            listRecordsByMetadata({
                key,
                value,
                order,
            } as ListRecordsParams),
    });
}
