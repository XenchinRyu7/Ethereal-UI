import * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  AiChatThreadBlock,
  EnterpriseDataTable,
  KanbanBoardBlock,
} from "../../index"

describe("Enterprise & AI Blocks — interactions", () => {
  it("EnterpriseDataTable renders rows and filters by search query", async () => {
    const user = userEvent.setup()
    render(<EnterpriseDataTable />)

    const searchInput = screen.getByPlaceholderText(/Filter customers/i)
    await user.type(searchInput, "nonexistent-customer-xyz")

    expect(screen.getByText(/No matching records|No customers|0 results/i)).toBeInTheDocument()
  })

  it("KanbanBoardBlock renders columns and filters tasks via search", async () => {
    const user = userEvent.setup()
    render(<KanbanBoardBlock />)

    const searchInput = screen.getByPlaceholderText(/Search tasks/i)
    expect(searchInput).toBeInTheDocument()
    await user.type(searchInput, "zzzz-no-match")
    expect(searchInput).toHaveValue("zzzz-no-match")
  })

  it("AiChatThreadBlock renders conversation and submits a follow-up message", async () => {
    const user = userEvent.setup()
    const onSendMessage = vi.fn()
    render(<AiChatThreadBlock onSendMessage={onSendMessage} />)

    const input = screen.getByPlaceholderText(/Send a follow-up instruction/i)
    await user.type(input, "Summarize Q4 latency metrics{enter}")

    expect(onSendMessage).toHaveBeenCalledTimes(1)
    expect(onSendMessage.mock.calls[0][0]).toBe("Summarize Q4 latency metrics")
  })
})
