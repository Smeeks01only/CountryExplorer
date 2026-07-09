// Skeleton card shown while countries are loading
function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden border border-border-light dark:border-border-dark bg-white dark:bg-card-dark">
      <div className="aspect-[3/2] shimmer-light dark:shimmer" />
      <div className="p-5 space-y-3">
        <div className="h-5 w-2/3 rounded-lg shimmer-light dark:shimmer" />
        <div className="h-4 w-full rounded-lg shimmer-light dark:shimmer" />
        <div className="h-4 w-full rounded-lg shimmer-light dark:shimmer" />
        <div className="h-4 w-4/5 rounded-lg shimmer-light dark:shimmer" />
      </div>
    </div>
  );
}

export default SkeletonCard;
