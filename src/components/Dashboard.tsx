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
    <div className="min-h-screen bg-[#09090b] bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(16,185,129,0.12),transparent_100%)] text-white">
      <div className="mx-auto max-w-7xl p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 bg-clip-text text-transparent">
            EduChunks
          </h1>

          <p className="mt-2 text-zinc-400 text-sm font-medium">
            Real-time Synchronization Across Isolated Iframes
          </p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <StatCard
            title="Connection Status"
            value={
              <span className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-emerald-400">Ready</span>
              </span>
            }
          />

          <StatCard
            title="Messages Exchanged"
            value={
              <span className="bg-gradient-to-r from-zinc-100 to-zinc-300 bg-clip-text text-transparent">
                {messagesCount}
              </span>
            }
          />

          <StatCard
            title="Sync State"
            value={
              syncState === "Active" ? (
                <span className="text-emerald-400 animate-pulse">Active</span>
              ) : (
                <span className="text-zinc-500">Idle</span>
              )
            }
          />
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
