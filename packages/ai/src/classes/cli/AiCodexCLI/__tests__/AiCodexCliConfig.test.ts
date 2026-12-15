import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiCodexCliConfig } from '../AiCodexCliConfig'

describe('AiCodexCliConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, providerOptions.codexCli, and toArgs)', () => {
    it('initializes with default command codex and builds codex exec --json arguments', () => {
      const config = new AiCodexCliConfig()

      expect(config.getArgs()).toBeUndefined()
      expect(config.getCommand()).toBe('codex')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()

      expect(config.toArgs('json', '', 'Ping')).toEqual([
        'exec',
        '--json',
        'Ping'
      ])

      expect(config.toArgs('stream-json', 'gpt-5-codex', 'Stream this')).toEqual([
        'exec',
        '--json',
        '--model',
        'gpt-5-codex',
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
      expectTypeOf(config.getEnv()).toEqualTypeOf<NodeJS.ProcessEnv | undefined>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.toArgs('json', 'm', 'p')).toEqualTypeOf<string[]>()
    })
  })
})
