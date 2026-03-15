import React from 'react';
import { useLocation } from 'react-router-dom';

const Analytics: React.FC = () => {
  const location = useLocation();
  const image = location.state?.image;

  // Mock data for demonstration (in real app, this would come from API)
  const salaryData = [
    { city: 'New York', salary: 75000 },
    { city: 'Los Angeles', salary: 80000 },
    { city: 'Chicago', salary: 70000 },
    { city: 'Houston', salary: 65000 },
    { city: 'Phoenix', salary: 60000 },
  ];

  const maxSalary = Math.max(...salaryData.map(d => d.salary));
  const barWidth = 50;
  const barGap = 20;
  const chartHeight = 200;

  // Simple city coordinates (normalized)
  const cityCoords = {
    'New York': { x: 80, y: 40 },
    'Los Angeles': { x: 20, y: 60 },
    'Chicago': { x: 60, y: 50 },
    'Houston': { x: 50, y: 80 },
    'Phoenix': { x: 30, y: 70 },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Employee Analytics</h1>
        <p className="text-gray-600">Visual insights and audit verification</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Merged Image Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">🖼️</span>
            Audit Verification Image
          </h2>

          {image ? (
            <div className="space-y-4">
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={image}
                  alt="Merged audit image"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center">
                  <span className="text-green-500 text-xl mr-2">✅</span>
                  <div>
                    <p className="font-medium text-green-800">Verification Complete</p>
                    <p className="text-sm text-green-600">Photo and signature successfully merged</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <span className="text-4xl mb-2 block">📷</span>
                <p>No image available</p>
                <p className="text-sm">Complete the verification process first</p>
              </div>
            </div>
          )}
        </div>

        {/* Salary Chart Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">📊</span>
            Salary Distribution by City
          </h2>

          <div className="space-y-4">
            <div className="flex justify-center">
              <svg width={salaryData.length * (barWidth + barGap)} height={chartHeight + 50} className="max-w-full">
                {salaryData.map((data, index) => {
                  const barHeight = (data.salary / maxSalary) * chartHeight;
                  return (
                    <g key={data.city}>
                      <rect
                        x={index * (barWidth + barGap)}
                        y={chartHeight - barHeight}
                        width={barWidth}
                        height={barHeight}
                        fill="url(#gradient)"
                        className="chart-bar"
                      />
                      <text
                        x={index * (barWidth + barGap) + barWidth / 2}
                        y={chartHeight - barHeight - 5}
                        textAnchor="middle"
                        fontSize="12"
                        fill="#374151"
                        className="font-medium"
                      >
                        ${data.salary.toLocaleString()}
                      </text>
                      <text
                        x={index * (barWidth + barGap) + barWidth / 2}
                        y={chartHeight + 20}
                        textAnchor="middle"
                        fontSize="12"
                        fill="#6B7280"
                      >
                        {data.city}
                      </text>
                    </g>
                  );
                })}
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#1E40AF', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="font-medium text-blue-800">Highest Salary</p>
                <p className="text-blue-600">${Math.max(...salaryData.map(d => d.salary)).toLocaleString()}</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="font-medium text-green-800">Average Salary</p>
                <p className="text-green-600">${Math.round(salaryData.reduce((sum, d) => sum + d.salary, 0) / salaryData.length).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* City Map Section */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <span className="text-2xl mr-2">🗺️</span>
          Employee Locations
        </h2>

        <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-8">
          <div className="flex-shrink-0">
            <svg width={120} height={100} viewBox="0 0 120 100" className="border border-gray-200 rounded-lg">
              <rect width="120" height="100" fill="#F3F4F6" />
              {Object.entries(cityCoords).map(([city, coord]) => (
                <g key={city}>
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r={4}
                    fill="#EF4444"
                    className="map-circle"
                  />
                  <text
                    x={coord.x}
                    y={coord.y - 8}
                    textAnchor="middle"
                    fontSize="8"
                    fill="#374151"
                    className="font-medium"
                  >
                    {city}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(cityCoords).map(([city, coord]) => (
                <div key={city} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div>
                    <p className="font-medium text-gray-900">{city}</p>
                    <p className="text-sm text-gray-600">
                      {salaryData.find(d => d.city === city)?.salary.toLocaleString()} employees
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start">
            <span className="text-yellow-500 text-lg mr-2">ℹ️</span>
            <div>
              <p className="font-medium text-yellow-800">Map Note</p>
              <p className="text-sm text-yellow-700">
                City coordinates are simplified for demonstration. In a production app, this would use real geographic mapping services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;