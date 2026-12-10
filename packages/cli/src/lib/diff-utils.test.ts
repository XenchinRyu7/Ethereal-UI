import { describe, it } from "node:test"
import assert from "node:assert/strict"
import { computeLineDiff, normalizeLineEndings } from "./diff-utils.ts"

describe("CLI diff-utils", () => {
  it("normalizes CRLF and trailing whitespace", () => {
    assert.equal(normalizeLineEndings("a\r\nb\r\n"), "a\nb")
  })

  it("reports identical files cleanly", () => {
    const res = computeLineDiff("const a = 1\nconst b = 2\n", "const a = 1\r\nconst b = 2")
    assert.equal(res.identical, true)
    assert.equal(res.added, 0)
    assert.equal(res.removed, 0)
  })

  it("counts added and removed lines and generates preview lines", () => {
    const local = "import React from 'react'\nexport const Foo = () => <div />\n"
    const remote = "import * as React from 'react'\nexport const Foo = () => <button />\nexport type FooProps = {}\n"
    const res = computeLineDiff(local, remote)
    assert.equal(res.identical, false)
    assert.ok(res.added >= 2)
    assert.ok(res.removed >= 1)
    assert.ok(res.previewLines.length > 0)
  })
})
