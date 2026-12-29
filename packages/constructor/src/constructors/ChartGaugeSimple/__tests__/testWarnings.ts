import { afterEach, beforeEach, vi } from 'vitest'

let warnSpy: ReturnType<typeof vi.spyOn>
let errorSpy: ReturnType<typeof vi.spyOn>

beforeEach(() => {
  warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
  errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  const warnings = warnSpy.mock.calls.map((args: unknown[]) => args.join(' '))
  const errors = errorSpy.mock.calls.map((args: unknown[]) => args.join(' '))
  warnSpy.mockRestore()
  errorSpy.mockRestore()

  if (warnings.length > 0) {
    throw new Error(`Unexpected console.warn:\n${warnings.join('\n')}`)
  }

  if (errors.length > 0) {
    throw new Error(`Unexpected console.error:\n${errors.join('\n')}`)
  }
})
