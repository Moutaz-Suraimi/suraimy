import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const PageSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col animate-pulse" aria-busy="true" aria-label="Loading page">
      {/* Header skeleton */}
      <div className="sticky top-0 z-50 glass-strong px-6 py-4 flex items-center justify-between border-b border-border/30">
        <div className="flex items-center gap-3">
          <Skeleton className="w-9 h-9 rounded-full bg-muted/50" />
          <Skeleton className="w-20 h-5 rounded-md bg-muted/40 hidden sm:block" />
        </div>
        <div className="flex items-center gap-3">
          <Skeleton className="w-8 h-8 rounded-lg bg-muted/40" />
          <Skeleton className="w-24 h-8 rounded-xl bg-muted/40" />
        </div>
      </div>

      {/* Main hero & content skeleton */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 pt-12 pb-20 space-y-10">
        {/* Title area */}
        <div className="space-y-4 max-w-xl mx-auto text-center flex flex-col items-center">
          <Skeleton className="h-6 w-24 rounded-full bg-muted/40" />
          <Skeleton className="h-10 w-3/4 rounded-xl bg-muted/50" />
          <Skeleton className="h-4 w-full rounded-md bg-muted/30" />
        </div>

        {/* Cards grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden border border-border/30 p-5 space-y-4">
              <Skeleton className="h-40 w-full rounded-xl bg-muted/40" />
              <Skeleton className="h-6 w-3/4 rounded-lg bg-muted/50" />
              <Skeleton className="h-4 w-full rounded bg-muted/30" />
              <Skeleton className="h-10 w-full rounded-xl bg-muted/40" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
