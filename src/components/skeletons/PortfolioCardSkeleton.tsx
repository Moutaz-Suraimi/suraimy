import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const PortfolioCardSkeleton: React.FC = () => {
  return (
    <div className="glass rounded-2xl overflow-hidden border border-border/40 p-0 flex flex-col h-full animate-pulse">
      {/* Header image placeholder */}
      <Skeleton className="h-44 w-full rounded-none bg-muted/40" />

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1 space-y-4">
        {/* Title */}
        <Skeleton className="h-6 w-3/4 rounded-lg bg-muted/50" />

        {/* Description lines */}
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-full rounded bg-muted/40" />
          <Skeleton className="h-3.5 w-4/5 rounded bg-muted/30" />
        </div>

        {/* Tech badges */}
        <div className="flex gap-2 pt-1">
          <Skeleton className="h-5 w-14 rounded-md bg-muted/40" />
          <Skeleton className="h-5 w-16 rounded-md bg-muted/40" />
          <Skeleton className="h-5 w-12 rounded-md bg-muted/40" />
        </div>

        {/* Button */}
        <div className="pt-2 mt-auto">
          <Skeleton className="h-9 w-full rounded-xl bg-muted/50" />
        </div>
      </div>
    </div>
  );
};

export const PortfolioGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <PortfolioCardSkeleton key={`portfolio-skel-${i}`} />
      ))}
    </div>
  );
};
