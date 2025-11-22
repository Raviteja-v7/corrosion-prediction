import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { AlertCircle, TrendingUp, Activity, Droplets, Wind, Thermometer } from 'lucide-react';

export default function CorrosionPredictor() {
  const [formData, setFormData] = useState({
    temperature: 25,
    humidity: 60,
    pH: 7,
    chlorideConcentration: 0.5,
    materialType: 'steel',
    exposureTime: 12,
    coatingThickness: 50,
    environmentalCondition: 'urban'
  });

  const [prediction, setPrediction] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const materialTypes = ['steel', 'aluminum', 'copper', 'stainless-steel', 'galvanized-steel'];
  const environments = ['urban', 'marine', 'industrial', 'rural'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const calculatePrediction = async () => {
    setLoading(true);
    setError(null);

    try {
      // Call the Flask backend API
      const response = await fetch('http://127.0.0.1:5000/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to get prediction from server');
      }

      const data = await response.json();

      if (data.success) {
        setPrediction(data.prediction);
        setShowResults(true);
      } else {
        throw new Error(data.error || 'Prediction failed');
      }
    } catch (err) {
      setError(err.message);
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">AI Corrosion Forecasting System</h1>
          <p className="text-blue-200">Advanced predictive analysis for corrosion monitoring</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Form */}
          <div className="lg:col-span-1 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <Activity className="w-6 h-6" />
              Input Parameters
            </h2>

            <div className="space-y-4">
              {/* Temperature */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-blue-200 mb-1">
                  <Thermometer className="w-4 h-4" />
                  Temperature (°C)
                </label>
                <input
                  type="number"
                  name="temperature"
                  value={formData.temperature}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Humidity */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-blue-200 mb-1">
                  <Droplets className="w-4 h-4" />
                  Humidity (%)
                </label>
                <input
                  type="number"
                  name="humidity"
                  value={formData.humidity}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* pH Level */}
              <div>
                <label className="text-sm font-medium text-blue-200 mb-1 block">pH Level</label>
                <input
                  type="number"
                  step="0.1"
                  name="pH"
                  value={formData.pH}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Chloride Concentration */}
              <div>
                <label className="text-sm font-medium text-blue-200 mb-1 block">Chloride Concentration (mg/L)</label>
                <input
                  type="number"
                  step="0.1"
                  name="chlorideConcentration"
                  value={formData.chlorideConcentration}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Material Type */}
              <div>
                <label className="text-sm font-medium text-blue-200 mb-1 block">Material Type</label>
                <select
                  name="materialType"
                  value={formData.materialType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {materialTypes.map(type => (
                    <option key={type} value={type} className="bg-slate-800">
                      {type.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                    </option>
                  ))}
                </select>
              </div>

              {/* Coating Thickness */}
              <div>
                <label className="text-sm font-medium text-blue-200 mb-1 block">Coating Thickness (μm)</label>
                <input
                  type="number"
                  name="coatingThickness"
                  value={formData.coatingThickness}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Environmental Condition */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-blue-200 mb-1">
                  <Wind className="w-4 h-4" />
                  Environmental Condition
                </label>
                <select
                  name="environmentalCondition"
                  value={formData.environmentalCondition}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {environments.map(env => (
                    <option key={env} value={env} className="bg-slate-800">
                      {env.charAt(0).toUpperCase() + env.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Exposure Time */}
              <div>
                <label className="text-sm font-medium text-blue-200 mb-1 block">Exposure Time (months)</label>
                <input
                  type="number"
                  name="exposureTime"
                  value={formData.exposureTime}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Predict Button */}
              <button
                onClick={calculatePrediction}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Generate Prediction
              </button>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-2 space-y-6">
            {showResults && prediction ? (
              <>
                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-blue-200">Corrosion Rate</h3>
                      <TrendingUp className="w-5 h-5 text-blue-400" />
                    </div>
                    <p className="text-3xl font-bold text-white">{prediction.corrosionRate}</p>
                    <p className="text-xs text-blue-300 mt-1">mm/year</p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-blue-200">Total Corrosion</h3>
                      <Activity className="w-5 h-5 text-blue-400" />
                    </div>
                    <p className="text-3xl font-bold text-white">{prediction.totalCorrosion}</p>
                    <p className="text-xs text-blue-300 mt-1">mm over {formData.exposureTime} months</p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-medium text-blue-200">Risk Level</h3>
                      <AlertCircle className="w-5 h-5 text-blue-400" />
                    </div>
                    <p className={`text-3xl font-bold ${prediction.riskColor}`}>{prediction.riskLevel}</p>
                    <p className="text-xs text-blue-300 mt-1">Time to threshold: {prediction.timeToThreshold} months</p>
                  </div>
                </div>

                {/* Corrosion Forecast Chart */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                  <h2 className="text-xl font-semibold text-white mb-4">Corrosion Forecast Over Time</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={prediction.forecastData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                      <XAxis dataKey="month" stroke="#cbd5e1" label={{ value: 'Months', position: 'insideBottom', offset: -5, fill: '#cbd5e1' }} />
                      <YAxis stroke="#cbd5e1" label={{ value: 'Corrosion (mm)', angle: -90, position: 'insideLeft', fill: '#cbd5e1' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }} />
                      <Legend />
                      <Line type="monotone" dataKey="corrosion" stroke="#3b82f6" strokeWidth={3} name="Predicted Corrosion" />
                      <Line type="monotone" dataKey="threshold" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" name="Critical Threshold" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Contributing Factors */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                  <h2 className="text-xl font-semibold text-white mb-4">Contributing Factors</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={prediction.contributingFactors}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                      <XAxis dataKey="name" stroke="#cbd5e1" />
                      <YAxis stroke="#cbd5e1" label={{ value: 'Impact Score', angle: -90, position: 'insideLeft', fill: '#cbd5e1' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }} />
                      <Bar dataKey="impact" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-3">
                    {prediction.contributingFactors.map((factor, idx) => (
                      <div key={idx} className="bg-white/5 rounded-lg p-3 border border-white/10">
                        <p className="text-xs text-blue-300">{factor.name}</p>
                        <p className="text-sm font-semibold text-white">{factor.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 border border-white/20 text-center">
                <Activity className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Ready to Predict</h3>
                <p className="text-blue-200">Enter your parameters and click "Generate Prediction" to see the corrosion forecast</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}