import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliDescriptor } from '../../../../types/aiCliTypes'
import { AiCursorCliConfig } from '../AiCursorCliConfig'

describe('AiCursorCliConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, providerOptions.cursorCli, and toArgs)', () => {
    it('initializes with default command agent, descriptor metadata, and builds json and stream-json arguments', () => {
      const config = new AiCursorCliConfig()

      expect(config.getArgs()).toBeUndefined()
      expect(config.getCommand()).toBe('agent')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
      expect(config.getDescriptor()).toEqual({
        providerId: 'cursor-cli',
        displayName: 'Cursor Agent CLI',
        optionsKey: 'cursorCli',
        defaultCommand: 'agent'
      })

      expect(config.toArgs('json', '', 'Hello')).toEqual([
        '--output-format',
        'json',
        '-p',
        'Hello'
      ])

      expect(config.toArgs('stream-json', '  gpt-5  ', 'Hello')).toEqual([
        '--output-format',
        'stream-json',
        '--stream-partial-output',
        '--model',
        'gpt-5',
        '-p',
        'Hello'
      ])
    })

    it('extracts providerOptions.cursorCli, supports fluent updates, preserves Unicode prompts, and resets cleanly', () => {
      const config = new AiCursorCliConfig({
        cursorCli: {
          command: '  /usr/local/bin/cursor-agent  ',
          cwd: '  /tmp/workspace  ',
          args: ['--force', '--approve-mcps', 42],
          env: { CURSOR_API_KEY: 'test-key', IGNORED: 123 },
          timeoutMs: 20000
        }
      })

      expect(config.getCommand()).toBe('/usr/local/bin/cursor-agent')
      expect(config.getCwd()).toBe('/tmp/workspace')
      expect(config.getArgs()).toEqual(['--force', '--approve-mcps'])
      expect(config.getEnv()).toEqual(expect.objectContaining({ CURSOR_API_KEY: 'test-key' }))
      expect(config.getEnv()?.IGNORED).toBeUndefined()
      expect(config.getTimeoutMs()).toBe(20000)

      expect(config.toArgs('json', '  claude-4-sonnet  ', 'Привет — Nguyễn 🚀')).toEqual([
        '--output-format',
        'json',
        '--model',
        'claude-4-sonnet',
        '--force',
        '--approve-mcps',
        '-p',
        'Привет — Nguyễn 🚀'
      ])

      expect(config.toArgs('stream-json', 'gpt-5', 'Analyze')).toEqual([
        '--output-format',
        'stream-json',
        '--stream-partial-output',
        '--model',
        'gpt-5',
        '--force',
        '--approve-mcps',
        '-p',
        'Analyze'
      ])

      expect(
        config
          .setCommand('cursor-agent-beta')
          .setCwd('/workspace/next')
          .setArgs(['--mode', 'ask'])
          .setEnv({ CURSOR_PROFILE: 'ci' })
          .setTimeoutMs(45000)
      ).toBe(config)

      expect(config.getCommand()).toBe('cursor-agent-beta')
      expect(config.getCwd()).toBe('/workspace/next')
      expect(config.getArgs()).toEqual(['--mode', 'ask'])
      expect(config.getEnv()).toEqual(expect.objectContaining({ CURSOR_PROFILE: 'ci' }))
      expect(config.getTimeoutMs()).toBe(45000)

      expect(config.reset()).toBe(config)
      expect(config.getCommand()).toBe('agent')
      expect(config.getArgs()).toBeUndefined()
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('exposes exact return types for all getters and methods', () => {
      const config = new AiCursorCliConfig()

      expectTypeOf(config.getArgs()).toEqualTypeOf<string[] | undefined>()
      expectTypeOf(config.getCommand()).toEqualTypeOf<string>()
      expectTypeOf(config.getCwd()).toEqualTypeOf<string | undefined>()
      expectTypeOf(config.getDescriptor()).toEqualTypeOf<AiCliDescriptor>()
      expectTypeOf(config.getEnv()).toEqualTypeOf<NodeJS.ProcessEnv | undefined>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.set()).toEqualTypeOf<AiCursorCliConfig>()
      expectTypeOf(config.reset()).toEqualTypeOf<AiCursorCliConfig>()
      expectTypeOf(config.toArgs('json', 'm', 'p')).toEqualTypeOf<string[]>()
    })
  })

  describe('Boundary values, whitespace inputs, and unrelated providerOptions', () => {
    it('handles whitespace command/cwd/modelId and rejects non-positive or non-finite timeoutMs', () => {
      const config = new AiCursorCliConfig({
        cursorCli: {
          command: '   \t\n  ',
          cwd: '   ',
          timeoutMs: 0
        }
      })

      expect(config.getCommand()).toBe('agent')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()

      expect(config.toArgs('stream-json', '   ', 'Prompt')).toEqual([
        '--output-format',
        'stream-json',
        '--stream-partial-output',
        '-p',
        'Prompt'
      ])

      const invalidTimeouts = [
        0,
        -1,
        -5000,
        Number.NaN,
        Number.POSITIVE_INFINITY,
        Number.NEGATIVE_INFINITY,
        '1000'
      ]

      for (const invalidTimeout of invalidTimeouts) {
        config.setTimeoutMs(invalidTimeout)
        expect(config.getTimeoutMs()).toBeUndefined()
      }
    })

    it('ignores unrelated providerOptions keys and non-object or invalid setter inputs', () => {
      const config = new AiCursorCliConfig({
        claudeCli: {
          command: 'claude',
          cwd: '/wrong',
          timeoutMs: 10000
        }
      })

      expect(config.getCommand()).toBe('agent')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()

      config
        .setArgs(null)
        .setCommand(123)
        .setCwd(false)
        .setEnv(['invalid'])

      expect(config.getCommand()).toBe('agent')
      expect(config.getArgs()).toBeUndefined()
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
    })
  })

  describe('Immutability, security boundaries, and instance isolation', () => {
    it('returns defensive copies, keeps caller inputs unmutated, and isolates sibling instances', () => {
      const inputArgs = ['--force']
      const first = new AiCursorCliConfig({
        cursorCli: {
          args: inputArgs,
          env: { CURSOR_MODE: 'ci' }
        }
      })
      const second = new AiCursorCliConfig({
        cursorCli: {
          command: 'agent-beta'
        }
      })

      inputArgs.push('--mutated-caller')
      expect(first.getArgs()).toEqual(['--force'])

      const argsCopy = first.getArgs()!
      argsCopy.push('--injected')
      expect(first.getArgs()).toEqual(['--force'])

      const envCopy = first.getEnv()!
      envCopy.CURSOR_MODE = 'mutated'
      expect(first.getEnv()?.CURSOR_MODE).toBe('ci')

      const descriptorCopy = first.getDescriptor()
      descriptorCopy.providerId = 'tampered'
      expect(first.getDescriptor().providerId).toBe('cursor-cli')

      expect(second.getCommand()).toBe('agent-beta')
      expect(second.getArgs()).toBeUndefined()
      expect(second.getEnv()).toBeUndefined()
    })

    it('filters prototype pollution keys from env configuration', () => {
      const maliciousEnv: unknown = JSON.parse(
        '{"__proto__":"polluted","constructor":"bad","prototype":"bad","CURSOR_SAFE":"ok"}'
      )

      const config = new AiCursorCliConfig()
      config.setEnv(maliciousEnv)

      const env = config.getEnv()
      expect(env?.CURSOR_SAFE).toBe('ok')
      expect(Object.prototype.hasOwnProperty.call(env ?? {}, '__proto__')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(env ?? {}, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(env ?? {}, 'prototype')).toBe(false)
      expect('polluted' in {}).toBe(false)
    })
  })
})
