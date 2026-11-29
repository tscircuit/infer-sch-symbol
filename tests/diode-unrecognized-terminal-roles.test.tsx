import { expect, test } from "bun:test"
import {
  type InferSchSymbolInput,
  inferSchSymbol,
  toComponentTsx,
} from "../lib"
import { renderInference } from "./fixtures/render-inference"

// Unrecognized terminalRoles keys must not be discarded to fall back to reversed pinLabels polarity.
// Output: schematic_box with unsupported_topology diagnostic
test("Diode with unrecognized terminalRoles falls back to box instead of reversing polarity", async () => {
  const input: InferSchSymbolInput = {
    componentType: "diode",
    footprint: "sod123",
    pinLabels: {
      pin1: "A",
      pin2: "K",
    },
    terminalRoles: {
      pos: "pin2",
      neg: "pin1",
    },
  }

  const output = inferSchSymbol(input)
  const tsx = toComponentTsx(output)
  const svg = await renderInference({
    title: "Diode with unrecognized terminalRoles falls back to box",
    input,
    output,
    tsx,
  })

  await expect(svg).toMatchSvgSnapshot(import.meta.path)
})
