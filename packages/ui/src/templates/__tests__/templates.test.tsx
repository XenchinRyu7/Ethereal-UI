import * as React from "react"
import { describe, expect, it } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AiAgentWorkspaceTemplate,
  CrmPipelineTemplate,
  FintechTradingDeskTemplate,
} from "../../index"

describe("SaaS Templates — full-page composition & interactions", () => {
  it("AiAgentWorkspaceTemplate supports chat, tool replies, and multi-view workspace navigation", async () => {
    const user = userEvent.setup()
    render(<AiAgentWorkspaceTemplate />)

    expect(screen.getByText("Edge Rate Limiter Middleware")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /Agent Fleet/i }))
    expect(screen.getByText("Autonomous Agent Fleet")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /Usage & API Keys/i }))
    const keyInput = screen.getByPlaceholderText(/Key label/i)
    await user.type(keyInput, "Staging Bot")
    await user.click(screen.getByRole("button", { name: /Create Key/i }))
    expect(screen.getByText("Staging Bot")).toBeInTheDocument()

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

  it("FintechTradingDeskTemplate supports Markets screener, Wallet deposit, and live Market Long orders", async () => {
    const user = userEvent.setup()
    render(<FintechTradingDeskTemplate />)

    expect(screen.getByText("BTC/USDT Perpetual")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /Open Positions \(2\)/i })).toBeInTheDocument()

    // Navigate to Portfolio & Wallet and simulate a deposit
    await user.click(screen.getByRole("button", { name: /Portfolio & Wallet/i }))
    await user.click(screen.getByRole("button", { name: /Deposit \+\$10,000/i }))
    expect(screen.getByText(/Deposited \$10,000 USDT/i)).toBeInTheDocument()

    // Switch back to Trade Terminal, pick ETH/USDT, and place a Market Long order
    await user.click(screen.getByRole("button", { name: /Trade Terminal/i }))
    await user.click(screen.getByRole("button", { name: "ETH/USDT" }))
    expect(screen.getByText("ETH/USDT Perpetual")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /Buy \/ Long ETH \(Market\)/i }))
    expect(screen.getByRole("button", { name: /Open Positions \(3\)/i })).toBeInTheDocument()
  })

  it("CrmPipelineTemplate adds a new deal and switches across Contacts and Forecast views", async () => {
    const user = userEvent.setup()
    render(<CrmPipelineTemplate />)

    expect(screen.getByText("Sales Deal Pipeline")).toBeInTheDocument()

    await user.type(screen.getByPlaceholderText("Deal title..."), "Global SSO Rollout")
    await user.type(screen.getByPlaceholderText("Company..."), "Garuda Cloud")
    await user.click(screen.getByRole("button", { name: /Add Deal/i }))
    expect(screen.getAllByText("Global SSO Rollout").length).toBeGreaterThanOrEqual(1)

    await user.click(screen.getByRole("button", { name: /Contacts & Accounts/i }))
    expect(screen.getByText("Hendrawan Putra")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /Revenue Forecast/i }))
    expect(screen.getByText("Projected ARR Velocity")).toBeInTheDocument()
  })
})
