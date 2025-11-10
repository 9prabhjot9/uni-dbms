import { useState } from 'react';

function SleepLogForm({ onAddLog }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    sleepStart: '',
    sleepEnd: '',
    quality: 5,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.sleepStart || !formData.sleepEnd) {
      alert('Please fill in both sleep start and end times');
      return;
    }

    // Combine date with time
    const sleepStart = `${formData.date}T${formData.sleepStart}`;
    const sleepEnd = `${formData.date}T${formData.sleepEnd}`;

    onAddLog({
      date: formData.date,
      sleepStart,
      sleepEnd,
      quality: parseInt(formData.quality),
    });

    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      sleepStart: '',
      sleepEnd: '',
      quality: 5,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Add Sleep Log</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sleep Start
            </label>
            <input
              type="time"
              value={formData.sleepStart}
              onChange={(e) => setFormData({ ...formData, sleepStart: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sleep End
            </label>
            <input
              type="time"
              value={formData.sleepEnd}
              onChange={(e) => setFormData({ ...formData, sleepEnd: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sleep Quality (1-10)
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={formData.quality}
            onChange={(e) => setFormData({ ...formData, quality: e.target.value })}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Poor (1)</span>
            <span className="text-indigo-600 font-semibold">Current: {formData.quality}</span>
            <span>Excellent (10)</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          Add Sleep Log
        </button>
      </form>
    </div>
  );
}

export default SleepLogForm;

