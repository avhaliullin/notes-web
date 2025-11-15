// src/shared/api/client.ts
import type { ApiRecord, ApiRecordsListResponse } from "@/shared/api/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined;
const API_ACCOUNT_ID = import.meta.env.VITE_API_ACCOUNT_ID as string | undefined;
const API_AUTH_TOKEN = import.meta.env.VITE_API_AUTH_TOKEN as string | undefined;

function ensureEnv(name: string, value: string | undefined): string {
    if (!value) {
        throw new Error(`Missing required env variable: ${name}`);
    }
    return value;
}

const baseUrl = ensureEnv("VITE_API_BASE_URL", API_BASE_URL);
const accountId = ensureEnv("VITE_API_ACCOUNT_ID", API_ACCOUNT_ID);
const authToken = ensureEnv("VITE_API_AUTH_TOKEN", API_AUTH_TOKEN);

const apiPrefix = `/api/accounts/${accountId}`;

function buildUrl(path: string): string {
    return `${baseUrl}${apiPrefix}${path}`;
}

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface ApiRequestOptions extends Omit<RequestInit, "method"> {
    method?: HttpMethod;
}

export async function apiRequest<T>(
    path: string,
    options: ApiRequestOptions = {}
): Promise<T> {
    const { method = "GET", headers, body, ...rest } = options;

    const finalHeaders: HeadersInit = {
        "XXX-Authorization": authToken,
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...headers,
    };

    const response = await fetch(buildUrl(path), {
        method,
        headers: finalHeaders,
        body,
        ...rest,
    });

    if (!response.ok) {
        const text = await response.text().catch(() => "");
        throw new Error(
            `API error: ${response.status} ${response.statusText}${
                text ? ` - ${text}` : ""
            }`
        );
    }

    if (response.status === 204 || response.status === 205) {
        // @ts-expect-error: вызывающий сам знает, что T = void
        return undefined;
    }

    return (await response.json()) as T;
}

// --- Конкретные вызовы API --- //

export function getRecord(recordId: string) {
    return apiRequest<ApiRecord>(`/records/${encodeURIComponent(recordId)}`, {
        method: "GET",
    });
}

export interface ListRecordsParams {
    key: string;
    value?: string;
    order?: "asc" | "desc";
    npt?: string;
}

/**
 * Обёртка над GET /records?key=...&value=...&order=...&npt=...
 */
export function listRecordsByMetadata(params: ListRecordsParams) {
    const searchParams = new URLSearchParams();

    searchParams.set("key", params.key);

    if (params.value) {
        searchParams.set("value", params.value);
    }

    if (params.order) {
        searchParams.set("order", params.order);
    }

    if (params.npt) {
        searchParams.set("npt", params.npt);
    }

    const queryString = searchParams.toString();
    const path = `/records${queryString ? `?${queryString}` : ""}`;

    return apiRequest<ApiRecordsListResponse>(path, {
        method: "GET",
    });
}
