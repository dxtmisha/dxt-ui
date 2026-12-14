import { describe, expect, it } from 'vitest'
import { AiCopilotCliConfig } from '../AiCopilotCliConfig'

describe('AiCopilotCliConfig', () => {
  it('uses default copilot command and builds --output-format json argument vectors', () => {
    const config = new AiCopilotCliConfig()

    expect(config.getCommand()).toBe('copilot')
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

  it('extracts command, cwd, args, env, and timeoutMs from providerOptions.copilotCli', () => {
    const config = new AiCopilotCliConfig({
      copilotCli: {
        command: '  /usr/local/bin/copilot  ',
        cwd: '/tmp/workspace',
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
  })
})
