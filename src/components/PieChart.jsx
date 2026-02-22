'use client';

import React from 'react';

const SimplePieChart = ({
  data = [],
  width = 500,
  height = 400,
}) => {

  if (!data.length) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400">
        No data available
      </div>
    );
  }

  const radius = Math.min(width, height) / 3;
  const innerRadius = radius * 0.55; // Donut hole
  const centerX = width / 2;
  const centerY = height / 2;

  const totalValue = data.reduce((sum, item) => sum + item.value, 0);

  const colors = [
    '#22d3ee',
    '#6366f1',
    '#f59e0b',
    '#ef4444',
    '#10b981',
    '#8b5cf6'
  ];

  let cumulativeAngle = 0;

  const createArc = (startAngle, endAngle) => {
    const x1 = centerX + radius * Math.cos(startAngle);
    const y1 = centerY + radius * Math.sin(startAngle);
    const x2 = centerX + radius * Math.cos(endAngle);
    const y2 = centerY + radius * Math.sin(endAngle);

    const x3 = centerX + innerRadius * Math.cos(endAngle);
    const y3 = centerY + innerRadius * Math.sin(endAngle);
    const x4 = centerX + innerRadius * Math.cos(startAngle);
    const y4 = centerY + innerRadius * Math.sin(startAngle);

    const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0;

    return `
      M ${x1} ${y1}
      A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}
      L ${x3} ${y3}
      A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}
      Z
    `;
  };

  return (
    <div className="flex flex-col items-center w-full">

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full max-w-xl"
      >

        {/* Title */}
        <text
          x={centerX}
          y={40}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="20"
          fontWeight="bold"
        >
          Spending Breakdown
        </text>

        {data.map((item, i) => {
          const sliceAngle = (item.value / totalValue) * 2 * Math.PI;
          const startAngle = cumulativeAngle;
          const endAngle = cumulativeAngle + sliceAngle;

          const pathData = createArc(startAngle, endAngle);
          cumulativeAngle += sliceAngle;

          return (
            <path
              key={i}
              d={pathData}
              fill={colors[i % colors.length]}
              stroke="#0f172a"
              strokeWidth={2}
              style={{
                transition: "all 0.3s ease",
                cursor: "pointer"
              }}
              onMouseEnter={(e) => {
                e.target.style.opacity = 0.85;
              }}
              onMouseLeave={(e) => {
                e.target.style.opacity = 1;
              }}
            />
          );
        })}

        {/* Center Total */}
        <text
          x={centerX}
          y={centerY - 10}
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="14"
        >
          Total Spending
        </text>

        <text
          x={centerX}
          y={centerY + 15}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="22"
          fontWeight="bold"
        >
          R{totalValue.toLocaleString()}
        </text>

      </svg>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 w-full max-w-md">
        {data.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between text-sm text-slate-300"
          >
            <div className="flex items-center space-x-2">
              <div
                className="w-4 h-4 rounded-sm"
                style={{ backgroundColor: colors[i % colors.length] }}
              />
              <span>{item.name}</span>
            </div>

            <span className="font-semibold">
              R{item.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};


// Example usage
const categoryBreakdown = [
  { name: "Groceries", value: 8200 },
  { name: "Entertainment", value: 4200 },
  { name: "Transport", value: 6100 },
  { name: "Bills", value: 7200 },
  { name: "Other", value: 3100 },
];

export default function PieChartComponent() {
  return (
    <SimplePieChart
      data={categoryBreakdown}
      width={500}
      height={400}
    />
  );
}