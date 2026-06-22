interface TodoStatsProps {
  activeCount: number;
  hasCompleted: boolean;
  onClearCompleted: () => void;
}

export function TodoStats({ activeCount, hasCompleted, onClearCompleted }: TodoStatsProps) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-gray-400">
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>
      {hasCompleted ? (
        <button
          onClick={onClearCompleted}
          className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
        >
          Clear completed
        </button>
      ) : null}
    </div>
  );
}