import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartData, ChartOptions } from 'chart.js';
import { Spinner } from '../Spinner';
import { useFetch } from '../../hooks/useFetch';
import { AriaAttributes } from 'react';

interface AreaChartProps {
  dataUrl: string;
  ariaLabel: AriaAttributes['aria-label'];
}

const AreaChart: React.FC<AreaChartProps> = ({ dataUrl, ariaLabel }) => {
  const { data, loading, error } = useFetch(dataUrl);

  const chartData: ChartData<'line'> = {
    labels: data ? data.labels : [],
    datasets: [
      {
        label: 'Dataset 1',
        data: data ? data.values : [],
        fill: true,
        backgroundColor: 'rgba(75,192,192,0.2)',
        borderColor: 'rgba(75,192,192,1)',
        tension: 0.4
      }
    ]
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            label += context.raw;
            return label;
          }
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Value'
        }
      }
    }
  };

  if (loading) return <Spinner />;
  if (error) return <p>Error loading data</p>;

  return (
    <div role="img" aria-label={ariaLabel} tabIndex={0}>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default AreaChart;
