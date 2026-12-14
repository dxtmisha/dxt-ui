import { describe, expect, it } from 'vitest'
import { AiGeminiCliConfig } from '../AiGeminiCliConfig'

describe('AiGeminiCliConfig', () => {
  it('uses default gemini command and builds --output-format and -p argument vectors', () => {
    const config = new AiGeminiCliConfig()

    expect(config.getCommand()).toBe('gemini')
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

  it('extracts command, cwd, args, env, and timeoutMs from providerOptions.geminiCli', () => {
    const config = new AiGeminiCliConfig({
      geminiCli: {
        command: '  /usr/local/bin/gemini  ',
        cwd: '/tmp/workspace',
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

    expect(config.toArgs('json', 'gemini-2.5-flash', 'Analyze')).toEqual([
      '--output-format',
      'json',
      '--model',
      'gemini-2.5-flash',
      '--sandbox',
      '--yolo',
      '-p',
      'Analyze'
    ])
  })
})
