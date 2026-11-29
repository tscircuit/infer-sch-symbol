import { expect, test } from "bun:test"
import {
  type InferSchSymbolInput,
  inferSchSymbol,
  toComponentTsx,
} from "../lib"
import { renderInference } from "./fixtures/render-inference"

// Unlabeled SOT-23 MOSFET using explicit terminalRoles and role-keyed pinAttributes.
// Output: n_channel_e_mosfet_transistor_horz; {"gate":"pin1","drain":"pin3","source":"pin2"}
test("Unlabeled NMOS with terminalRoles and role-keyed pinAttributes", async () => {
  const input: InferSchSymbolInput = {
    componentType: "nmos",
    footprint: "sot23",
    terminalRoles: {
      gate: "pin1",
      source: "pin2",
      drain: "pin3",
    },
    pinAttributes: {
      gate: {
        isInput: true,
      },
    },
  }

  const output = inferSchSymbol(input)
  const tsx = toComponentTsx(output)
  const svg = await renderInference({
    title: "Unlabeled NMOS with terminalRoles and role-keyed pinAttributes",
    input,
    output,
    tsx,
  })

  await expect(svg).toMatchSvgSnapshot(import.meta.path)
})
