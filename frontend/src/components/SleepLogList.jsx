function SleepLogList({ logs, onDelete }) {
  if (!logs || logs.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>No sleep logs yet.</p>
        <p className="text-sm mt-2">Add your first sleep log to get started!</p>
      </div>
    );
  }

  const getQualityColor = (quality) => {
    if (quality >= 8) return 'bg-green-100 text-green-800';
    if (quality >= 6) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Sleep Start</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Sleep End</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Duration</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Quality</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4 text-sm text-gray-700">
                {new Date(log.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </td>
              <td className="py-3 px-4 text-sm text-gray-700">
                {new Date(log.sleepStart).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </td>
              <td className="py-3 px-4 text-sm text-gray-700">
                {new Date(log.sleepEnd).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </td>
              <td className="py-3 px-4 text-sm font-medium text-gray-800">
                {log.duration.toFixed(1)} hours
              </td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getQualityColor(log.quality)}`}>
                  {log.quality}/10
                </span>
              </td>
              <td className="py-3 px-4">
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this sleep log?')) {
                      onDelete(log.id);
                    }
                  }}
                  className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SleepLogList;

