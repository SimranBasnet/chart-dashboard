import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import { students } from '../data/data.js';

const PieChart = () => {
const chartRef = useRef(null);

  useEffect(() => {
    // Count students by status
    const statusCounts = students.reduce((acc, student) => {
      acc[student.status] = (acc[student.status] || 0) + 1;
      return acc;
    }, {});

    const labels = ['Good', 'Pass', 'Risk'];
    const data = labels.map(status => statusCounts[status.toLowerCase()] || 0);
    const backgroundColors = ['#4CAF50', '#2196F3', '#FF9800'];

    const ctx = document.getElementById('pieChart');
    if (ctx) {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
      chartRef.current = new Chart(ctx, {
        type: 'pie',
        data: {
          labels,
          datasets: [{
            data,
            backgroundColor: backgroundColors,
          }],
        },
        options: {
          responsive: true,
          plugins: {
            title: {
              display: true,
              text: 'Student Attendance by Status'
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      });
    }
  }, []);

  return (
    <div style={{ height: '400px', background: '#f8f9fa', borderRadius: '8px', padding: '1rem' }}>
      <canvas id="pieChart"></canvas>
    </div>
  );
};

export default PieChart;
