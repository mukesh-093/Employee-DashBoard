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
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Analytics</h1>
      {image && (
        <div className="mb-4">
          <h2 className="text-xl font-semibold">Merged Image</h2>
          <img src={image} alt="Merged" className="border border-gray-300" />
        </div>
      )}
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Salary Distribution by City</h2>
        <svg width={salaryData.length * (barWidth + barGap)} height={chartHeight + 50}>
          {salaryData.map((data, index) => {
            const barHeight = (data.salary / maxSalary) * chartHeight;
            return (
              <g key={data.city}>
                <rect
                  x={index * (barWidth + barGap)}
                  y={chartHeight - barHeight}
                  width={barWidth}
                  height={barHeight}
                  fill="blue"
                  className="chart-bar"
                />
                <text
                  x={index * (barWidth + barGap) + barWidth / 2}
                  y={chartHeight - barHeight - 5}
                  textAnchor="middle"
                  fontSize="12"
                >
                  {data.salary}
                </text>
                <text
                  x={index * (barWidth + barGap) + barWidth / 2}
                  y={chartHeight + 20}
                  textAnchor="middle"
                  fontSize="12"
                >
                  {data.city}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mb-4">
        <h2 className="text-xl font-semibold">City Map</h2>
        <svg width={100} height={100} viewBox="0 0 100 100">
          {Object.entries(cityCoords).map(([city, coord]) => (
            <circle key={city} cx={coord.x} cy={coord.y} r={3} fill="red" className="map-circle" />
          ))}
        </svg>
        <p>City coordinates are hardcoded for demonstration. In a real app, use a mapping service.</p>
      </div>
    </div>
  );
};

export default Analytics;