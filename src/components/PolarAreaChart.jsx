import { useEffect, useRef } from "react";
import { students } from "../data/data";
import Chart from "chart.js/auto";

const PolaArtrChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const statusCounts = students.reduce ((acc, students) => {
      acc[students.status] = (acc[students.status] || 0 ) +1;
      return acc;
    }, {});

    const labels = ['Good ' , 'Pass' , 'Risk'] ; 
    const data = labels.map (status => statusCounts [status.toLowerCase ()] || 0);
   
    
    const ctx = document.getElementById('polarAreaChart')
    if (ctx) {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
      chartRef.current = new Chart (ctx, {
        type: 'polarArea',
         data: {
           labels: [
    'Red',
    'Green',
    'Yellow',
    'Grey',
    'Blue'   
  ],
  datasets: [{
    label: 'My First Dataset',
    data: [11, 16, 7, 3, 14],
    backgroundColor: [
      'rgb(255, 99, 132)',
      'rgb(75, 192, 192)',
      'rgb(255, 205, 86)',
      'rgb(201, 203, 207)',
      'rgb(54, 162, 235)'
    ]
  }],
         },
          options: {
            responsive : true,
            plugins : {
              title : {
                display: true,
                text: 'Polar Area Chart'
              },
              legend : {
                position : 'bottom'
              },
            },
          },
      });
    }
  }, []);
  return (
    <div style = {{ height  :'400px' , background : '#f8f9fa', borderRadius : '8px ' , padding : '1rem' } } >
      <canvas id = "polarAreaChart"></canvas>
    </div>
  );
};

export default PolaArtrChart;




