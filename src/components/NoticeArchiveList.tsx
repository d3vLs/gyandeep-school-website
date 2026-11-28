"use client";

import { useState } from "react";
import type { NoticeItem } from "@/data/school";

const INITIAL_COUNT = 5;
const STEP = 5;

export function NoticeArchiveList({ notices }: { notices: NoticeItem[] }) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visible = notices.slice(0, visibleCount);

  if (notices.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center text-sm text-slate-500">
        No active notices at the moment.
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-4">
        {visible.map((notice) => (
          <div
            key={notice.id}
            className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm hover:border-emerald-300 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-[var(--primary)]">
                {notice.category}
              </span>
              <span className="text-xs text-slate-500">{notice.date}</span>
            </div>
            <h3 className="font-semibold text-base sm:text-lg text-slate-900 mb-1">
              {notice.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {notice.summary}
            </p>
          </div>
        ))}
      </div>

      {visibleCount < notices.length && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + STEP)}
            className="px-6 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-[var(--primary)] text-slate-800 text-sm font-semibold btn-interactive cursor-pointer"
          >
            Load Older Notices ({notices.length - visibleCount} more)
          </button>
        </div>
      )}
    </div>
  );
}
