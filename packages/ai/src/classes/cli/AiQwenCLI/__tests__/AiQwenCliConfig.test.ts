import { describe, expect, it } from 'vitest'
import { AiQwenCliConfig } from '../AiQwenCliConfig'

describe('AiQwenCliConfig', () => {
  it('uses default qwen command and adds --include-partial-messages in stream-json mode', () => {
    const config = new AiQwenCliConfig()

    expect(config.getCommand()).toBe('qwen')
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

  it('extracts command, cwd, args, env, and timeoutMs from providerOptions.qwenCli', () => {
    const config = new AiQwenCliConfig({
      qwenCli: {
        command: '  /usr/local/bin/qwen  ',
        cwd: '/tmp/workspace',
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

    expect(config.toArgs('json', 'qwen3-coder-flash', 'Analyze')).toEqual([
      '--output-format',
      'json',
      '--model',
      'qwen3-coder-flash',
      '--yolo',
      '-p',
      'Analyze'
    ])
  })
})
