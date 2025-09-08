'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import { ApexOptions } from 'apexcharts'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface BarChartData {
  year: string
  value: number
}

interface BarChartProps {
  data: BarChartData[]
  highlightIndex?: number
  highlightColor?: string
  defaultColor?: string
  height?: number | string
  title?: string
}

const BarChart = ({
  data,
  highlightIndex = 1,
  highlightColor = '#A33333',
  defaultColor = '#667085',
  height = '100%',
  title = 'Billing Amount (Rp)',
}: BarChartProps) => {
  const series = [
    {
      name: 'Billing Amount',
      data: data.map((d, i) => ({
        x: d.year,
        y: d.value,
        fillColor: i === highlightIndex ? highlightColor : defaultColor,
      })),
    },
  ]

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '50%',
        borderRadius: 4,
        distributed: true,
      },
    },
    colors: data.map((_, i) => (i === highlightIndex ? highlightColor : defaultColor)),
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      type: 'category',
      categories: data.map((d) => d.year),
    },
    yaxis: {
      title: { text: title },
    },
    tooltip: {
      y: {
        formatter: (val: number) => `Rp ${val.toLocaleString()}`,
        title: {
          formatter: () => 'Billing Amount',
        },
      },
    },
    legend: { show: false },
  }

  return <Chart options={options} series={series} type='bar' height={height} />
}

export default BarChart
