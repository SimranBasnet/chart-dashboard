import React, { useEffect, useRef } from "react";
import { students } from "../data/data.js";
import { Chart } from "chart.js/auto";

const RadarChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const statusCounts = students.reduce((acc, student) => {
      acc[student.status] = (acc[student.status] || 0) + 1;
      return acc;
    }, {});

    const labels = ['Good', 'Pass', 'Risk'];
    const data = labels.map(status => statusCounts[status.toLowerCase()] || 0);

    const ctx = document.getElementById('radarChart');
    if (ctx) {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
      chartRef.current = new Chart(ctx, {
        type: 'radar',
        data: {
          labels,
          datasets: [{
            label: 'Student Status Count',
            data,
            fill: true,
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            borderColor: 'rgb(255, 99, 132)',
            pointBackgroundColor: 'rgb(255, 99, 132)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgb(255, 99, 132)'
          }],
        },
        options: {
          elements: {
            line: {
              borderWidth: 3,
            },
          },
          scales: {
            r: {
              ticks: {
                stepSize: 1,
              },
            },
          },
        },
      });
    }
  }, []);

  return (
    <div style={{ height: '400px', background: '#f8f9fa', borderRadius: '8px', padding: '1rem' }}>
      <canvas id="radarChart"></canvas>
    </div>
  );
};

export default RadarChart;
