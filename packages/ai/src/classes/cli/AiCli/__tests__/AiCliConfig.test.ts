import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliDescriptor, AiCliOutputFormat } from '../../../../types/aiCliTypes'
import { AiCliConfig } from '../AiCliConfig'

const TEST_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'custom-cli',
  displayName: 'Custom CLI',
  optionsKey: 'customCli',
  defaultCommand: 'custom-bin'
}

class CustomFormatCliConfig extends AiCliConfig {
  protected override toFormatArgs(outputFormat: AiCliOutputFormat): string[] {
    return ['--format', outputFormat, '--extra-flag']
  }
}

describe('AiCliConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, getters, setters, reset, and toArgs)', () => {
    it('initializes with descriptor defaults and builds basic json and stream-json argument vectors', () => {
      const config = new AiCliConfig(TEST_DESCRIPTOR)

      expect(config.getCommand()).toBe('custom-bin')
      expect(config.getArgs()).toBeUndefined()
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
      expect(config.getDescriptor()).toEqual(TEST_DESCRIPTOR)

      expect(config.toArgs('json', '', 'Hello')).toEqual(['--output-format', 'json', '-p', 'Hello'])
      expect(config.toArgs('stream-json', '  model-v1  ', 'Привет — Nguyễn 🚀')).toEqual([
        '--output-format',
        'stream-json',
        '--model',
        'model-v1',
        '-p',
        'Привет — Nguyễn 🚀'
      ])
    })

    it('extracts providerOptions by optionsKey, supports fluent chaining, subclass toFormatArgs, and reset()', () => {
      const config = new CustomFormatCliConfig(TEST_DESCRIPTOR, {
        customCli: {
          command: '  /usr/local/bin/custom-bin  ',
          cwd: '  /workspace/project  ',
          args: ['--flag-1', 123 as never, '--flag-2'],
          env: { CUSTOM_KEY: 'value', NON_STRING: 42 as never },
          timeoutMs: 12000
        }
      })

      expect(config.getCommand()).toBe('/usr/local/bin/custom-bin')
      expect(config.getCwd()).toBe('/workspace/project')
      expect(config.getArgs()).toEqual(['--flag-1', '--flag-2'])
      expect(config.getEnv()).toEqual(expect.objectContaining({ CUSTOM_KEY: 'value' }))
      expect(config.getEnv()?.NON_STRING).toBeUndefined()
      expect(config.getTimeoutMs()).toBe(12000)

      expect(config.toArgs('stream-json', 'm-1', 'Prompt')).toEqual([
        '--format',
        'stream-json',
        '--extra-flag',
        '--model',
        'm-1',
        '--flag-1',
        '--flag-2',
        '-p',
        'Prompt'
      ])

      expect(config.setCommand('alt-bin').setCwd('/tmp').setTimeoutMs(500)).toBe(config)
      expect(config.getCommand()).toBe('alt-bin')
      expect(config.getCwd()).toBe('/tmp')
      expect(config.getTimeoutMs()).toBe(500)

      expect(config.reset()).toBe(config)
      expect(config.getCommand()).toBe('custom-bin')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getArgs()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('exposes exact return types for all public methods', () => {
      const config = new AiCliConfig(TEST_DESCRIPTOR)

      expectTypeOf(config.getArgs()).toEqualTypeOf<string[] | undefined>()
      expectTypeOf(config.getCommand()).toEqualTypeOf<string>()
      expectTypeOf(config.getCwd()).toEqualTypeOf<string | undefined>()
      expectTypeOf(config.getDescriptor()).toEqualTypeOf<AiCliDescriptor>()
      expectTypeOf(config.getEnv()).toEqualTypeOf<NodeJS.ProcessEnv | undefined>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.toArgs('json', 'model', 'prompt')).toEqualTypeOf<string[]>()
    })
  })

  describe('Boundary values, whitespace normalization, and invalid inputs', () => {
    it('normalizes empty and whitespace-only command/cwd and rejects invalid args, env, and timeoutMs', () => {
      const config = new AiCliConfig(TEST_DESCRIPTOR, { customCli: ['invalid'] as never })

      expect(config.getCommand()).toBe('custom-bin')
      expect(config.getCwd()).toBeUndefined()

      config.setCommand('   ')
      expect(config.getCommand()).toBe('custom-bin')

      config.setCommand(undefined)
      expect(config.getCommand()).toBe('custom-bin')

      config.setCwd('')
      expect(config.getCwd()).toBeUndefined()

      config.setCwd('   \t\n  ')
      expect(config.getCwd()).toBeUndefined()

      config.setCwd(42)
      expect(config.getCwd()).toBeUndefined()

      config.setArgs('not-array')
      expect(config.getArgs()).toBeUndefined()

      config.setEnv(['not-record'])
      expect(config.getEnv()).toBeUndefined()

      for (const invalidTimeout of [0, -1, -100, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, '500', null, false]) {
        config.setTimeoutMs(invalidTimeout)
        expect(config.getTimeoutMs()).toBeUndefined()
      }

      expect(config.toArgs('json', '   ', '')).toEqual(['--output-format', 'json', '-p', ''])
    })
  })

  describe('Immutability, prototype pollution protection, and instance isolation', () => {
    it('returns defensive copies from getArgs(), getEnv(), and getDescriptor() and filters prototype keys', () => {
      const pollutedEnv = JSON.parse('{"__proto__":"bad","constructor":"bad","prototype":"bad","SAFE_KEY":"ok"}') as Record<string, unknown>
      const first = new AiCliConfig(TEST_DESCRIPTOR, {
        customCli: {
          args: ['--one'],
          env: pollutedEnv as never
        }
      })
      const second = new AiCliConfig(TEST_DESCRIPTOR, {
        customCli: { command: 'second-bin' }
      })

      const argsCopy = first.getArgs()!
      argsCopy.push('--mutated')
      expect(first.getArgs()).toEqual(['--one'])

      const envCopy = first.getEnv()!
      expect(envCopy.SAFE_KEY).toBe('ok')
      expect(Object.prototype.hasOwnProperty.call(envCopy, '__proto__')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(envCopy, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(envCopy, 'prototype')).toBe(false)
      envCopy.SAFE_KEY = 'changed'
      expect(first.getEnv()?.SAFE_KEY).toBe('ok')

      const descriptorCopy = first.getDescriptor()
      descriptorCopy.providerId = 'mutated-id'
      expect(first.getDescriptor().providerId).toBe('custom-cli')
      expect(TEST_DESCRIPTOR.providerId).toBe('custom-cli')

      expect(second.getCommand()).toBe('second-bin')
      expect(second.getArgs()).toBeUndefined()
    })
  })
})
