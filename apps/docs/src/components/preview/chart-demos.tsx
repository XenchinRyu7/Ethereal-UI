import * as React from "react"
import {
  AreaStatisticChart,
  BarStatisticChart,
  LineStatisticChart,
  DonutStatisticChart,
  RadialStatisticChart,
  HeatmapStatisticChart,
  CandlestickStatisticChart,
  DepthStatisticChart,
  RadarStatisticChart,
  FunnelStatisticChart,
  GaugeStatisticChart,
  TreemapStatisticChart,
} from "@etherealui/react"

export function renderChartDemo(slug: string): React.ReactNode | null {
  switch (slug) {
    case "area-chart":
      return (
        <div className="w-full max-w-2xl">
          <AreaStatisticChart />
        </div>
      )

    case "bar-chart":
      return (
        <div className="w-full max-w-2xl">
          <BarStatisticChart />
        </div>
      )

    case "line-chart":
      return (
        <div className="w-full max-w-2xl">
          <LineStatisticChart />
        </div>
      )

    case "donut-chart":
      return (
        <div className="w-full max-w-2xl">
          <DonutStatisticChart />
        </div>
      )

    case "radial-chart":
      return (
        <div className="w-full max-w-2xl">
          <RadialStatisticChart />
        </div>
      )

    case "heatmap-chart":
      return (
        <div className="w-full max-w-2xl">
          <HeatmapStatisticChart />
        </div>
      )

    case "candlestick-chart":
      return (
        <div className="w-full max-w-2xl">
          <CandlestickStatisticChart />
        </div>
      )

    case "depth-chart":
      return (
        <div className="w-full max-w-2xl">
          <DepthStatisticChart />
        </div>
      )

    case "radar-chart":
      return (
        <div className="w-full max-w-md">
          <RadarStatisticChart />
        </div>
      )

    case "funnel-chart":
      return (
        <div className="w-full max-w-xl">
          <FunnelStatisticChart />
        </div>
      )

    case "gauge-chart":
      return (
        <div className="w-full max-w-sm">
          <GaugeStatisticChart />
        </div>
      )

    case "treemap-chart":
      return (
        <div className="w-full max-w-2xl">
          <TreemapStatisticChart />
        </div>
      )
    default:
      return null
  }
}
