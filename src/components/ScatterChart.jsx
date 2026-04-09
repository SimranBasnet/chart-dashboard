import { useEffect, useRef } from "react";
import { students } from "../data/data";
import Chart  from "chart.js/auto";


const ScatterChart = () => {
  const chartRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect (() => {

const colorMap = { good:"rgba(29,158,117,0.8)", pass: "rgba(33,150,243,0.8)", risk: "rgba(226,75,74,0.8)"};
const borderMap = { good: "#0f6e56", pass: "#185fa5", risk: "#a32d2d" };

    const  datasets = [ 'good' , 'pass' , 'risk'].map(status => ({
     label :  status.charAt(0).toUpperCase( )+ status.slice (1),
     data : students
      .map((s,i) => ({ x:i+1 , y:s.attendance}))
      .filter((_,i) => students[i].status === status),
      backgroundColor : colorMap[status],
      borderColor : borderMap [ status],
      borderWidth : 1.5,
      pointRadius :7,
    }));

   
      if (chartRef.current) {
        chartRef.current.destroy ();
      
      chartRef.current = new Chart (canvasRef.current, {
         type: 'scatter',
        data: {datasets} ,
        options : {
          responsive  :true,
          maintainAspectRatio : false,
          scales : {
            x : {
              type : "linear",
              position  :"bottom",
              min : 0, max :11,
              ticks : {
                stepSize : 1,
                callback : v => v >= 1 && v <= students.length ? students [v-1].name : "",
              },
            },
            y: {
              min: 40,
              max : 110,
              ticks : { callback: v => v +"%"},
            },
          },
            plugins : {
              tooltip : {
                callbacks : {
                  label : ctx => {
                    const s = students [ctx.raw.x - 1];
                    return ` ${s.name}: ${s.attendance}% (${s.status})`;
                  },
                },
              },
            },
          },
        });
      }
       return () => charRef.current?.destroy();
    }, []);

return (
  <div style = {{ height : '400px' , background : '#f8f9fa' , borderRadius : '8px' , padding : '1rem' } } >
    <canvas ref = "scatterChart"></canvas>
  </div>
);
};

export default ScatterChart;