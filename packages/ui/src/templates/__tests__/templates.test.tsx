import * as React from "react"
import { describe, expect, it } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AiAgentWorkspaceTemplate,
  FintechTradingDeskTemplate,
} from "../../index"

describe("SaaS Templates — full-page composition & interactions", () => {
  it("AiAgentWorkspaceTemplate supports chat, tool replies, and multi-view workspace navigation", async () => {
    const user = userEvent.setup()
    render(<AiAgentWorkspaceTemplate />)

    expect(screen.getByText("Edge Rate Limiter Middleware")).toBeInTheDocument()

    // Switch to Agent Fleet view and deploy a new agent
    await user.click(screen.getByRole("button", { name: /Agent Fleet/i }))
    expect(screen.getByText("Autonomous Agent Fleet")).toBeInTheDocument()

    // Switch to Usage & API Keys view and create a key
    await user.click(screen.getByRole("button", { name: /Usage & API Keys/i }))
    const keyInput = screen.getByPlaceholderText(/Key label/i)
    await user.type(keyInput, "Staging Bot")
    await user.click(screen.getByRole("button", { name: /Create Key/i }))
    expect(screen.getByText("Staging Bot")).toBeInTheDocument()

    // Start a new chat and send a prompt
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

  it("FintechTradingDeskTemplate switches markets, places a Market Long order, and updates Open Positions", async () => {
    const user = userEvent.setup()
    render(<FintechTradingDeskTemplate />)

    expect(screen.getByText("BTC/USDT Perpetual")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /Open Positions \(2\)/i })).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "ETH/USDT" }))
    expect(screen.getByText("ETH/USDT Perpetual")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /Buy \/ Long ETH \(Market\)/i }))
    expect(screen.getByRole("button", { name: /Open Positions \(3\)/i })).toBeInTheDocument()
  })
})
