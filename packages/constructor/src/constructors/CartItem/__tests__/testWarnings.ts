import { afterEach, beforeEach, vi } from 'vitest'

let warnSpy: ReturnType<typeof vi.spyOn>
let errorSpy: ReturnType<typeof vi.spyOn>

beforeEach(() => {
  warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
  errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  const warnings = warnSpy.mock.calls.map((call: unknown[]) => call.join(' '))
  const errors = errorSpy.mock.calls.map((call: unknown[]) => call.join(' '))

  warnSpy.mockRestore()
  errorSpy.mockRestore()

  if (warnings.length > 0) {
    throw new Error(`Unexpected console.warn during test:\n${warnings.join('\n')}`)
  }

  if (errors.length > 0) {
    throw new Error(`Unexpected console.error during test:\n${errors.join('\n')}`)
  }
})
