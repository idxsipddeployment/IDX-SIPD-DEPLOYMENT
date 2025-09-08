import dynamic from 'next/dynamic'
import { ApexOptions } from 'apexcharts'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface ProductAnalyticsChartProps {
  displayData: number
  nonDisplayData: number
}

const ProductAnalyticsChart = ({ displayData, nonDisplayData }: ProductAnalyticsChartProps) => {
  const chartOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height: 300,
      toolbar: {
        show: false,
      },
      background: 'transparent',
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '60%',
        borderRadius: 4,
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ['#ffffff'],
        fontSize: '12px',
        fontWeight: 600,
      },
    },
    stroke: {
      show: false,
    },
    xaxis: {
      categories: ['Display', 'Non Display'],
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: {
          colors: '#667085',
          fontSize: '12px',
        },
      },
    },
    yaxis: {
      min: 0,
      max: 30,
      tickAmount: 4,
      labels: {
        style: {
          colors: '#667085',
          fontSize: '12px',
        },
        formatter: (value) => `${value}`,
      },
    },
    grid: {
      show: true,
      borderColor: '#D0D5DD',
      strokeDashArray: 0,
      position: 'back',
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    colors: ['#667085', '#A33333'], // Medium grey for Display, Red for Non Display
    legend: {
      show: false,
    },
    tooltip: {
      enabled: true,
      theme: 'light',
      style: {
        fontSize: '12px',
      },
      y: {
        formatter: (value) => `${value}`,
      },
    },
  }

  const chartSeries = [
    {
      name: 'Product Count',
      data: [displayData, nonDisplayData],
    },
  ]

  return (
    <div className='w-full h-full'>
      <Chart options={chartOptions} series={chartSeries} type='bar' height={300} />
    </div>
  )
}

export default ProductAnalyticsChart
