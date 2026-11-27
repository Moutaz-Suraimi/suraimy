import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const BlogCardSkeleton: React.FC = () => {
  return (
    <div className="glass rounded-2xl overflow-hidden border border-border/40 flex flex-col animate-pulse">
      {/* Header gradient bar skeleton */}
      <Skeleton className="h-2 w-full rounded-none bg-primary/20" />

      <div className="p-6 space-y-4">
        {/* Category tag */}
        <Skeleton className="h-5 w-20 rounded-full bg-muted/40" />

        {/* Title */}
        <Skeleton className="h-6 w-5/6 rounded-lg bg-muted/50" />

        {/* Excerpt lines */}
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-full rounded bg-muted/40" />
          <Skeleton className="h-3.5 w-4/5 rounded bg-muted/30" />
        </div>

        {/* Footer date and read time */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-3">
            <Skeleton className="h-3 w-16 rounded bg-muted/40" />
            <Skeleton className="h-3 w-12 rounded bg-muted/40" />
          </div>
          <Skeleton className="h-4 w-4 rounded-full bg-muted/40" />
        </div>
      </div>
    </div>
  );
};

export const BlogGridSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <BlogCardSkeleton key={`blog-skel-${i}`} />
      ))}
    </div>
  );
};
