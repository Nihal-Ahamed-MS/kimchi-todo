interface TodoStatsProps {
  activeCount: number;
  hasCompleted: boolean;
  onClearCompleted: () => void;
}

export function TodoStats({ activeCount, hasCompleted, onClearCompleted }: TodoStatsProps) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-600">
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>
      {hasCompleted ? (
        <button
          onClick={onClearCompleted}
          className="px-3 py-1 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
        >
          Clear completed
        </button>
      ) : null}
    </div>
  );
}