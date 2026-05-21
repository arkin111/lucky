import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'

interface KLineChartProps {
  birthDate?: string
  className?: string
}

export default function KLineChart({ birthDate, className = '' }: KLineChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current) return
    const chart = echarts.init(chartRef.current, 'dark')

    const years = Array.from({ length: 61 }, (_, i) => 1990 + i)
    const seed = birthDate
      ? birthDate.split('').reduce((a, b) => a + b.charCodeAt(0), 0)
      : 42

    const data: number[][] = []
    let base = 50
    for (let i = 0; i < years.length; i++) {
      const trend = Math.sin(i * 0.3 + seed * 0.1) * 25 + Math.sin(i * 0.1) * 15 + Math.sin(i * 0.05 + seed) * 10
      const noise = (Math.sin(i * 0.7 + seed) * 8)
      const value = base + trend + noise
      const open = value + (Math.random() - 0.5) * 5
      const close = value + (Math.random() - 0.5) * 5
      const low = Math.min(open, close) - Math.random() * 8
      const high = Math.max(open, close) + Math.random() * 8
      data.push([open, close, low, high])
      base = value
    }

    const option: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      grid: { top: 20, right: 20, bottom: 40, left: 50 },
      xAxis: {
        type: 'category',
        data: years,
        axisLine: { lineStyle: { color: '#4a3a8a' } },
        axisLabel: { color: '#b8a0d8', fontSize: 10 },
        splitLine: { show: false },
      },
      yAxis: {
        type: 'value',
        axisLine: { lineStyle: { color: '#4a3a8a' } },
        axisLabel: { color: '#b8a0d8', fontSize: 10 },
        splitLine: { lineStyle: { color: '#2a2a5a', type: 'dashed' } },
        min: 0,
        max: 100,
      },
      series: [
        {
          type: 'candlestick',
          data: data.map(([open, close, low, high], i) => [
            open,
            close,
            low,
            high,
          ]),
          itemStyle: {
            color: '#c7446a',
            color0: '#4a90d9',
            borderColor: '#c7446a',
            borderColor0: '#4a90d9',
          },
        },
        {
          type: 'line',
          data: data.map(([, close], i) => close),
          smooth: true,
          showSymbol: false,
          lineStyle: { color: '#d4a745', width: 2, opacity: 0.5 },
          silent: true,
        },
      ],
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' },
        backgroundColor: 'rgba(15, 15, 42, 0.9)',
        borderColor: '#4a3a8a',
        textStyle: { color: '#e0d8f0', fontSize: 12 },
        formatter: (params: unknown) => {
          const p = params as { name: string; data: number[] }[]
          if (!p || !p[0]) return ''
          const d = p[0].data
          return `${p[0].name}年<br/>开: ${d[1]} 收: ${d[2]}<br/>低: ${d[3]} 高: ${d[4]}`
        },
      },
    }

    chart.setOption(option)
    const handleResize = () => chart.resize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      chart.dispose()
    }
  }, [birthDate])

  return (
    <div className={className}>
      <div ref={chartRef} className="w-full h-64 md:h-80" />
      <div className="text-center text-xs text-mystic-500 mt-2">
        * 人生K线图基于出生数据模拟人生能量趋势，仅供娱乐参考
      </div>
    </div>
  )
}
