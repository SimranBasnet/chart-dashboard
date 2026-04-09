import React, { useRef , useEffect } from 'react';
import { students } from '../data/data';
import Chart from 'chart.js/auto';

const LineChart = () => {
  const chartRef = useRef (null);

   useEffect(() => {
    const ctx  = chartRef.current;

    const labels = students.map (s => s.name);
    const attendance = students.map (s => s.attendance);

    const chart = new Chart (ctx , {
      type: 'line',
      data : {
        labels : labels,
        datasets : [
          {
            label: 'Attendance',
            data : attendance,
            backgroundColor: 'pink'
          }
        ]
      },

      options : {
        responsive : true,
        scales : {
          y : {
            beginAtZero : true,
            max : 100
          }
        }
      }
    });

    return () => chart.destroy();
   }, []) ;

  return (
    <div style={{ height: '400px', background: '#f8f9fa', borderRadius: '8px', padding: '1rem' }}>
      <h3>Line Chart</h3>
      <canvas ref = {chartRef}></canvas>
    </div>
  );
};   

export default LineChart;
