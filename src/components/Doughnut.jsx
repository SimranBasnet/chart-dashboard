import { useEffect, useRef } from "react";          // ✅ added useRef
import Chart from "chart.js/auto";                  // ✅ added missing import
import { students } from "../data/data";

const colors = [
  '#2196f3','#4caf50','#e24b4a','#ff9800','#9c27b0',
  '#00bcd4','#f44336','#8bc34a','#3f51b5','#ff5722'
];

const Doughnut = () => {
  const chartRef = useRef(null);                    // ✅ useRef now imported

  useEffect(() => {
    const ctx = chartRef.current;

    const labels = students.map(s => s.name);
    const attendance = students.map(s => s.attendance);

    // ✅ data defined INSIDE the component, before config
    const data = {
      labels,
      datasets: [{
        label: 'Attendance %',
        data: attendance,
        backgroundColor: colors,
        borderWidth: 2,
        hoverOffset: 10,
      }]
    };

    const chart = new Chart(ctx, {
      type: 'doughnut',
      data: data,             // ✅ data is now defined before use
      options: {
        responsive: true,
        plugins: {
          legend: { display: true },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.label}: ${ctx.parsed}% attendance`
            }
          }
        },
        cutout: '60%',
      }
    });

    return () => chart.destroy();   // ✅ cleanup added
  }, []);

  return (
    <div style={{ height: '400px', background: '#f8f9fa', borderRadius: '8px', padding: '1rem' }}>
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default Doughnut;