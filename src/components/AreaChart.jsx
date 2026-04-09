import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { students } from '../data/data';

const AreaChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current;

    // 🧠 Extract attendance data
    const labels = students.map(s => s.name);
    const attendance = students.map(s => s.attendance);

    const chart = new Chart(ctx, {
      type: 'line', // line + fill = area chart
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Attendance',
            data: attendance,
            fill: true, // 🔥 makes it area chart
            backgroundColor: 'rgba(33, 150, 243, 0.2)',
            borderColor: '#2196f3',
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true
          }
        }
      }
    });

    return () => chart.destroy(); // cleanup
  }, []);

  return (
    <div style={{ height: '400px', background: '#f8f9fa', borderRadius: '8px', padding: '1rem' }}>
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default AreaChart;