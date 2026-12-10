import type * as React from "react"

export type ControlValue = string | number | boolean

export interface SelectControl {
  name: string
  label: string
  type: "select"
  options: readonly string[]
}

export interface BooleanControl {
  name: string
  label: string
  type: "boolean"
}

export interface TextControl {
  name: string
  label: string
  type: "text"
  placeholder?: string
}

export interface NumberControl {
  name: string
  label: string
  type: "number"
  min: number
  max: number
  step?: number
}

export type PlaygroundControl =
  | SelectControl
  | BooleanControl
  | TextControl
  | NumberControl

export interface PlaygroundSpec {
  componentName: string
  controls: PlaygroundControl[]
  defaultValues: Record<string, ControlValue>
  render: (values: Record<string, ControlValue>) => React.ReactNode
  generateCode: (values: Record<string, ControlValue>) => string
}
