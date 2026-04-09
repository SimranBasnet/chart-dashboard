import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { students } from '../data/data.js';

const BubbleChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current;

    const bubbleData = students.map((s, i) => ({
      label: s.name,
      data: [{
        x: i + 1,
        y: s.attendance,
        r: Math.round(s.attendance / 7), // bubble size
      }],
      backgroundColor: s.attendance < 75 ? 'rgba(226,75,74,0.75)' : 'rgba(33,150,243,0.75)',
      borderColor:     s.attendance < 75 ? '#a32d2d' : '#185fa5',
      borderWidth: 1.5,
    }));

    const chart = new Chart(ctx, {
      type: 'bubble',
      data: { datasets: bubbleData },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const s = students[ctx.datasetIndex];
                return ` ${s.name}: ${s.attendance}% attendance`;
              }
            }
          }
        },
        scales: {
          x: {
            min: 0, max: 11,
            ticks: {
              stepSize: 1,
              callback: v => v >= 1 && v <= students.length ? students[v - 1].name : '',
            }
          },
          y: {
            min: 40, max: 110,
            ticks: { callback: v => v + '%' }
          }
        }
      }
    });

    return () => chart.destroy();
  }, []);

  return (
    <div style={{ height: '400px', background: '#f8f9fa', borderRadius: '8px', padding: '1rem' }}>
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default BubbleChart;