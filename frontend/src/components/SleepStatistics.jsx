function SleepStatistics({ statistics }) {
  if (!statistics) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Statistics</h2>
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  const getFeedback = () => {
    const avg = statistics.weeklyAverage || statistics.averageSleep;
    if (avg === 0) return null;
    
    if (avg < 6) {
      return {
        message: "⚠️ You're sleeping less than 6 hours on average. Consider getting more rest!",
        color: "text-red-600 bg-red-50",
      };
    } else if (avg < 7) {
      return {
        message: "💤 You're sleeping less than 7 hours on average. Try to aim for 7-9 hours!",
        color: "text-orange-600 bg-orange-50",
      };
    } else if (avg >= 7 && avg <= 9) {
      return {
        message: "✅ Great! You're maintaining a healthy sleep schedule (7-9 hours).",
        color: "text-green-600 bg-green-50",
      };
    } else {
      return {
        message: "😴 You're sleeping more than 9 hours on average. Make sure you're getting quality rest!",
        color: "text-blue-600 bg-blue-50",
      };
    }
  };

  const feedback = getFeedback();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Statistics</h2>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-indigo-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Average Sleep</p>
            <p className="text-2xl font-bold text-indigo-600">
              {statistics.averageSleep.toFixed(1)}h
            </p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Logs</p>
            <p className="text-2xl font-bold text-purple-600">
              {statistics.totalLogs}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Weekly Average</p>
            <p className="text-2xl font-bold text-green-600">
              {statistics.weeklyAverage.toFixed(1)}h
            </p>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Monthly Average</p>
            <p className="text-2xl font-bold text-blue-600">
              {statistics.monthlyAverage.toFixed(1)}h
            </p>
          </div>
        </div>

        {statistics.bestDay && (
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-4 rounded-lg">
            <p className="text-sm text-gray-700 mb-2 font-medium">🌟 Best Sleep Day</p>
            <p className="text-lg font-semibold text-gray-800">
              {new Date(statistics.bestDay.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
            <p className="text-sm text-gray-600">
              {statistics.bestDay.duration.toFixed(1)} hours • Quality: {statistics.bestDay.quality}/10
            </p>
          </div>
        )}

        {statistics.worstDay && (
          <div className="bg-gradient-to-r from-orange-100 to-red-100 p-4 rounded-lg">
            <p className="text-sm text-gray-700 mb-2 font-medium">📉 Worst Sleep Day</p>
            <p className="text-lg font-semibold text-gray-800">
              {new Date(statistics.worstDay.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
            <p className="text-sm text-gray-600">
              {statistics.worstDay.duration.toFixed(1)} hours • Quality: {statistics.worstDay.quality}/10
            </p>
          </div>
        )}

        {feedback && (
          <div className={`p-4 rounded-lg ${feedback.color}`}>
            <p className="text-sm font-medium">{feedback.message}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SleepStatistics;

