import * as React from "react"
import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { AiAgentWorkspaceTemplate } from "../../index"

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
})
