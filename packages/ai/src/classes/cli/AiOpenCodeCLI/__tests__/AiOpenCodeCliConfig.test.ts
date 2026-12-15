import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliDescriptor } from '../../../../types/aiCliTypes'
import { AiOpenCodeCliConfig } from '../AiOpenCodeCliConfig'

describe('AiOpenCodeCliConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, Descriptor, providerOptions.openCodeCli, and toArgs)', () => {
    it('initializes with default command opencode, pre-bound descriptor, and builds opencode run --format json arguments', () => {
      const config = new AiOpenCodeCliConfig()

      expect(config.getArgs()).toBeUndefined()
      expect(config.getCommand()).toBe('opencode')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
      expect(config.getDescriptor()).toEqual({
        providerId: 'opencode-cli',
        displayName: 'OpenCode CLI',
        optionsKey: 'openCodeCli',
        defaultCommand: 'opencode'
      })

      expect(config.toArgs('json', '', 'Hello')).toEqual([
        'run',
        '--format',
        'json',
        '--',
        'Hello'
      ])

      expect(config.toArgs('stream-json', '  anthropic/claude-sonnet-4-5  ', 'Stream this')).toEqual([
        'run',
        '--format',
        'json',
        '--model',
        'anthropic/claude-sonnet-4-5',
        '--',
        'Stream this'
      ])
    })

    it('extracts providerOptions.openCodeCli, appends extra args, and resets cleanly', () => {
      const config = new AiOpenCodeCliConfig({
        openCodeCli: {
          command: '  /opt/homebrew/bin/opencode  ',
          cwd: '/tmp/workspace',
          args: ['--agent', 'build', 42 as never],
          env: { OPENCODE_API_KEY: 'test-key', IGNORED: 123 as never },
          timeoutMs: 30000
        }
      })

      expect(config.getCommand()).toBe('/opt/homebrew/bin/opencode')
      expect(config.getCwd()).toBe('/tmp/workspace')
      expect(config.getArgs()).toEqual(['--agent', 'build'])
      expect(config.getEnv()).toEqual(expect.objectContaining({ OPENCODE_API_KEY: 'test-key' }))
      expect(config.getEnv()?.IGNORED).toBeUndefined()
      expect(config.getTimeoutMs()).toBe(30000)

      expect(config.toArgs('json', '  openai/gpt-4o-mini  ', 'Привет — Nguyễn 🚀')).toEqual([
        'run',
        '--format',
        'json',
        '--model',
        'openai/gpt-4o-mini',
        '--agent',
        'build',
        '--',
        'Привет — Nguyễn 🚀'
      ])

      expect(config.reset()).toBe(config)
      expect(config.getCommand()).toBe('opencode')
      expect(config.getArgs()).toBeUndefined()
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('exposes exact return types for all getters and methods', () => {
      const config = new AiOpenCodeCliConfig()

      expectTypeOf(config.getArgs()).toEqualTypeOf<string[] | undefined>()
      expectTypeOf(config.getCommand()).toEqualTypeOf<string>()
      expectTypeOf(config.getCwd()).toEqualTypeOf<string | undefined>()
      expectTypeOf(config.getDescriptor()).toEqualTypeOf<AiCliDescriptor>()
      expectTypeOf(config.getEnv()).toEqualTypeOf<NodeJS.ProcessEnv | undefined>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.toArgs('json', 'openai/gpt-4o-mini', 'prompt')).toEqualTypeOf<string[]>()
    })
  })

  describe('Security & Boundary Guards (CLI flag injection, defensive copies, and invalid values)', () => {
    it.each([
      '- Fix lint errors\n- Add unit tests',
      '--- a/file.ts\n+++ b/file.ts',
      '--help',
      '--agent=plan',
      ''
    ])('separates positional prompt %j from CLI flags via end-of-options separator', (promptText) => {
      const config = new AiOpenCodeCliConfig()

      expect(config.toArgs('json', 'openai/gpt-4o-mini', promptText)).toEqual([
        'run',
        '--format',
        'json',
        '--model',
        'openai/gpt-4o-mini',
        '--',
        promptText
      ])
    })

    it('avoids duplicating end-of-options separator when custom args already include --', () => {
      const config = new AiOpenCodeCliConfig({
        openCodeCli: {
          args: ['--agent', 'build', '--']
        }
      })

      expect(config.toArgs('json', 'openai/gpt-4o-mini', '- bullet item')).toEqual([
        'run',
        '--format',
        'json',
        '--model',
        'openai/gpt-4o-mini',
        '--agent',
        'build',
        '--',
        '- bullet item'
      ])
    })

    it('normalizes whitespace, invalid timeoutMs, and blocks prototype pollution keys in env', () => {
      const maliciousEnv = JSON.parse(
        '{"__proto__":{"polluted":"yes"},"constructor":"bad","prototype":"bad","SAFE_KEY":"ok"}'
      ) as Record<string, string>

      const config = new AiOpenCodeCliConfig({
        openCodeCli: {
          command: '   ',
          cwd: '   ',
          env: maliciousEnv,
          timeoutMs: 0
        }
      })

      expect(config.getCommand()).toBe('opencode')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
      expect(config.getEnv()?.SAFE_KEY).toBe('ok')
      expect(Object.prototype.hasOwnProperty.call(config.getEnv(), '__proto__')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(config.getEnv(), 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(config.getEnv(), 'prototype')).toBe(false)
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()

      config.setTimeoutMs(-10)
      expect(config.getTimeoutMs()).toBeUndefined()

      config.setTimeoutMs(Number.NaN)
      expect(config.getTimeoutMs()).toBeUndefined()

      config.setTimeoutMs(Number.POSITIVE_INFINITY)
      expect(config.getTimeoutMs()).toBeUndefined()

      expect(config.toArgs('json', '   ', 'Hello')).toEqual([
        'run',
        '--format',
        'json',
        '--',
        'Hello'
      ])
    })

    it('returns defensive shallow copies and isolates independent instances', () => {
      const first = new AiOpenCodeCliConfig({
        openCodeCli: {
          command: '/opt/opencode-a',
          args: ['--agent', 'build'],
          env: { OPENCODE_PROFILE: 'first' }
        }
      })
      const second = new AiOpenCodeCliConfig({
        openCodeCli: {
          command: '/opt/opencode-b',
          args: ['--agent', 'plan'],
          env: { OPENCODE_PROFILE: 'second' }
        }
      })

      const argsCopy = first.getArgs()
      const descriptorCopy = first.getDescriptor()
      const envCopy = first.getEnv()

      argsCopy?.push('--mutated')
      descriptorCopy.defaultCommand = 'mutated'
      if (envCopy) {
        envCopy.OPENCODE_PROFILE = 'mutated'
      }

      expect(first.getArgs()).toEqual(['--agent', 'build'])
      expect(first.getDescriptor().defaultCommand).toBe('opencode')
      expect(first.getEnv()?.OPENCODE_PROFILE).toBe('first')

      expect(second.getCommand()).toBe('/opt/opencode-b')
      expect(second.getArgs()).toEqual(['--agent', 'plan'])
      expect(second.getEnv()?.OPENCODE_PROFILE).toBe('second')
    })
  })
})
