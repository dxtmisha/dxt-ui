import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliDescriptor } from '../../../../types/aiCliTypes'
import { AiGeminiCliConfig } from '../AiGeminiCliConfig'

describe('AiGeminiCliConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, providerOptions.geminiCli, and toArgs)', () => {
    it('initializes with default command gemini, descriptor metadata, and builds json and stream-json arguments', () => {
      const config = new AiGeminiCliConfig()

      expect(config.getArgs()).toBeUndefined()
      expect(config.getCommand()).toBe('gemini')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
      expect(config.getDescriptor()).toEqual({
        providerId: 'gemini-cli',
        displayName: 'Gemini CLI',
        optionsKey: 'geminiCli',
        defaultCommand: 'gemini'
      })

      expect(config.toArgs('json', '', 'Hello')).toEqual([
        '--output-format',
        'json',
        '-p',
        'Hello'
      ])

      expect(config.toArgs('stream-json', '  gemini-2.5-pro  ', 'Hello')).toEqual([
        '--output-format',
        'stream-json',
        '--model',
        'gemini-2.5-pro',
        '-p',
        'Hello'
      ])
    })

    it('extracts providerOptions.geminiCli, appends extra args, supports multilingual prompts, and resets cleanly', () => {
      const config = new AiGeminiCliConfig({
        geminiCli: {
          command: '  /usr/local/bin/gemini  ',
          cwd: '  /tmp/workspace  ',
          args: ['--sandbox', 42, '--yolo'],
          env: { GEMINI_API_KEY: 'test-key', IGNORED: 123 },
          timeoutMs: 25000
        }
      })

      expect(config.getCommand()).toBe('/usr/local/bin/gemini')
      expect(config.getCwd()).toBe('/tmp/workspace')
      expect(config.getArgs()).toEqual(['--sandbox', '--yolo'])
      expect(config.getEnv()).toEqual(expect.objectContaining({ GEMINI_API_KEY: 'test-key' }))
      expect(config.getEnv()?.IGNORED).toBeUndefined()
      expect(config.getTimeoutMs()).toBe(25000)

      expect(config.toArgs('json', '  gemini-2.5-flash  ', 'Привет — Nguyễn 🚀')).toEqual([
        '--output-format',
        'json',
        '--model',
        'gemini-2.5-flash',
        '--sandbox',
        '--yolo',
        '-p',
        'Привет — Nguyễn 🚀'
      ])

      expect(config.reset()).toBe(config)
      expect(config.getCommand()).toBe('gemini')
      expect(config.getArgs()).toBeUndefined()
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('supports fluent set() reconfiguration and ignores unrelated providerOptions keys', () => {
      const config = new AiGeminiCliConfig({
        claudeCli: {
          command: '/usr/local/bin/claude',
          timeoutMs: 10000
        }
      })

      expect(config.getCommand()).toBe('gemini')
      expect(config.getTimeoutMs()).toBeUndefined()

      expect(config.set({
        geminiCli: {
          command: 'gemini-nightly',
          cwd: '/repo',
          args: ['--approval-mode', 'auto_edit'],
          timeoutMs: 15000
        }
      })).toBe(config)

      expect(config.getCommand()).toBe('gemini-nightly')
      expect(config.getCwd()).toBe('/repo')
      expect(config.getArgs()).toEqual(['--approval-mode', 'auto_edit'])
      expect(config.getTimeoutMs()).toBe(15000)
    })

    it('exposes exact return types for all getters and methods', () => {
      const config = new AiGeminiCliConfig()

      expectTypeOf(config.getArgs()).toEqualTypeOf<string[] | undefined>()
      expectTypeOf(config.getCommand()).toEqualTypeOf<string>()
      expectTypeOf(config.getCwd()).toEqualTypeOf<string | undefined>()
      expectTypeOf(config.getDescriptor()).toEqualTypeOf<AiCliDescriptor>()
      expectTypeOf(config.getEnv()).toEqualTypeOf<NodeJS.ProcessEnv | undefined>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.toArgs('json', 'm', 'p')).toEqualTypeOf<string[]>()
    })
  })

  describe('Boundary values, immutability, security, and instance isolation', () => {
    it('returns defensive copies, ignores invalid boundary values, and isolates instances', () => {
      const first = new AiGeminiCliConfig({
        geminiCli: {
          command: '   ',
          args: ['--sandbox'],
          env: { GEMINI_MODE: 'ci' },
          cwd: '   ',
          timeoutMs: 0
        }
      })
      const second = new AiGeminiCliConfig({
        geminiCli: {
          command: 'gemini-beta',
          timeoutMs: -500
        }
      })

      expect(first.getCommand()).toBe('gemini')
      expect(first.getCwd()).toBeUndefined()
      expect(first.getTimeoutMs()).toBeUndefined()
      expect(second.getTimeoutMs()).toBeUndefined()

      const argsCopy = first.getArgs()!
      argsCopy.push('--injected')
      expect(first.getArgs()).toEqual(['--sandbox'])

      const envCopy = first.getEnv()!
      envCopy.GEMINI_MODE = 'mutated'
      expect(first.getEnv()?.GEMINI_MODE).toBe('ci')

      const descriptorCopy = first.getDescriptor()
      descriptorCopy.providerId = 'tampered'
      expect(first.getDescriptor().providerId).toBe('gemini-cli')

      expect(second.getCommand()).toBe('gemini-beta')
      expect(second.getArgs()).toBeUndefined()
    })

    it('ignores prototype-polluting keys in env and handles non-finite timeoutMs safely', () => {
      const maliciousEnv = JSON.parse('{"__proto__":{"polluted":"yes"},"constructor":"bad","prototype":"bad","GEMINI_API_KEY":"safe"}')
      const config = new AiGeminiCliConfig({
        geminiCli: {
          env: maliciousEnv
        }
      })

      config.setTimeoutMs(Number.NaN)
      expect(config.getTimeoutMs()).toBeUndefined()

      config.setTimeoutMs(Number.POSITIVE_INFINITY)
      expect(config.getTimeoutMs()).toBeUndefined()

      const env = config.getEnv()
      expect(env?.GEMINI_API_KEY).toBe('safe')
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })
  })
})
