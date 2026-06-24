import React from "react";

type StatCardProps = {
  title: string;
  value: React.ReactNode;
};

export default function StatCard({ title, value }: StatCardProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 backdrop-blur-md transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/80 shadow-lg shadow-black/20">
      <p className="text-sm font-medium text-zinc-400">{title}</p>

      <h3 className="mt-2 text-2xl font-bold text-white flex items-center gap-2">
        {value}
      </h3>
    </div>
  );
}
