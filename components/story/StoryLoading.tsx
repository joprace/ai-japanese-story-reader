import { Skeleton } from "@/components/ui/skeleton";

export function StoryLoading() {
  return (
    <div className="space-y-5" role="status" aria-live="polite">
      <div className="flex items-center justify-between">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
      <div className="space-y-3">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-[92%]" />
        <Skeleton className="h-6 w-[88%]" />
        <Skeleton className="h-6 w-[95%]" />
        <Skeleton className="h-6 w-2/3" />
      </div>
      <span className="sr-only">Generating story…</span>
    </div>
  );
}
