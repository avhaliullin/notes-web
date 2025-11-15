// src/entities/item/model/itemTypes.ts

export type ItemSource = "tg" | "web" | string;

export type InboxStatus = "new" | "processed" | "obsolete";

export interface Item {
    id: string;
    title: string;
    body: string;
    createdAt: string; // ISO-строка
    source: ItemSource;

    // inbox-конвенция
    inboxStatus: InboxStatus;

    // задел под будущий backlog/board
    backlogId: string | null;
    position: number | null;
}
