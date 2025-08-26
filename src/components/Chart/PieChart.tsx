import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartData, ChartOptions } from 'chart.js';
import { Spinner } from '../Spinner';
import { useFetch } from '../../hooks/useFetch';
import { AriaAttributes } from 'react';

interface PieChartProps {
  dataUrl: string;
  ariaLabel: AriaAttributes['aria-label'];
}

const PieChart: React.FC<PieChartProps> = ({ dataUrl, ariaLabel }) => {
  const { data, loading, error } = useFetch(dataUrl);

  const chartData: ChartData<'pie'> = {
    labels: data ? data.labels : [],
    datasets: [
      {
        data: data ? data.values : [],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
        hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
      }
    ]
  };

  const options: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.label || '';
            if (label) {
              label += ': ';
            }
            label += context.raw;
            return label;
          }
        }
      }
    }
  };

  if (loading) return <Spinner />;
  if (error) return <p>Error loading data</p>;

  return (
    <div role="img" aria-label={ariaLabel} tabIndex={0}>
      <Pie data={chartData} options={options} />
    </div>
  );
};

export default PieChart;
