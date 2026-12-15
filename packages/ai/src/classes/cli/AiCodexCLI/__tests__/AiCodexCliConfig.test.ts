import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliDescriptor } from '../../../../types/aiCliTypes'
import { AiCodexCliConfig } from '../AiCodexCliConfig'

describe('AiCodexCliConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, Descriptor, providerOptions.codexCli, and toArgs)', () => {
    it('initializes with default command codex, pre-bound descriptor, and builds codex exec --json arguments', () => {
      const config = new AiCodexCliConfig()

      expect(config.getArgs()).toBeUndefined()
      expect(config.getCommand()).toBe('codex')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
      expect(config.getDescriptor()).toEqual({
        providerId: 'codex-cli',
        displayName: 'OpenAI Codex CLI',
        optionsKey: 'codexCli',
        defaultCommand: 'codex'
      })

      expect(config.toArgs('json', '', 'Ping')).toEqual([
        'exec',
        '--json',
        '--',
        'Ping'
      ])

      expect(config.toArgs('stream-json', 'gpt-5-codex', 'Stream this')).toEqual([
        'exec',
        '--json',
        '--model',
        'gpt-5-codex',
        '--',
        'Stream this'
      ])
    })

    it('extracts providerOptions.codexCli, appends extra args, and resets cleanly', () => {
      const config = new AiCodexCliConfig({
        codexCli: {
          command: '  /usr/local/bin/codex  ',
          cwd: '/workspace/app',
          args: ['--sandbox', 'read-only', 42 as never],
          env: { OPENAI_BASE_URL: 'https://api.example.com', IGNORED: 1 as never },
          timeoutMs: 30000
        }
      })

      expect(config.getCommand()).toBe('/usr/local/bin/codex')
      expect(config.getCwd()).toBe('/workspace/app')
      expect(config.getArgs()).toEqual(['--sandbox', 'read-only'])
      expect(config.getEnv()).toEqual(expect.objectContaining({ OPENAI_BASE_URL: 'https://api.example.com' }))
      expect(config.getEnv()?.IGNORED).toBeUndefined()
      expect(config.getTimeoutMs()).toBe(30000)

      expect(config.toArgs('json', '  gpt-5-codex  ', 'Привет — Nguyễn 🚀')).toEqual([
        'exec',
        '--json',
        '--model',
        'gpt-5-codex',
        '--sandbox',
        'read-only',
        '--',
        'Привет — Nguyễn 🚀'
      ])

      expect(config.reset()).toBe(config)
      expect(config.getCommand()).toBe('codex')
      expect(config.getArgs()).toBeUndefined()
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('exposes exact return types for all getters and methods', () => {
      const config = new AiCodexCliConfig()

      expectTypeOf(config.getArgs()).toEqualTypeOf<string[] | undefined>()
      expectTypeOf(config.getCommand()).toEqualTypeOf<string>()
      expectTypeOf(config.getCwd()).toEqualTypeOf<string | undefined>()
      expectTypeOf(config.getDescriptor()).toEqualTypeOf<AiCliDescriptor>()
      expectTypeOf(config.getEnv()).toEqualTypeOf<NodeJS.ProcessEnv | undefined>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.toArgs('json', 'm', 'p')).toEqualTypeOf<string[]>()
    })
  })

  describe('Security & Boundary Guards (CLI flag injection, defensive copies, and invalid values)', () => {
    it.each([
      '- Fix lint errors\n- Add unit tests',
      '--- a/file.ts\n+++ b/file.ts',
      '--help',
      '--sandbox=danger-full-access',
      ''
    ])('separates positional prompt %j from CLI flags via end-of-options separator', (promptText) => {
      const config = new AiCodexCliConfig()

      expect(config.toArgs('json', 'gpt-5-codex', promptText)).toEqual([
        'exec',
        '--json',
        '--model',
        'gpt-5-codex',
        '--',
        promptText
      ])
    })

    it('avoids duplicating end-of-options separator when custom args already include --', () => {
      const config = new AiCodexCliConfig({
        codexCli: {
          args: ['--sandbox', 'read-only', '--']
        }
      })

      expect(config.toArgs('json', 'gpt-5-codex', '- bullet item')).toEqual([
        'exec',
        '--json',
        '--model',
        'gpt-5-codex',
        '--sandbox',
        'read-only',
        '--',
        '- bullet item'
      ])
    })

    it('normalizes whitespace, invalid timeoutMs, and blocks prototype pollution keys in env', () => {
      const maliciousEnv = JSON.parse(
        '{"__proto__":{"polluted":"yes"},"constructor":"bad","prototype":"bad","SAFE_KEY":"ok"}'
      ) as Record<string, string>

      const config = new AiCodexCliConfig({
        codexCli: {
          command: '   ',
          cwd: '   ',
          env: maliciousEnv,
          timeoutMs: 0
        }
      })

      expect(config.getCommand()).toBe('codex')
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
        'exec',
        '--json',
        '--',
        'Hello'
      ])
    })

    it('returns defensive shallow copies and isolates independent instances', () => {
      const first = new AiCodexCliConfig({
        codexCli: {
          command: '/opt/codex-a',
          args: ['--sandbox', 'read-only'],
          env: { CODEX_PROFILE: 'first' }
        }
      })
      const second = new AiCodexCliConfig({
        codexCli: {
          command: '/opt/codex-b',
          args: ['--full-auto'],
          env: { CODEX_PROFILE: 'second' }
        }
      })

      const argsCopy = first.getArgs()
      const descriptorCopy = first.getDescriptor()
      const envCopy = first.getEnv()

      argsCopy?.push('--mutated')
      descriptorCopy.defaultCommand = 'mutated'
      if (envCopy) {
        envCopy.CODEX_PROFILE = 'mutated'
      }

      expect(first.getArgs()).toEqual(['--sandbox', 'read-only'])
      expect(first.getDescriptor().defaultCommand).toBe('codex')
      expect(first.getEnv()?.CODEX_PROFILE).toBe('first')

      expect(second.getCommand()).toBe('/opt/codex-b')
      expect(second.getArgs()).toEqual(['--full-auto'])
      expect(second.getEnv()?.CODEX_PROFILE).toBe('second')
    })
  })
})
