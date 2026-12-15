import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliDescriptor } from '../../../../types/aiCliTypes'
import { AiCopilotCliConfig } from '../AiCopilotCliConfig'

describe('AiCopilotCliConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, Descriptor, providerOptions.copilotCli, and toArgs)', () => {
    it('initializes with default command copilot, pre-bound descriptor, and builds --output-format json arguments for both modes', () => {
      const config = new AiCopilotCliConfig()

      expect(config.getArgs()).toBeUndefined()
      expect(config.getCommand()).toBe('copilot')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
      expect(config.getDescriptor()).toEqual({
        providerId: 'copilot-cli',
        displayName: 'GitHub Copilot CLI',
        optionsKey: 'copilotCli',
        defaultCommand: 'copilot'
      })

      expect(config.toArgs('json', '', 'Hello')).toEqual([
        '--output-format',
        'json',
        '-p',
        'Hello'
      ])

      expect(config.toArgs('stream-json', '  gpt-5  ', 'Hello')).toEqual([
        '--output-format',
        'json',
        '--model',
        'gpt-5',
        '-p',
        'Hello'
      ])
    })

    it('extracts providerOptions.copilotCli, supports fluent updates, appends extra args, and resets cleanly', () => {
      const config = new AiCopilotCliConfig({
        copilotCli: {
          command: '  /usr/local/bin/copilot  ',
          cwd: '  /tmp/workspace  ',
          args: ['--allow-all-tools', 42],
          env: { GITHUB_TOKEN: 'test-token', IGNORED: 123 },
          timeoutMs: 25000
        }
      })

      expect(config.getCommand()).toBe('/usr/local/bin/copilot')
      expect(config.getCwd()).toBe('/tmp/workspace')
      expect(config.getArgs()).toEqual(['--allow-all-tools'])
      expect(config.getEnv()).toEqual(expect.objectContaining({ GITHUB_TOKEN: 'test-token' }))
      expect(config.getEnv()?.IGNORED).toBeUndefined()
      expect(config.getTimeoutMs()).toBe(25000)

      expect(config.toArgs('json', 'claude-sonnet-4.5', 'Analyze')).toEqual([
        '--output-format',
        'json',
        '--model',
        'claude-sonnet-4.5',
        '--allow-all-tools',
        '-p',
        'Analyze'
      ])

      expect(config.toArgs('stream-json', '  claude-sonnet-4.5  ', 'Привет — Nguyễn 🚀')).toEqual([
        '--output-format',
        'json',
        '--model',
        'claude-sonnet-4.5',
        '--allow-all-tools',
        '-p',
        'Привет — Nguyễn 🚀'
      ])

      expect(
        config
          .setCommand('/opt/copilot-custom')
          .setCwd('/srv/repo')
          .setArgs(['--silent'])
          .setEnv({ COPILOT_ENV: 'prod' })
          .setTimeoutMs(5000)
      ).toBe(config)

      expect(config.getCommand()).toBe('/opt/copilot-custom')
      expect(config.getCwd()).toBe('/srv/repo')
      expect(config.getArgs()).toEqual(['--silent'])
      expect(config.getEnv()?.COPILOT_ENV).toBe('prod')
      expect(config.getTimeoutMs()).toBe(5000)

      expect(config.set({ copilotCli: { command: 'copilot-v2', timeoutMs: 10000 } })).toBe(config)
      expect(config.getCommand()).toBe('copilot-v2')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getArgs()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBe(10000)

      expect(config.reset()).toBe(config)
      expect(config.getCommand()).toBe('copilot')
      expect(config.getArgs()).toBeUndefined()
      expect(config.getCwd()).toBeUndefined()
      expect(config.getEnv()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('exposes exact return types for all getters and methods', () => {
      const config = new AiCopilotCliConfig()

      expectTypeOf(config.getArgs()).toEqualTypeOf<string[] | undefined>()
      expectTypeOf(config.getCommand()).toEqualTypeOf<string>()
      expectTypeOf(config.getCwd()).toEqualTypeOf<string | undefined>()
      expectTypeOf(config.getDescriptor()).toEqualTypeOf<AiCliDescriptor>()
      expectTypeOf(config.getEnv()).toEqualTypeOf<NodeJS.ProcessEnv | undefined>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.toArgs('json', 'gpt-5', 'prompt')).toEqualTypeOf<string[]>()
      expectTypeOf(config.toArgs('stream-json', 'gpt-5', 'prompt')).toEqualTypeOf<string[]>()
    })
  })

  describe('Boundary values, whitespace normalization, and invalid inputs', () => {
    it('ignores unrelated providerOptions keys and non-object copilotCli payloads', () => {
      const unrelated = new AiCopilotCliConfig({
        codexCli: { command: 'codex', timeoutMs: 5000 }
      })
      const invalidShape = new AiCopilotCliConfig({
        copilotCli: ['invalid'] as never
      })

      expect(unrelated.getCommand()).toBe('copilot')
      expect(unrelated.getTimeoutMs()).toBeUndefined()
      expect(invalidShape.getCommand()).toBe('copilot')
      expect(invalidShape.getCwd()).toBeUndefined()
      expect(invalidShape.getArgs()).toBeUndefined()
      expect(invalidShape.getEnv()).toBeUndefined()
      expect(invalidShape.getTimeoutMs()).toBeUndefined()
    })

    it('normalizes whitespace command/cwd/modelId and rejects invalid args, env, and timeoutMs', () => {
      const config = new AiCopilotCliConfig({
        copilotCli: {
          command: '   \t\n  ',
          cwd: '   \t\n  ',
          timeoutMs: 0
        }
      })

      expect(config.getCommand()).toBe('copilot')
      expect(config.getCwd()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()

      config.setCommand(undefined)
      expect(config.getCommand()).toBe('copilot')

      config.setCwd('')
      expect(config.getCwd()).toBeUndefined()

      config.setArgs('not-an-array')
      expect(config.getArgs()).toBeUndefined()

      config.setEnv(['not-a-record'])
      expect(config.getEnv()).toBeUndefined()

      for (const invalidTimeout of [0, -1, -50, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, '5000', null, false]) {
        config.setTimeoutMs(invalidTimeout)
        expect(config.getTimeoutMs()).toBeUndefined()
      }

      expect(config.toArgs('json', '   ', '')).toEqual([
        '--output-format',
        'json',
        '-p',
        ''
      ])

      expect(config.toArgs('stream-json', '   ', '- Fix lint\n--help')).toEqual([
        '--output-format',
        'json',
        '-p',
        '- Fix lint\n--help'
      ])
    })
  })

  describe('Security, immutability, and instance isolation', () => {
    it('blocks prototype pollution keys in env, returns defensive shallow copies, and isolates instances', () => {
      const maliciousEnv = JSON.parse(
        '{"__proto__":{"polluted":"yes"},"constructor":"bad","prototype":"bad","SAFE_KEY":"ok"}'
      ) as Record<string, string>

      const first = new AiCopilotCliConfig({
        copilotCli: {
          command: '/opt/copilot-a',
          args: ['--allow-all-tools'],
          env: maliciousEnv
        }
      })
      const second = new AiCopilotCliConfig({
        copilotCli: {
          command: '/opt/copilot-b',
          args: ['--silent'],
          env: { COPILOT_PROFILE: 'second' }
        }
      })

      const envCopy = first.getEnv()
      expect(envCopy?.SAFE_KEY).toBe('ok')
      expect(Object.prototype.hasOwnProperty.call(envCopy, '__proto__')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(envCopy, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(envCopy, 'prototype')).toBe(false)
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()

      const argsCopy = first.getArgs()
      const descriptorCopy = first.getDescriptor()

      argsCopy?.push('--mutated')
      descriptorCopy.defaultCommand = 'mutated'
      if (envCopy) {
        envCopy.SAFE_KEY = 'mutated'
      }

      expect(first.getArgs()).toEqual(['--allow-all-tools'])
      expect(first.getDescriptor().defaultCommand).toBe('copilot')
      expect(first.getEnv()?.SAFE_KEY).toBe('ok')

      expect(second.getCommand()).toBe('/opt/copilot-b')
      expect(second.getArgs()).toEqual(['--silent'])
      expect(second.getEnv()?.COPILOT_PROFILE).toBe('second')
    })
  })
})
