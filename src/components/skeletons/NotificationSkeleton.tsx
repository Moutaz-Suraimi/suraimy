import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const NotificationSkeleton: React.FC = () => {
  return (
    <div className="flex items-start gap-3 p-3.5 rounded-xl border border-border/30 glass animate-pulse">
      {/* Icon avatar skeleton */}
      <Skeleton className="w-9 h-9 rounded-full bg-muted/50 shrink-0" />

      {/* Text block */}
      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-4 w-1/3 rounded bg-muted/50" />
          <Skeleton className="h-3 w-14 rounded bg-muted/30" />
        </div>
        <Skeleton className="h-3.5 w-4/5 rounded bg-muted/40" />
      </div>
    </div>
  );
};

export const NotificationListSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => {
  return (
    <div className="space-y-3 p-1">
      {Array.from({ length: count }).map((_, i) => (
        <NotificationSkeleton key={`notif-skel-${i}`} />
      ))}
    </div>
  );
};
