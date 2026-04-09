import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { students } from '../data/data.js';

const BarChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current;

    // 🧠 Extract attendance data
    const labels = students.map(s => s.name);
    const attendance = students.map(s => s.attendance);

    const chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Attendance',
            data: attendance,
            backgroundColor: '#4caf50'
          }
        ]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            max: 100
          }
        }
      }
    });

    return () => chart.destroy(); // cleanup
  }, []);

  return (
    <div style={{ height: '400px', background: '#f8f9fa', borderRadius: '8px', padding: '1rem' }}>
      <h3>Attendance Bar Chart</h3>
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default BarChart;