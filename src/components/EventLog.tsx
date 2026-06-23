const events = [
  "Editor A initialized",
  "Editor B initialized",
  "Waiting for sync events...",
];

export default function EventLog() {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900">
      <div className="border-b border-zinc-800 px-4 py-3">
        <h3 className="font-medium text-white">
          Event Log
        </h3>
      </div>

      <div className="space-y-2 p-4">
        {events.map((event, index) => (
          <div
            key={index}
            className="rounded bg-zinc-800 p-2 text-sm text-zinc-300"
          >
            {event}
          </div>
        ))}
      </div>
    </div>
  );
}