import { useState, useEffect } from 'react';
import axios from 'axios';
import SleepLogForm from './components/SleepLogForm';
import SleepStatistics from './components/SleepStatistics';
import SleepChart from './components/SleepChart';
import SleepLogList from './components/SleepLogList';

const API_URL = 'http://localhost:3001/api';

function App() {
  const [sleepLogs, setSleepLogs] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [period, setPeriod] = useState('week');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [logsRes, statsRes, chartRes] = await Promise.all([
        axios.get(`${API_URL}/sleep-logs?userId=1`),
        axios.get(`${API_URL}/statistics?userId=1`),
        axios.get(`${API_URL}/chart-data?userId=1&period=${period}`),
      ]);
      setSleepLogs(logsRes.data);
      setStatistics(statsRes.data);
      setChartData(chartRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [period]);

  const handleAddLog = async (logData) => {
    try {
      await axios.post(`${API_URL}/sleep-logs`, {
        userId: 1,
        ...logData,
      });
      fetchData();
    } catch (error) {
      console.error('Error adding sleep log:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Error adding sleep log. Please try again.';
      alert(errorMessage);
    }
  };

  const handleDeleteLog = async (id) => {
    try {
      await axios.delete(`${API_URL}/sleep-logs/${id}`);
      fetchData();
    } catch (error) {
      console.error('Error deleting sleep log:', error);
      alert('Error deleting sleep log. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">😴 Sleep Tracker</h1>
          <p className="text-gray-600">Track your sleep patterns and improve your rest</p>
        </header>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <SleepLogForm onAddLog={handleAddLog} />
              <SleepStatistics statistics={statistics} />
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-gray-800">Sleep Patterns</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPeriod('week')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      period === 'week'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Week
                  </button>
                  <button
                    onClick={() => setPeriod('month')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      period === 'month'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Month
                  </button>
                </div>
              </div>
              <SleepChart data={chartData} />
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Sleep Logs</h2>
              <SleepLogList logs={sleepLogs} onDelete={handleDeleteLog} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;

