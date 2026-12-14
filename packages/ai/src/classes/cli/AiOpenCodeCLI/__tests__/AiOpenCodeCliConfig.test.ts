import { describe, expect, it } from 'vitest'
import { AiOpenCodeCliConfig } from '../AiOpenCodeCliConfig'

describe('AiOpenCodeCliConfig', () => {
  it('uses default opencode command and builds run --format json argument vectors', () => {
    const config = new AiOpenCodeCliConfig()

    expect(config.getCommand()).toBe('opencode')
    expect(config.getDescriptor()).toEqual({
      providerId: 'opencode-cli',
      displayName: 'OpenCode CLI',
      optionsKey: 'openCodeCli',
      defaultCommand: 'opencode'
    })

    expect(config.toArgs('json', '', 'Hello')).toEqual([
      'run',
      '--format',
      'json',
      '--',
      'Hello'
    ])

    expect(config.toArgs('stream-json', '  anthropic/claude-sonnet-4-5  ', 'Hello')).toEqual([
      'run',
      '--format',
      'json',
      '--model',
      'anthropic/claude-sonnet-4-5',
      '--',
      'Hello'
    ])
  })

  it('extracts command, cwd, args, env, and timeoutMs from providerOptions.openCodeCli', () => {
    const config = new AiOpenCodeCliConfig({
      openCodeCli: {
        command: '  /opt/homebrew/bin/opencode  ',
        cwd: '/tmp/workspace',
        args: ['--agent', 'build', 42],
        env: { OPENCODE_API_KEY: 'test-key', IGNORED: 123 },
        timeoutMs: 30000
      }
    })

    expect(config.getCommand()).toBe('/opt/homebrew/bin/opencode')
    expect(config.getCwd()).toBe('/tmp/workspace')
    expect(config.getArgs()).toEqual(['--agent', 'build'])
    expect(config.getEnv()).toEqual(expect.objectContaining({ OPENCODE_API_KEY: 'test-key' }))
    expect(config.getEnv()?.IGNORED).toBeUndefined()
    expect(config.getTimeoutMs()).toBe(30000)

    expect(config.toArgs('json', 'openai/gpt-4o-mini', '-prompt')).toEqual([
      'run',
      '--format',
      'json',
      '--model',
      'openai/gpt-4o-mini',
      '--agent',
      'build',
      '--',
      '-prompt'
    ])
  })
})
