import { useEffect, useState } from "react";

import {
    getLogs,
    subscribe,
} from "../logs/logStore";

export default function EventLog() {
    const [, forceUpdate] = useState(0);

    useEffect(() => {
        return subscribe(() => {
            forceUpdate((v) => v + 1);
        });
    }, []);

    const logs = getLogs();

    return (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900">
            <div className="border-b border-zinc-800 px-4 py-3">
                <h3 className="font-medium text-white">
                    Event Log
                </h3>
            </div>

            <div className="space-y-2 p-4">
                {logs.length === 0 ? (
                    <div className="text-sm text-zinc-500">
                        Waiting for sync events...
                    </div>
                ) : (
                    logs.map((log) => (
                        <div
                            key={log.id}
                            className="rounded bg-zinc-800 p-2 text-sm text-zinc-300"
                        >
                            <div>
                                {new Date(
                                    log.timestamp
                                ).toLocaleTimeString()}
                            </div>

                            <div className="font-medium">
                                {log.type}
                            </div>

                            <div>
                                {log.sourceId} → {log.targetId}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}