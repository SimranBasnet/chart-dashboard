import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import { students } from "../data/data";

const MixedChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current;

    const labels = students.map(s => s.name);
    const attendance = students.map(s => s.attendance);
    const barColors = students.map(s =>
      s.attendance < 75 ? "rgba(226,75,74,0.75)" : "rgba(33,150,243,0.75)"
    );
    const barBorders = students.map(s =>
      s.attendance < 75 ? "#a32d2d" : "#185fa5"
    );

    const chart = new Chart(ctx, {
      data: {
        labels: labels,
        datasets: [
          {
            type: "bar",
            label: "Attendance %",
            data: attendance,
            backgroundColor: barColors,
            borderColor: barBorders,
            borderWidth: 1.5,
            borderRadius: 4,
          },
          {
            type: "line",
            label: "75% Threshold",
            data: Array(students.length).fill(75),
            fill: false,
            borderColor: "#e24b4a",
            borderWidth: 2,
            borderDash: [6, 4],
            pointRadius: 0,
            tension: 0,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true },
          tooltip: {
            callbacks: {
              label: ctx =>
                ctx.datasetIndex === 0
                  ? ` ${ctx.parsed.y}% attendance`
                  : " 75% minimum threshold",
            },
          },
        },
        scales: {
          y: {
            beginAtZero: false,
            min: 40,
            max: 110,
            ticks: { callback: v => v + "%" },
            grid: { color: "rgba(136,135,128,0.15)" },
          },
          x: {
            ticks: { maxRotation: 35 },
            grid: { display: false },
          },
        },
      },
    });

    return () => chart.destroy();
  }, []);

  return (
    <div style={{ height: "400px", background: "#f8f9fa", borderRadius: "8px", padding: "1rem" }}>
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default MixedChart;