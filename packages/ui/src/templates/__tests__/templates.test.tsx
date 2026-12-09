import * as React from "react"
import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AiAgentWorkspaceTemplate,
  FintechTradingDeskTemplate,
} from "../../index"

describe("SaaS Templates — full-page composition & interactions", () => {
  it("AiAgentWorkspaceTemplate renders command center, increments sessions, and switches tabs", async () => {
    const user = userEvent.setup()
    render(<AiAgentWorkspaceTemplate />)

    expect(screen.getByText("AI Agent Command Center")).toBeInTheDocument()
    expect(screen.getByText("1,284")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /New Session/i }))
    expect(screen.getByText("1,285")).toBeInTheDocument()

    await user.click(screen.getByRole("tab", { name: /Execution & Quotas/i }))
    expect(screen.getByRole("tab", { name: /Execution & Quotas/i })).toHaveAttribute(
      "data-state",
      "active"
    )
  })

  it("FintechTradingDeskTemplate renders desk charts, ledger, and switches market pairs", async () => {
    const user = userEvent.setup()
    render(<FintechTradingDeskTemplate />)

    expect(screen.getByText("Institutional Trading & Treasury Desk")).toBeInTheDocument()
    expect(screen.getByText("BTC/USDT Perpetual")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "ETH/USDT" }))
    expect(screen.getByText("ETH/USDT Perpetual")).toBeInTheDocument()
    expect(screen.getByText("$29.7M")).toBeInTheDocument()
  })
})
