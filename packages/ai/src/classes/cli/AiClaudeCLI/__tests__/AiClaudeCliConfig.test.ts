import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliDescriptor } from '../../../../types/aiCliTypes'
import { AiClaudeCliConfig } from '../AiClaudeCliConfig'

describe('AiClaudeCliConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, providerOptions.claudeCli, and toArgs)', () => {
    it('initializes with default command claude, descriptor metadata, and builds json and stream-json arguments', () => {
      const config = new AiClaudeCliConfig()

      expect(config.getArgs()).toBeUndefined()
      expect(config.getCommand()).toBe('claude')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
      expect(config.getDescriptor()).toEqual({
        providerId: 'claude-cli',
        displayName: 'Claude Code CLI',
        optionsKey: 'claudeCli',
        defaultCommand: 'claude'
      })

      expect(config.toArgs('json', '', 'Ping')).toEqual([
        '--output-format',
        'json',
        '-p',
        'Ping'
      ])

      expect(config.toArgs('stream-json', 'claude-sonnet-4-5', 'Stream this')).toEqual([
        '--output-format',
        'stream-json',
        '--verbose',
        '--include-partial-messages',
        '--model',
        'claude-sonnet-4-5',
        '-p',
        'Stream this'
      ])
    })

    it('extracts providerOptions.claudeCli, appends extra args, and resets cleanly', () => {
      const config = new AiClaudeCliConfig({
        claudeCli: {
          command: '  /usr/local/bin/claude  ',
          cwd: '  /workspace/app  ',
          args: ['--max-turns', '3', 42 as never],
          env: { ANTHROPIC_LOG: 'debug', IGNORED: 1 as never },
          timeoutMs: 30000
        }
      })

      expect(config.getCommand()).toBe('/usr/local/bin/claude')
      expect(config.getCwd()).toBe('/workspace/app')
      expect(config.getArgs()).toEqual(['--max-turns', '3'])
      expect(config.getEnv()).toEqual(expect.objectContaining({ ANTHROPIC_LOG: 'debug' }))
      expect(config.getEnv()?.IGNORED).toBeUndefined()
      expect(config.getTimeoutMs()).toBe(30000)

      expect(config.toArgs('json', '  claude-opus-4-5  ', 'Привет — Nguyễn 🚀')).toEqual([
        '--output-format',
        'json',
        '--model',
        'claude-opus-4-5',
        '--max-turns',
        '3',
        '-p',
        'Привет — Nguyễn 🚀'
      ])

      expect(config.reset()).toBe(config)
      expect(config.getCommand()).toBe('claude')
      expect(config.getArgs()).toBeUndefined()
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('exposes exact return types for all getters and methods', () => {
      const config = new AiClaudeCliConfig()

      expectTypeOf(config.getArgs()).toEqualTypeOf<string[] | undefined>()
      expectTypeOf(config.getCommand()).toEqualTypeOf<string>()
      expectTypeOf(config.getCwd()).toEqualTypeOf<string | undefined>()
      expectTypeOf(config.getDescriptor()).toEqualTypeOf<AiCliDescriptor>()
      expectTypeOf(config.getEnv()).toEqualTypeOf<NodeJS.ProcessEnv | undefined>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.toArgs('json', 'm', 'p')).toEqualTypeOf<string[]>()
    })
  })

  describe('Boundary values, immutability, and instance isolation', () => {
    it('returns defensive copies and ignores whitespace command/cwd and invalid timeoutMs', () => {
      const first = new AiClaudeCliConfig({
        claudeCli: {
          args: ['--print'],
          env: { CLAUDE_MODE: 'ci' },
          cwd: '   ',
          timeoutMs: 0
        }
      })
      const second = new AiClaudeCliConfig({ claudeCli: { command: 'claude-beta' } })

      expect(first.getCwd()).toBeUndefined()
      expect(first.getTimeoutMs()).toBeUndefined()

      const argsCopy = first.getArgs()!
      argsCopy.push('--injected')
      expect(first.getArgs()).toEqual(['--print'])

      const envCopy = first.getEnv()!
      envCopy.CLAUDE_MODE = 'mutated'
      expect(first.getEnv()?.CLAUDE_MODE).toBe('ci')

      const descriptorCopy = first.getDescriptor()
      descriptorCopy.providerId = 'tampered'
      expect(first.getDescriptor().providerId).toBe('claude-cli')

      expect(second.getCommand()).toBe('claude-beta')
      expect(second.getArgs()).toBeUndefined()
    })
  })
})
