import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const ReadyWebsiteSkeleton: React.FC = () => {
  return (
    <div className="glass rounded-2xl overflow-hidden border border-border/40 flex flex-col h-full animate-pulse">
      {/* Image header placeholder */}
      <Skeleton className="h-56 w-full rounded-none bg-muted/40" />

      {/* Content body */}
      <div className="p-6 flex-1 flex flex-col space-y-4">
        {/* Category badge */}
        <Skeleton className="h-4 w-28 rounded bg-muted/40" />

        {/* Title */}
        <Skeleton className="h-7 w-2/3 rounded-lg bg-muted/50" />

        {/* Price */}
        <Skeleton className="h-8 w-1/3 rounded-lg bg-muted/50" />

        {/* Features list */}
        <div className="space-y-3 py-2 flex-1">
          <div className="flex items-center gap-3">
            <Skeleton className="w-5 h-5 rounded-full bg-muted/50 shrink-0" />
            <Skeleton className="h-4 w-4/5 rounded bg-muted/40" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="w-5 h-5 rounded-full bg-muted/50 shrink-0" />
            <Skeleton className="h-4 w-3/4 rounded bg-muted/40" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="w-5 h-5 rounded-full bg-muted/50 shrink-0" />
            <Skeleton className="h-4 w-2/3 rounded bg-muted/40" />
          </div>
        </div>

        {/* Actions buttons */}
        <div className="flex gap-2 pt-4">
          <Skeleton className="h-10 flex-1 rounded-xl bg-muted/50" />
          <Skeleton className="h-10 flex-[2] rounded-xl bg-primary/20" />
        </div>
      </div>
    </div>
  );
};

export const ReadyWebsitesGridSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <ReadyWebsiteSkeleton key={`website-skel-${i}`} />
      ))}
    </div>
  );
};
