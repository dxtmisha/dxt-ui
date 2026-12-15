import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliDescriptor } from '../../../../types/aiCliTypes'
import { AiQwenCliConfig } from '../AiQwenCliConfig'

describe('AiQwenCliConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, providerOptions.qwenCli, and toArgs)', () => {
    it('initializes with default command qwen, descriptor metadata, and builds json and stream-json arguments', () => {
      const config = new AiQwenCliConfig()

      expect(config.getArgs()).toBeUndefined()
      expect(config.getCommand()).toBe('qwen')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
      expect(config.getDescriptor()).toEqual({
        providerId: 'qwen-cli',
        displayName: 'Qwen Code CLI',
        optionsKey: 'qwenCli',
        defaultCommand: 'qwen'
      })

      expect(config.toArgs('json', '', 'Hello')).toEqual([
        '--output-format',
        'json',
        '-p',
        'Hello'
      ])

      expect(config.toArgs('stream-json', '  qwen3-coder-plus  ', 'Hello')).toEqual([
        '--output-format',
        'stream-json',
        '--include-partial-messages',
        '--model',
        'qwen3-coder-plus',
        '-p',
        'Hello'
      ])
    })

    it('extracts providerOptions.qwenCli, appends extra args, and resets cleanly', () => {
      const config = new AiQwenCliConfig({
        qwenCli: {
          command: '  /usr/local/bin/qwen  ',
          cwd: '  /tmp/workspace  ',
          args: ['--yolo', 42],
          env: { QWEN_API_KEY: 'test-key', IGNORED: 123 },
          timeoutMs: 25000
        }
      })

      expect(config.getCommand()).toBe('/usr/local/bin/qwen')
      expect(config.getCwd()).toBe('/tmp/workspace')
      expect(config.getArgs()).toEqual(['--yolo'])
      expect(config.getEnv()).toEqual(expect.objectContaining({ QWEN_API_KEY: 'test-key' }))
      expect(config.getEnv()?.IGNORED).toBeUndefined()
      expect(config.getTimeoutMs()).toBe(25000)

      expect(config.toArgs('json', 'qwen3-coder-flash', 'Привет — Nguyễn 🚀')).toEqual([
        '--output-format',
        'json',
        '--model',
        'qwen3-coder-flash',
        '--yolo',
        '-p',
        'Привет — Nguyễn 🚀'
      ])

      expect(config.reset()).toBe(config)
      expect(config.getCommand()).toBe('qwen')
      expect(config.getArgs()).toBeUndefined()
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('supports fluent setter updates and ignores unrelated providerOptions keys', () => {
      const config = new AiQwenCliConfig({
        claudeCli: {
          command: '/usr/local/bin/claude',
          timeoutMs: 10000
        }
      })

      expect(config.getCommand()).toBe('qwen')
      expect(config.getTimeoutMs()).toBeUndefined()

      expect(
        config
          .setCommand('  /opt/qwen/bin/qwen  ')
          .setCwd('  /workspace/project  ')
          .setArgs(['--sandbox', '--yolo'])
          .setEnv({ QWEN_PROFILE: 'ci' })
          .setTimeoutMs(45000)
      ).toBe(config)

      expect(config.getCommand()).toBe('/opt/qwen/bin/qwen')
      expect(config.getCwd()).toBe('/workspace/project')
      expect(config.getArgs()).toEqual(['--sandbox', '--yolo'])
      expect(config.getEnv()?.QWEN_PROFILE).toBe('ci')
      expect(config.getTimeoutMs()).toBe(45000)

      expect(config.toArgs('stream-json', '   ', 'Analyze')).toEqual([
        '--output-format',
        'stream-json',
        '--include-partial-messages',
        '--sandbox',
        '--yolo',
        '-p',
        'Analyze'
      ])
    })

    it('exposes exact return types for all getters and methods', () => {
      const config = new AiQwenCliConfig()

      expectTypeOf(config.getArgs()).toEqualTypeOf<string[] | undefined>()
      expectTypeOf(config.getCommand()).toEqualTypeOf<string>()
      expectTypeOf(config.getCwd()).toEqualTypeOf<string | undefined>()
      expectTypeOf(config.getDescriptor()).toEqualTypeOf<AiCliDescriptor>()
      expectTypeOf(config.getEnv()).toEqualTypeOf<NodeJS.ProcessEnv | undefined>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.toArgs('json', 'm', 'p')).toEqualTypeOf<string[]>()
    })
  })

  describe('Boundary values, immutability, prototype safety, and instance isolation', () => {
    it('returns defensive copies and ignores whitespace command/cwd and invalid timeoutMs', () => {
      const first = new AiQwenCliConfig({
        qwenCli: {
          command: '   ',
          args: ['--yolo'],
          env: { QWEN_MODE: 'ci' },
          cwd: '   ',
          timeoutMs: 0
        }
      })
      const second = new AiQwenCliConfig({ qwenCli: { command: 'qwen-beta' } })

      expect(first.getCommand()).toBe('qwen')
      expect(first.getCwd()).toBeUndefined()
      expect(first.getTimeoutMs()).toBeUndefined()

      first.setTimeoutMs(-100)
      expect(first.getTimeoutMs()).toBeUndefined()
      first.setTimeoutMs(Number.NaN)
      expect(first.getTimeoutMs()).toBeUndefined()
      first.setTimeoutMs(Number.POSITIVE_INFINITY)
      expect(first.getTimeoutMs()).toBeUndefined()

      const argsCopy = first.getArgs()!
      argsCopy.push('--injected')
      expect(first.getArgs()).toEqual(['--yolo'])

      const envCopy = first.getEnv()!
      envCopy.QWEN_MODE = 'mutated'
      expect(first.getEnv()?.QWEN_MODE).toBe('ci')

      const descriptorCopy = first.getDescriptor()
      descriptorCopy.providerId = 'tampered'
      expect(first.getDescriptor().providerId).toBe('qwen-cli')

      expect(second.getCommand()).toBe('qwen-beta')
      expect(second.getArgs()).toBeUndefined()
    })

    it('filters prototype pollution keys from env option', () => {
      const maliciousEnv = JSON.parse(
        '{"__proto__":"polluted","constructor":"bad","prototype":"bad","SAFE_KEY":"ok"}'
      ) as Record<string, string>

      const config = new AiQwenCliConfig()
      config.setEnv(maliciousEnv)

      const env = config.getEnv()
      expect(env?.SAFE_KEY).toBe('ok')
      expect(Object.prototype.hasOwnProperty.call(env, '__proto__')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(env, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(env, 'prototype')).toBe(false)
    })
  })
})
