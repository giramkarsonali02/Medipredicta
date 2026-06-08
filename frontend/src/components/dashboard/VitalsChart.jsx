import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const VitalsChart = ({ title, data, colorPrimary, colorBg }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: title,
        align: 'start',
        font: {
          size: 16,
          weight: 'bold',
          family: "'Inter', sans-serif"
        },
        color: '#374151',
        padding: { top: 0, bottom: 20 }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#1f2937',
        titleFont: { size: 13, family: "'Inter', sans-serif" },
        bodyFont: { size: 13, family: "'Inter', sans-serif" },
        padding: 12,
        cornerRadius: 8,
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          font: { family: "'Inter', sans-serif", size: 12 },
          color: '#6b7280'
        }
      },
      y: {
        border: { display: false },
        grid: {
          color: '#f3f4f6',
        },
        ticks: {
          font: { family: "'Inter', sans-serif", size: 12 },
          color: '#6b7280'
        }
      }
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    },
    elements: {
      line: {
        tension: 0.4 // Smooth curve
      },
      point: {
        radius: 0,
        hitRadius: 10,
        hoverRadius: 6
      }
    }
  };

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        fill: true,
        label: title,
        data: data.values,
        borderColor: colorPrimary,
        backgroundColor: colorBg,
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-[350px]">
      <Line options={options} data={chartData} />
    </div>
  );
};

export default VitalsChart;
