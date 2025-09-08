'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import { ApexOptions } from 'apexcharts'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface SeriesData {
  name: string
  data: number[]
}

interface MultiSeriesBarChartProps {
  series: SeriesData[]
  categories: string[]
  colors?: string[]
  height?: number | string
  yAxisTitle?: string
  columnWidth?: string
}

const MultiSeriesBarChart = ({
  series,
  categories,
  colors = ['#A33333', '#6D2222', '#882B2B', '#521A1A'],
  height = '100%',
  yAxisTitle = 'Billion IDR',
  columnWidth = '60%',
}: MultiSeriesBarChartProps) => {
  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height: '100%',
      stacked: false,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth,
        borderRadius: 4,
      },
    },
    xaxis: {
      categories,
      labels: {
        style: {
          colors: '#667085',
          fontSize: '12px',
        },
      },
    },
    yaxis: {
      title: { text: yAxisTitle },
      min: 0,
      max: 45,
      tickAmount: 6,
      labels: {
        style: {
          colors: '#667085',
          fontSize: '12px',
        },
        formatter: (value) => `${value}`,
      },
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (val: number) => `IDR ${val?.toLocaleString() || 0} B`,
      },
    },
    colors,
    legend: {
      show: false,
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
  }

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <Chart options={options} series={series} type='bar' height={height} />
    </div>
  )
}

export default MultiSeriesBarChart
