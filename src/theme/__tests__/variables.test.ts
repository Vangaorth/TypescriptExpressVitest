import { describe, expect, test } from "vitest"
import { variables } from "../variables"

describe("variables", () => {
  test("color should be red", () => {
    expect(variables.color).toBe("red")
  })
  test("margin should be 8", () => {
    expect(variables.margin).toBe(8)
  })
})
