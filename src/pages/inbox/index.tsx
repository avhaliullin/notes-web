// src/pages/inbox/index.tsx
import React, { useEffect, useRef } from "react";
import { TwoColumnPageLayout } from "@/shared/ui/TwoColumnPageLayout";
import { useInboxItemsInfiniteQuery } from "@/entities/item/model/useInboxItemsQuery";
import type { Item } from "@/entities/item/model/itemTypes";
import "./inbox.css";

function formatDate(iso: string): string {
    try {
        return new Date(iso).toLocaleString();
    } catch {
        return iso;
    }
}

const InboxPage: React.FC = () => {
    const {
        data,
        isLoading,
        isError,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useInboxItemsInfiniteQuery();

    const items: Item[] = data?.pages.flatMap((page) => page.items) ?? [];

    const sentinelRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!sentinelRef.current) return;
        if (!hasNextPage) return;

        const target = sentinelRef.current;

        const observer = new IntersectionObserver((entries) => {
            const entry = entries[0];
            if (!entry.isIntersecting) return;
            if (!hasNextPage) return;
            if (isFetchingNextPage) return;

            fetchNextPage();
        });

        observer.observe(target);

        return () => {
            observer.unobserve(target);
            observer.disconnect();
        };
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    const leftColumn = (
        <div className="inbox-left-root">
            <div className="inbox-left-header">
                <h2 className="inbox-left-title">Items</h2>
                {!isError && (
                    <p className="inbox-left-counter">
                        Загружено записей: {items.length}
                        {hasNextPage ? "+" : ""}
                    </p>
                )}
            </div>

            <div className="inbox-left-scroll">
                {isLoading && !data && <p>Загружаю записи…</p>}

                {isError && (
                    <p className="inbox-error">
                        Ошибка загрузки: {error instanceof Error ? error.message : "unknown"}
                    </p>
                )}

                {!isLoading && !isError && (
                    <>
                        <ul className="inbox-list">
                            {items.map((item) => (
                                <li key={item.id} className="inbox-list-item">
                                    <div className="inbox-list-item-title">
                                        <strong>{item.title || "(без заголовка)"}</strong>
                                    </div>
                                    <div className="inbox-list-item-meta">
                                        {formatDate(item.createdAt)} · source: {item.source} · inbox:{" "}
                                        {item.inboxStatus}
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div ref={sentinelRef} className="inbox-sentinel" />

                        {isFetchingNextPage && (
                            <p className="inbox-loading-more">Загружаю ещё…</p>
                        )}
                        {!hasNextPage && items.length > 0 && (
                            <p className="inbox-end">Больше записей нет.</p>
                        )}
                    </>
                )}
            </div>
        </div>
    );

    const rightColumn = (
        <>
            <h2>Details</h2>
            <p>Позже сюда приедут детали выбранного item’а.</p>
        </>
    );

    return (
        <TwoColumnPageLayout title="Inbox" left={leftColumn} right={rightColumn} />
    );
};

export default InboxPage;
