import { describe, expect, it } from 'vitest'
import { AiCursorCliConfig } from '../AiCursorCliConfig'

describe('AiCursorCliConfig', () => {
  it('uses default agent command and adds --stream-partial-output in stream-json mode', () => {
    const config = new AiCursorCliConfig()

    expect(config.getCommand()).toBe('agent')
    expect(config.getDescriptor()).toEqual({
      providerId: 'cursor-cli',
      displayName: 'Cursor Agent CLI',
      optionsKey: 'cursorCli',
      defaultCommand: 'agent'
    })

    expect(config.toArgs('json', '', 'Hello')).toEqual([
      '--output-format',
      'json',
      '-p',
      'Hello'
    ])

    expect(config.toArgs('stream-json', '  gpt-5  ', 'Hello')).toEqual([
      '--output-format',
      'stream-json',
      '--stream-partial-output',
      '--model',
      'gpt-5',
      '-p',
      'Hello'
    ])
  })

  it('extracts command, cwd, args, env, and timeoutMs from providerOptions.cursorCli', () => {
    const config = new AiCursorCliConfig({
      cursorCli: {
        command: '  /usr/local/bin/cursor-agent  ',
        cwd: '/tmp/workspace',
        args: ['--force', 42],
        env: { CURSOR_API_KEY: 'test-key', IGNORED: 123 },
        timeoutMs: 20000
      }
    })

    expect(config.getCommand()).toBe('/usr/local/bin/cursor-agent')
    expect(config.getCwd()).toBe('/tmp/workspace')
    expect(config.getArgs()).toEqual(['--force'])
    expect(config.getEnv()).toEqual(expect.objectContaining({ CURSOR_API_KEY: 'test-key' }))
    expect(config.getEnv()?.IGNORED).toBeUndefined()
    expect(config.getTimeoutMs()).toBe(20000)

    expect(config.toArgs('json', 'claude-4-sonnet', 'Analyze')).toEqual([
      '--output-format',
      'json',
      '--model',
      'claude-4-sonnet',
      '--force',
      '-p',
      'Analyze'
    ])
  })
})
