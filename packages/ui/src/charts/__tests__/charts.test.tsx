import * as React from "react"
import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AreaStatisticChart,
  BarStatisticChart,
  CandlestickChart,
  DEFAULT_TIMEFRAME_CANDLESTICKS,
  DonutStatisticChart,
  GaugeChart,
  HeatmapStatisticChart,
  LineStatisticChart,
  TreemapChart,
} from "../../charts"

describe("Statistical Charts — rendering & interactive controls", () => {
  it("AreaStatisticChart renders SVG and switches timeframes (7D / 30D / 90D)", async () => {
    const user = userEvent.setup()
    const { container } = render(<AreaStatisticChart />)

    expect(container.querySelector("svg")).toBeInTheDocument()
    const btn90d = screen.getByRole("button", { name: /90d/i })
    await user.click(btn90d)
    expect(screen.getByText("Nov")).toBeInTheDocument()
  })

  it("CandlestickChart renders OHLC candles and switches timeframes", async () => {
    const user = userEvent.setup()
    const { container } = render(
      <CandlestickChart
        title="ETH / USDT"
        timeframeData={DEFAULT_TIMEFRAME_CANDLESTICKS}
      />
    )

    expect(screen.getByText("ETH / USDT")).toBeInTheDocument()
    expect(container.querySelector("svg")).toBeInTheDocument()

    const tfButton = screen.getByRole("button", { name: "1H" })
    await user.click(tfButton)
    expect(screen.getByText(/1H Interval/i)).toBeInTheDocument()
  })

  it("renders Bar, Line, Donut, Heatmap, Gauge, and Treemap charts without errors", () => {
    const { container } = render(
      <div>
        <BarStatisticChart />
        <LineStatisticChart />
        <DonutStatisticChart />
        <HeatmapStatisticChart />
        <GaugeChart />
        <TreemapChart />
      </div>
    )

    expect(container.querySelectorAll("svg").length).toBeGreaterThanOrEqual(4)
  })
})
