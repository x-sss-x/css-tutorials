import React from "react";

export function UsedBy() {
  return (
    <section className="p-16 flex items-center gap-6 flex-col">
      <span>Used by</span>

      <div className="space-x-8 text-3xl font-black font-mono text-slate-600">
        <span>Instagram</span>
        <span>Pintrest</span>
        <span>YouTube</span>
        <span>Google</span>
        <span>JB Portals</span>
      </div>
    </section>
  );
}
