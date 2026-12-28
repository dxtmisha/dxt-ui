import { afterEach, beforeEach, expect, vi } from 'vitest'

let warnSpy: ReturnType<typeof vi.spyOn> | undefined
let errorSpy: ReturnType<typeof vi.spyOn> | undefined

beforeEach(() => {
  warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
  errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  const warnings = warnSpy?.mock.calls ?? []
  const errors = errorSpy?.mock.calls ?? []

  warnSpy?.mockRestore()
  errorSpy?.mockRestore()
  warnSpy = undefined
  errorSpy = undefined

  expect(warnings).toEqual([])
  expect(errors).toEqual([])
})
