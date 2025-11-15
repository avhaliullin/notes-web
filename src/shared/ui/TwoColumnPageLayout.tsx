// src/shared/ui/TwoColumnPageLayout.tsx
import React from "react";
import "./TwoColumnPageLayout.css";

interface Props {
    title: string;
    left: React.ReactNode;
    right: React.ReactNode;
}

export const TwoColumnPageLayout: React.FC<Props> = ({
                                                         title,
                                                         left,
                                                         right,
                                                     }) => {
    return (
        <div className="page">
            <header className="page-header">
                <h1>{title}</h1>
            </header>

            <main className="page-layout">
                <section className="page-left">{left}</section>
                <section className="page-right">{right}</section>
            </main>
        </div>
    );
};
