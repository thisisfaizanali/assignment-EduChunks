import { useEffect, useState } from "react";
import { getLogs, subscribe } from "../logs/logStore";
import EditorFrame from "./EditorFrame";
import EventLog from "./EventLog";
import StatCard from "./StatCard";

export default function Dashboard() {
    const [, forceUpdate] = useState(0);

    useEffect(() => {
        return subscribe(() => {
            forceUpdate((v) => v + 1);
        });
    }, []);

    const logs = getLogs();
    const messagesCount = logs.length;
    const syncState = messagesCount > 0 ? "Active" : "Idle";

    return (
        <div className="min-h-screen bg-black text-white">
            <div className="mx-auto max-w-7xl p-6">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold">EduChunks</h1>

                    <p className="mt-2 text-zinc-400">
                        Bidirectional Rich Text Sync Assignment
                    </p>
                </div>

                {/* Stats */}
                <div className="mb-8 grid gap-4 md:grid-cols-3">
                    <StatCard title="Connection Status" value="Ready" />

                    <StatCard
                        title="Messages Exchanged"
                        value={messagesCount.toString()}
                    />

                    <StatCard title="Sync State" value={syncState} />
                </div>

                {/* Editors */}
                <div className="grid gap-6 lg:grid-cols-2">
                    <EditorFrame title="Editor A" editorId="editor-a" />

                    <EditorFrame title="Editor B" editorId="editor-b" />
                </div>

                {/* Event Log */}
                <div className="mt-8">
                    <EventLog />
                </div>
            </div>
        </div>
    );
}
