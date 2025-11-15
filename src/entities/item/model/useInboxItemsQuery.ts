// src/entities/item/model/useInboxItemsQuery.ts
import { useInfiniteQuery } from "@tanstack/react-query";
import { getRecord, listRecordsByMetadata } from "@/shared/api/client";
import { mapRecordToItem } from "./itemFromRecord";
import type { Item } from "./itemTypes";

interface InboxItemsPage {
    items: Item[];
    nextPageToken: string | null;
}

export function useInboxItemsInfiniteQuery() {
    return useInfiniteQuery<InboxItemsPage>({
        queryKey: ["inbox", "items", { inbox: "processed" }],
        initialPageParam: undefined as string | undefined,
        queryFn: async ({ pageParam }) => {
            const npt = pageParam; // undefined для первой страницы

            const list = await listRecordsByMetadata({
                key: "inbox",
                value: "processed",
                order: "desc",
                npt,
            });

            const records = await Promise.all(list.items.map((id) => getRecord(id)));
            const items = records.map(mapRecordToItem);

            // сортируем внутри страницы по createdAt убыванию
            items.sort((a, b) => {
                if (a.createdAt < b.createdAt) return 1;
                if (a.createdAt > b.createdAt) return -1;
                return 0;
            });

            return {
                items,
                nextPageToken: list.npt ?? null,
            };
        },
        getNextPageParam: (lastPage) =>
            lastPage.nextPageToken ? lastPage.nextPageToken : undefined,
    });
}
