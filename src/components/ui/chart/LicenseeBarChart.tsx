'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import { ApexOptions } from 'apexcharts'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface LicenseeData {
  month: string
  licensee: number
  unlicensee: number
}

interface LicenseeBarChartProps {
  data: LicenseeData[]
  height?: number | string
}

const LicenseeBarChart = ({ data, height = '100%' }: LicenseeBarChartProps) => {
  const series = [
    {
      name: 'Licensee',
      data: data.map((d) => d.licensee),
    },
    {
      name: 'Unlicensee',
      data: data.map((d) => d.unlicensee),
    },
  ]

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height,
      toolbar: { show: false },
      stacked: false,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '60%',
        borderRadius: 4,
      },
    },
    colors: ['#475467', '#667085'], // Dark grey for Licensee, Medium grey for Unlicensee
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: data.map((d) => d.month),
      labels: {
        style: {
          colors: '#667085',
          fontSize: '12px',
        },
      },
    },
    yaxis: {
      min: 0,
      max: 200,
      tickAmount: 4,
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
        formatter: (val: number) => `${val}`,
      },
    },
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

  return <Chart options={options} series={series} type='bar' height={height} />
}

export default LicenseeBarChart
