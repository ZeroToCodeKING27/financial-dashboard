'use client';

import React from 'react';

// Production‑grade responsive SVG Bar Chart
// Improvements:
// • Rounded "nice" Y‑axis scaling
// • 5 evenly spaced ticks
// • Currency formatting
// • Axis titles
// • Fully responsive (viewBox based)

const ImprovedBarChart = ({ data, width = 900, height = 450 }) => {
  const padding = 70;

  const barGroupWidth = (width - 2 * padding) / data.length;
  const barWidth = barGroupWidth / 3;

  const allValues = data.flatMap(d => [d.product1, d.product2]);
  const rawMax = Math.max(...allValues);

  // Round up to "nice" number
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawMax)));
  const roundedMax = Math.ceil(rawMax / magnitude) * magnitude;

  const tickCount = 5;
  const step = roundedMax / tickCount;
  const ticks = Array.from({ length: tickCount + 1 }, (_, i) => i * step);

  const formatCurrency = (value) =>
    `R${value.toLocaleString()}`;

  const colors = ['#38bdf8', '#0ea5e9'];

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        style={{
          width: '100%',
          height: 'auto',
          background: '#0f172a',
          borderRadius: 16,
          boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
          fontFamily: 'sans-serif'
        }}
      >
        {/* Y Grid + Labels */}
        {ticks.map((val, i) => {
          const y = height - padding - (val / roundedMax) * (height - 2 * padding);
          return (
            <g key={i}>
              <line
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="#334155"
                strokeDasharray="4 4"
              />
              <text
                x={padding - 15}
                y={y + 4}
                textAnchor="end"
                fontSize="12"
                fill="#cbd5e1"
              >
                {formatCurrency(val)}
              </text>
            </g>
          );
        })}

        {/* X Labels */}
        {data.map((d, i) => {
          const x = padding + i * barGroupWidth + barGroupWidth / 2;
          return (
            <text
              key={i}
              x={x}
              y={height - padding + 25}
              textAnchor="middle"
              fontSize="12"
              fill="#e2e8f0"
            >
              {d.name}
            </text>
          );
        })}

        {/* Bars */}
        {data.map((d, i) => {
          const x1 = padding + i * barGroupWidth + barWidth / 2;
          const x2 = x1 + barWidth + 8;

          const y1 = height - padding - (d.product1 / roundedMax) * (height - 2 * padding);
          const y2 = height - padding - (d.product2 / roundedMax) * (height - 2 * padding);

          return (
            <g key={i}>
              <rect
                x={x1}
                y={y1}
                width={barWidth}
                height={height - padding - y1}
                fill={colors[0]}
                rx={6}
              />
              <rect
                x={x2}
                y={y2}
                width={barWidth}
                height={height - padding - y2}
                fill={colors[1]}
                rx={6}
              />
            </g>
          );
        })}

        {/* Axes */}
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={height - padding}
          stroke="#64748b"
          strokeWidth={1.5}
        />
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#64748b"
          strokeWidth={1.5}
        />

        {/* Axis Titles */}
        <text
          x={width / 2}
          y={height - 10}
          textAnchor="middle"
          fontSize="14"
          fill="#94a3b8"
        >
          Week
        </text>

        <text
          transform={`rotate(-90)`}
          x={-height / 2}
          y={10}
          textAnchor="middle"
          fontSize="14"
          fill="#94a3b8"
          
        >
          Revenue (R)
        </text>
      </svg>
    </div>
  );
};

// Example usage
const productSales = [
  { name: 'Jan9', product1: 4000, product2: 2400 },
  { name: 'Jan10', product1: 3000, product2: 2210 },
  { name: 'Jan11', product1: 2000, product2: 2290 },
  { name: 'Jan12', product1: 2780, product2: 2000 },
  { name: 'Jan13', product1: 1890, product2: 2181 },
];

export default function ImprovedBarChartComponent() {
  return <ImprovedBarChart data={productSales} />;
}
