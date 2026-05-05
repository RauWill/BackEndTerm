export default function EmptyState({ emoji = '📭', title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-6xl mb-4">{emoji}</div>
      <h3 className="text-xl font-semibold text-gray-700 mb-2">{title}</h3>
      {message && <p className="text-gray-500 text-sm max-w-xs">{message}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
