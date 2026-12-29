import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'
import { throwAiProviderImportError } from '../throwAiProviderImportError'

describe('throwAiProviderImportError', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it('throws ErrorCenterError with installation guidance and keeps the original error', () => {
    const original = new Error('Cannot find package')
    let caught: unknown

    try {
      throwAiProviderImportError('@ai-sdk/openai', original)
    } catch (error) {
      caught = error
    }

    expect(caught).toBeInstanceOf(ErrorCenterError)

    const failure = caught as ErrorCenterError
    expect(failure.getGroup()).toBe('ai-providers')
    expect(failure.getCode()).toBe('sdkUnavailable')
    expect(failure.message).toBe('Failed to load "@ai-sdk/openai". Make sure it is installed: npm install @ai-sdk/openai')
    expect(failure.getDetails()).toBe(original)
    expect(failure.cause).toBe(original)
  })

  it('re-throws an incoming ErrorCenterError unchanged', () => {
    const original = new ErrorCenterError({ group: 'ai-providers', code: 'other' })

    expect(() => throwAiProviderImportError('@ai-sdk/openai', original)).toThrow(original)
  })
})
