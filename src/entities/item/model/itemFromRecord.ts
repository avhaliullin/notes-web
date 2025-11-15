// src/entities/item/model/itemFromRecord.ts
import type { ApiRecord } from "@/shared/api/types";
import type { Item, ItemSource, InboxStatus } from "./itemTypes";

function toInboxStatus(raw?: string): InboxStatus {
    if (raw === "new" || raw === "processed" || raw === "obsolete") {
        return raw;
    }
    // Формально inbox-айтемы обязаны иметь inbox,
    // но на всякий случай дефолтимся в "new"
    return "new";
}

function toItemSource(raw?: string): ItemSource {
    if (!raw) return "web"; // допустим по умолчанию считаем web
    // по факту ожидаем "tg" | "web", но тип разрешает string на будущее
    return raw as ItemSource;
}

function toBacklogId(meta: Record<string, string>): string | null {
    // для inbox-айтемов пока всегда null
    return meta.backlogId ?? null;
}

function toPosition(meta: Record<string, string>): number | null {
    const raw = meta.position;
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
}

export function mapRecordToItem(record: ApiRecord): Item {
    const meta = record.metadata ?? {};

    return {
        id: record.id,
        title: record.name,
        body: record.content,
        createdAt: record.createdAt,

        source: toItemSource(meta.source),
        inboxStatus: toInboxStatus(meta.inbox),

        backlogId: toBacklogId(meta),
        position: toPosition(meta),
    };
}
