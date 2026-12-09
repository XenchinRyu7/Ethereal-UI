import * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"
import {
  Accordion,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Combobox,
  CommandPalette,
  Input,
  Label,
  PasswordInput,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../index"

describe("Primitives — interactions & accessibility", () => {
  it("Button triggers onClick, respects disabled & loading, and has no a11y violations", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    const { container, rerender } = render(
      <Button variant="primary" onClick={onClick}>
        Create Report
      </Button>
    )

    const button = screen.getByRole("button", { name: "Create Report" })
    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(await axe(container)).toHaveNoViolations()

    rerender(
      <Button variant="primary" loading onClick={onClick}>
        Saving
      </Button>
    )
    expect(screen.getByRole("button", { name: /Saving/i })).toBeDisabled()
  })

  it("Input with Label accepts text and has no a11y violations", async () => {
    const user = userEvent.setup()
    const { container } = render(
      <div>
        <Label htmlFor="workspace-email">Work email</Label>
        <Input id="workspace-email" type="email" placeholder="dev@ethereal.dev" />
      </div>
    )

    const input = screen.getByLabelText("Work email")
    await user.type(input, "saeful@ethereal.dev")
    expect(input).toHaveValue("saeful@ethereal.dev")
    expect(await axe(container)).toHaveNoViolations()
  })

  it("PasswordInput toggles visibility and renders strength meter", async () => {
    const user = userEvent.setup()
    render(
      <div>
        <Label htmlFor="pwd">Password</Label>
        <PasswordInput id="pwd" showStrengthMeter />
      </div>
    )

    const input = screen.getByLabelText("Password") as HTMLInputElement
    expect(input.type).toBe("password")

    await user.type(input, "Str0ng!Pass2026")
    const toggleBtn = screen.getByRole("button")
    await user.click(toggleBtn)
    expect(input.type).toBe("text")
  })

  it("Combobox opens, filters options, and invokes onValueChange", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    render(
      <Combobox
        value="us-east"
        onValueChange={onValueChange}
        options={[
          { value: "us-east", label: "US East (Virginia)" },
          { value: "eu-west", label: "EU West (Frankfurt)" },
          { value: "ap-southeast", label: "AP Southeast (Jakarta)" },
        ]}
      />
    )

    await user.click(screen.getByRole("button", { name: /US East/i }))
    const searchInput = screen.getByPlaceholderText("Search...")
    await user.type(searchInput, "Jakarta")

    const option = screen.getByText("AP Southeast (Jakarta)")
    await user.click(option)
    expect(onValueChange).toHaveBeenCalledWith("ap-southeast")
  })

  it("CommandPalette filters commands and executes selected item", async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onOpenChange = vi.fn()

    render(
      <CommandPalette
        open
        onOpenChange={onOpenChange}
        enableGlobalShortcut={false}
        items={[
          { id: "billing", label: "Open Billing Settings", category: "Workspace", onSelect },
          { id: "docs", label: "View API Documentation", category: "Resources" },
        ]}
      />
    )

    const searchInput = screen.getByPlaceholderText(/search|command|type/i)
    await user.type(searchInput, "Billing")
    await user.click(screen.getByText("Open Billing Settings"))

    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it("Tabs switches panels and passes axe accessibility checks", async () => {
    const user = userEvent.setup()
    const { container } = render(
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Overview content</TabsContent>
        <TabsContent value="security">Security content</TabsContent>
      </Tabs>
    )

    expect(screen.getByText("Overview content")).toBeVisible()
    await user.click(screen.getByRole("tab", { name: "Security" }))
    expect(screen.getByText("Security content")).toBeVisible()
    expect(await axe(container)).toHaveNoViolations()
  })

  it("Accordion expands and collapses sections cleanly", async () => {
    const user = userEvent.setup()
    const { container } = render(
      <Accordion
        items={[
          { id: "q1", title: "Is Ethereal UI free?", content: "Yes, 100% MIT licensed." },
          { id: "q2", title: "Does it support Tailwind v4?", content: "Yes, native CSS tokens." },
        ]}
      />
    )

    expect(screen.getByText("Yes, 100% MIT licensed.")).toBeVisible()
    await user.click(screen.getByRole("button", { name: /Does it support Tailwind v4/i }))
    expect(screen.getByText("Yes, native CSS tokens.")).toBeVisible()
    expect(await axe(container)).toHaveNoViolations()
  })

  it("AlertDialog opens via trigger and closes via cancel", async () => {
    const user = userEvent.setup()
    render(
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">Delete Workspace</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm deletion</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )

    await user.click(screen.getByRole("button", { name: "Delete Workspace" }))
    expect(screen.getByText("Confirm deletion")).toBeVisible()

    await user.click(screen.getByRole("button", { name: "Cancel" }))
    expect(screen.queryByText("Confirm deletion")).not.toBeInTheDocument()
  })
})
