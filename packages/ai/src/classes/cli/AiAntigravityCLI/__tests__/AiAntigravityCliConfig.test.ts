import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliDescriptor } from '../../../../types/aiCliTypes'
import { AiAntigravityCliConfig } from '../AiAntigravityCliConfig'

describe('AiAntigravityCliConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, getters, setters, reset, and toArgs)', () => {
    it('initializes with default command agy, descriptor metadata, and undefined optional settings', () => {
      const config = new AiAntigravityCliConfig()

      expect(config.getArgs()).toBeUndefined()
      expect(config.getCommand()).toBe('agy')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
      expect(config.getDescriptor()).toEqual({
        providerId: 'antigravity-cli',
        displayName: 'Antigravity CLI',
        optionsKey: 'antigravity',
        defaultCommand: 'agy'
      })
      expect(config.toArgs('json', '', 'Ping')).toEqual(['--output-format', 'json', '-p', 'Ping'])
    })

    it('extracts providerOptions.antigravity, supports fluent chaining, builds argv, and resets cleanly', () => {
      const config = new AiAntigravityCliConfig({
        antigravity: {
          command: '  /opt/bin/agy  ',
          cwd: '  /workspace/app  ',
          args: ['--no-color', 123 as never, '--verbose'],
          env: { AGY_TOKEN: 'abc', IGNORED_NUM: 42 as never },
          timeoutMs: 15000
        }
      })

      expect(config.getCommand()).toBe('/opt/bin/agy')
      expect(config.getCwd()).toBe('/workspace/app')
      expect(config.getArgs()).toEqual(['--no-color', '--verbose'])
      expect(config.getEnv()).toEqual(expect.objectContaining({ AGY_TOKEN: 'abc' }))
      expect(config.getEnv()?.IGNORED_NUM).toBeUndefined()
      expect(config.getTimeoutMs()).toBe(15000)

      expect(config.toArgs('stream-json', '  gemini-4-hydrogen  ', 'Привет — Nguyễn 🚀')).toEqual([
        '--output-format',
        'stream-json',
        '--model',
        'gemini-4-hydrogen',
        '--no-color',
        '--verbose',
        '-p',
        'Привет — Nguyễn 🚀'
      ])

      expect(config.reset()).toBe(config)
      expect(config.getCommand()).toBe('agy')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getArgs()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('exposes exact return types for all getters and methods', () => {
      const config = new AiAntigravityCliConfig()

      expectTypeOf(config.getArgs()).toEqualTypeOf<string[] | undefined>()
      expectTypeOf(config.getCommand()).toEqualTypeOf<string>()
      expectTypeOf(config.getCwd()).toEqualTypeOf<string | undefined>()
      expectTypeOf(config.getDescriptor()).toEqualTypeOf<AiCliDescriptor>()
      expectTypeOf(config.getEnv()).toEqualTypeOf<NodeJS.ProcessEnv | undefined>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.toArgs('json', 'm', 'p')).toEqualTypeOf<string[]>()
    })
  })

  describe('Boundary values, invalid types, and timeoutMs validation', () => {
    it('falls back safely on empty/whitespace command and cwd, non-object antigravity option, and invalid timeoutMs values', () => {
      const config = new AiAntigravityCliConfig({ antigravity: [] as never })
      expect(config.getCommand()).toBe('agy')

      config.setCommand('   ')
      expect(config.getCommand()).toBe('agy')

      config.setCommand(null)
      expect(config.getCommand()).toBe('agy')

      config.setCwd('   ')
      expect(config.getCwd()).toBeUndefined()

      config.setCwd(123)
      expect(config.getCwd()).toBeUndefined()

      config.setArgs('not-an-array')
      expect(config.getArgs()).toBeUndefined()

      config.setEnv(['not', 'a', 'record'])
      expect(config.getEnv()).toBeUndefined()

      for (const invalidTimeout of [0, -1, -500, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, '1000']) {
        config.setTimeoutMs(invalidTimeout)
        expect(config.getTimeoutMs()).toBeUndefined()
      }

      config.setTimeoutMs(250)
      expect(config.getTimeoutMs()).toBe(250)
    })
  })

  describe('Immutability and instance isolation', () => {
    it('returns defensive copies from getArgs(), getEnv(), and getDescriptor() and isolates separate instances', () => {
      const first = new AiAntigravityCliConfig({
        antigravity: {
          args: ['--flag-a'],
          env: { KEY_A: '1' }
        }
      })
      const second = new AiAntigravityCliConfig({
        antigravity: {
          command: 'agy-custom'
        }
      })

      const argsCopy = first.getArgs()!
      argsCopy.push('--mutated')
      expect(first.getArgs()).toEqual(['--flag-a'])

      const envCopy = first.getEnv()!
      envCopy.KEY_A = 'corrupted'
      envCopy.INJECTED = 'yes'
      expect(first.getEnv()?.KEY_A).toBe('1')
      expect(first.getEnv()?.INJECTED).toBeUndefined()

      const descriptorCopy = first.getDescriptor()
      descriptorCopy.defaultCommand = 'mutated'
      expect(first.getDescriptor().defaultCommand).toBe('agy')

      expect(second.getCommand()).toBe('agy-custom')
      expect(second.getArgs()).toBeUndefined()
    })
  })
})
