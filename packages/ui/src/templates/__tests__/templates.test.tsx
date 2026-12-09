import * as React from "react"
import { describe, expect, it } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AiAgentWorkspaceTemplate,
  FintechTradingDeskTemplate,
} from "../../index"

describe("SaaS Templates — full-page composition & interactions", () => {
  it("AiAgentWorkspaceTemplate supports creating a new chat and sending a prompt with dummy AI reply", async () => {
    const user = userEvent.setup()
    render(<AiAgentWorkspaceTemplate />)

    expect(screen.getByText("Edge Rate Limiter Middleware")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /New Chat/i }))
    expect(screen.getByText("What are we building today?")).toBeInTheDocument()

    const composer = screen.getByPlaceholderText(/Message Claude 3\.7 Sonnet/i)
    await user.type(composer, "Write a PostgreSQL retention query")
    await user.click(screen.getByRole("button", { name: /Send message/i }))

    expect(screen.getAllByText("Write a PostgreSQL retention query").length).toBeGreaterThanOrEqual(1)
    await waitFor(() => {
      expect(screen.getByText(/cohort-safe PostgreSQL query/i)).toBeInTheDocument()
    })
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
