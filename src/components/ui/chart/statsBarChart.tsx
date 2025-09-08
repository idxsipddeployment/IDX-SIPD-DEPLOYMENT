'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import { ApexOptions } from 'apexcharts'

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })

interface StatsBarChartData {
  name: string
  data: number[]
}

interface StatsBarChartProps {
  series: StatsBarChartData[]
  categories: string[]
  height?: number
  colors?: string[]
  title?: string
  showDataLabels?: boolean
  horizontal?: boolean
  columnWidth?: string
  borderRadius?: number
  showLegend?: boolean
  showTooltip?: boolean
  yAxisMin?: number
  yAxisMax?: number
  yAxisTickAmount?: number
  yAxisFormatter?: (value: number) => string
  xAxisLabelsStyle?: {
    colors?: string
    fontSize?: string
  }
  yAxisLabelsStyle?: {
    colors?: string
    fontSize?: string
  }
  gridColor?: string
  showGrid?: boolean
  showXAxisLines?: boolean
  showYAxisLines?: boolean
  onBarClick?: (barIndex: number, category: string) => void
}

const StatsBarChart = ({
  series,
  categories,
  height = 300,
  colors = ['#475467', '#667085', '#98A2B3', '#D0D5DD', '#521A1A', '#A33333'],
  title,
  showDataLabels = true,
  horizontal = false,
  columnWidth = '60%',
  borderRadius = 4,
  showLegend = false,
  showTooltip = true,
  yAxisMin = 0,
  yAxisMax,
  yAxisTickAmount = 4,
  yAxisFormatter = (value) => `${value}`,
  xAxisLabelsStyle = {
    colors: '#667085',
    fontSize: '12px',
  },
  yAxisLabelsStyle = {
    colors: '#667085',
    fontSize: '12px',
  },
  gridColor = '#D0D5DD',
  showGrid = true,
  showXAxisLines = false,
  showYAxisLines = true,
  onBarClick,
}: StatsBarChartProps) => {
  const chartOptions: ApexOptions = {
    chart: {
      type: 'bar',
      height,
      toolbar: {
        show: false,
      },
      background: 'transparent',
      events: {
        dataPointSelection: (event, chartContext, config) => {
          if (onBarClick && config.dataPointIndex !== undefined && config.dataPointIndex >= 0) {
            onBarClick(config.dataPointIndex, categories[config.dataPointIndex])
          }
        },
      },
    },
    plotOptions: {
      bar: {
        horizontal,
        columnWidth,
        borderRadius,
        distributed: true,
      },
    },
    dataLabels: {
      enabled: showDataLabels,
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
      categories,
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: xAxisLabelsStyle,
      },
    },
    yaxis: {
      min: yAxisMin,
      max: yAxisMax,
      tickAmount: yAxisTickAmount,
      labels: {
        style: yAxisLabelsStyle,
        formatter: yAxisFormatter,
      },
    },
    grid: {
      show: showGrid,
      borderColor: gridColor,
      strokeDashArray: 0,
      position: 'back',
      xaxis: {
        lines: {
          show: showXAxisLines,
        },
      },
      yaxis: {
        lines: {
          show: showYAxisLines,
        },
      },
    },
    colors,
    legend: {
      show: showLegend,
    },
    tooltip: {
      enabled: showTooltip,
      theme: 'light',
      style: {
        fontSize: '12px',
      },
      y: {
        formatter: yAxisFormatter,
      },
    },
  }

  return <Chart options={chartOptions} series={series} type='bar' height={height} />
}

export default StatsBarChart
