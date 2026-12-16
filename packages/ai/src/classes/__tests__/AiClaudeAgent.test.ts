import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { AiSingle } from '../AiSingle'
import { AiProviders } from '../Ai/AiProviders'
import { AiClaudeAgent } from '../AiClaudeAgent'
import { aiProviderClaudeAgent } from '../../functions/providers/aiProviderClaudeAgent'
import type { AiClaudeAgentMessage } from '../../types/aiClaudeAgentTypes'
import type { AiCliLanguageModel, AiCliStreamPart } from '../../types/aiCliTypes'
import type { AiProviderFactory } from '../../types/aiTypes'

const { queryMock } = vi.hoisted(() => ({
  queryMock: vi.fn()
}))

vi.mock('@anthropic-ai/claude-agent-sdk', () => ({
  query: queryMock
}))

async function* toAsyncIterable<T>(items: T[]): AsyncIterable<T> {
  for (const item of items) {
    yield item
  }
}

async function readAllParts(stream: ReadableStream<AiCliStreamPart>): Promise<AiCliStreamPart[]> {
  const reader = stream.getReader()
  const parts: AiCliStreamPart[] = []

  while (true) {
    const chunk = await reader.read()
    if (chunk.done) {
      break
    }
    parts.push(chunk.value)
  }

  return parts
}

describe('AiClaudeAgent', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Lazy getters, createModel, createFactory, Ai integration)', () => {
    it('lazily initializes prompt and parser, isolates instances, and creates v4 LanguageModel instances', async () => {
      const agent = new AiClaudeAgent({ key: 'test-key' })
      const secondAgent = new AiClaudeAgent({ key: 'other-key' })

      expect(agent.getParser()).toBe(agent.getParser())
      expect(agent.getPrompt()).toBe(agent.getPrompt())
      expect(agent.getParser()).not.toBe(secondAgent.getParser())
      expect(agent.getPrompt()).not.toBe(secondAgent.getPrompt())

      const defaultModel = agent.createModel()
      expectTypeOf(defaultModel).toEqualTypeOf<AiCliLanguageModel>()
      expect(defaultModel.specificationVersion).toBe('v4')
      expect(defaultModel.provider).toBe('claude-agent')
      expect(defaultModel.modelId).toBe('default')

      expect(agent.createModel(null).modelId).toBe('default')
      expect(agent.createModel('   ').modelId).toBe('default')

      const factory = await agent.createFactory()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
      const model = factory('  claude-sonnet-4-5  ')
      expect(typeof model === 'object' ? model.modelId : undefined).toBe('claude-sonnet-4-5')
    })

    it('integrates with Ai client, forwards ANTHROPIC_API_KEY and providerOptions.claudeAgent', async () => {
      queryMock.mockImplementationOnce(() => toAsyncIterable([
        { type: 'system', subtype: 'init', session_id: 'agent-sess-1' },
        {
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'Agent reply — Привет, Việt Nam 🚀',
          usage: {
            input_tokens: 50,
            output_tokens: 20,
            cache_read_input_tokens: 10
          }
        }
      ]))

      AiProviders.add('claude-agent', aiProviderClaudeAgent)

      const ai = new AiSingle({
        provider: 'claude-agent',
        key: 'sk-ant-test',
        model: 'claude-sonnet-4-5',
        logger: false,
        options: {
          providerOptions: {
            claudeAgent: {
              permissionMode: 'acceptEdits',
              allowDangerouslySkipPermissions: true,
              cwd: '/tmp/workspace'
            }
          }
        }
      })

      const reply = await ai.generate('Inspect repo', false)
      expect(reply).toBe('Agent reply — Привет, Việt Nam 🚀')
      expect(queryMock).toHaveBeenCalledWith({
        prompt: 'Inspect repo',
        options: expect.objectContaining({
          model: 'claude-sonnet-4-5',
          permissionMode: 'acceptEdits',
          allowDangerouslySkipPermissions: true,
          cwd: '/tmp/workspace',
          includePartialMessages: false,
          abortController: expect.any(AbortController),
          env: expect.objectContaining({
            ANTHROPIC_API_KEY: 'sk-ant-test'
          })
        })
      })
    })
  })

  describe('Options Merging & Security Guards (P1 #2, P2 env sanitization, apiKey stripping)', () => {
    it('merges base and per-call providerOptions.claudeAgent non-destructively, merges env, and strips raw apiKey', async () => {
      const maliciousEnv = JSON.parse(
        '{"__proto__":{"polluted":"yes"},"constructor":"bad","prototype":"bad","CALL_FLAG":"2","BAD_NUM":123}'
      ) as Record<string, string>

      queryMock.mockImplementationOnce(() => toAsyncIterable([
        { type: 'system', subtype: 'init', session_id: '' },
        { type: 'result', subtype: 'success', is_error: false, result: 'Merged OK' }
      ]))

      const agent = new AiClaudeAgent({
        key: 'sk-base-key',
        options: {
          providerOptions: {
            claudeAgent: {
              cwd: '/workspace/safe',
              permissionMode: 'default',
              disallowedTools: ['Bash'],
              env: { BASE_FLAG: '1', SHARED: 'from-base' }
            }
          }
        }
      })

      const model = agent.createModel('claude-sonnet-4-5')
      const result = await model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Audit files' }] }],
        providerOptions: {
          claudeAgent: {
            maxTurns: 3,
            cwd: undefined,
            apiKey: '  sk-override-key  ',
            env: { ...maliciousEnv, SHARED: 'from-call' }
          }
        }
      })

      expect(result.content).toEqual([{ type: 'text', text: 'Merged OK' }])
      expect(result.response?.id).toBeUndefined()

      const passedOptions = queryMock.mock.calls[0]?.[0]?.options as Record<string, unknown>
      expect(passedOptions.cwd).toBe('/workspace/safe')
      expect(passedOptions.permissionMode).toBe('default')
      expect(passedOptions.disallowedTools).toEqual(['Bash'])
      expect(passedOptions.maxTurns).toBe(3)
      expect('apiKey' in passedOptions).toBe(false)

      const passedEnv = passedOptions.env as Record<string, unknown>
      expect(passedEnv.BASE_FLAG).toBe('1')
      expect(passedEnv.SHARED).toBe('from-call')
      expect(passedEnv.CALL_FLAG).toBe('2')
      expect(passedEnv.BAD_NUM).toBeUndefined()
      expect(passedEnv.ANTHROPIC_API_KEY).toBe('sk-override-key')
      expect(Object.prototype.hasOwnProperty.call(passedEnv, '__proto__')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(passedEnv, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(passedEnv, 'prototype')).toBe(false)
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })
  })

  describe('Streaming, Cancellation & Abort Lifecycle (P1 #1, P1 #3, P2 pre-abort)', () => {
    it('streams metadata, text deltas, fallback result text, and usage cleanly', async () => {
      queryMock.mockImplementationOnce(() => toAsyncIterable<AiClaudeAgentMessage>([
        { type: 'system', subtype: 'init', session_id: 'stream-sess-1' },
        {
          type: 'stream_event',
          event: {
            type: 'content_block_delta',
            delta: { type: 'text_delta', text: 'Hello ' }
          }
        },
        {
          type: 'stream_event',
          event: {
            type: 'content_block_delta',
            delta: { type: 'text_delta', text: 'world!' }
          }
        },
        {
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'Hello world!',
          usage: { input_tokens: 20, output_tokens: 5 }
        }
      ]))

      const agent = new AiClaudeAgent()
      const model = agent.createModel('claude-sonnet-4-5')
      const { stream } = await model.doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Greet' }] }]
      })

      const parts = await readAllParts(stream)

      expect(parts).toContainEqual(expect.objectContaining({
        type: 'response-metadata',
        id: 'stream-sess-1',
        modelId: 'claude-sonnet-4-5'
      }))
      expect(parts).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Hello ' })
      expect(parts).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'world!' })
      expect(parts).toContainEqual(expect.objectContaining({
        type: 'finish',
        finishReason: { unified: 'stop', raw: 'success' }
      }))
    })

    it('emits fallback result text when no stream_event deltas arrived and ignores empty subtype', async () => {
      queryMock.mockImplementationOnce(() => toAsyncIterable<AiClaudeAgentMessage>([
        {
          type: 'result',
          subtype: '   ',
          is_error: false,
          result: 'Fallback reply'
        }
      ]))

      const agent = new AiClaudeAgent()
      const { stream } = await agent.createModel('claude-sonnet-4-5').doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }]
      })

      const parts = await readAllParts(stream)
      expect(parts).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Fallback reply' })
      expect(parts).toContainEqual(expect.objectContaining({
        type: 'finish',
        finishReason: { unified: 'stop', raw: undefined }
      }))
    })

    it('aborts linked SDK AbortController and avoids ERR_INVALID_STATE when reader cancels stream mid-flight', async () => {
      let capturedAbortController: AbortController | undefined
      let releaseSecondMessage: (() => void) | undefined

      queryMock.mockImplementationOnce(({ options }: { options?: Record<string, unknown> }) => {
        capturedAbortController = options?.abortController as AbortController | undefined

        return (async function* (): AsyncIterable<AiClaudeAgentMessage> {
          yield {
            type: 'stream_event',
            event: {
              type: 'content_block_delta',
              delta: { type: 'text_delta', text: 'First chunk' }
            }
          }

          await new Promise<void>((resolve) => {
            releaseSecondMessage = resolve
          })

          yield {
            type: 'stream_event',
            event: {
              type: 'content_block_delta',
              delta: { type: 'text_delta', text: 'Second chunk after cancel' }
            }
          }
        })()
      })

      const agent = new AiClaudeAgent()
      const { stream } = await agent.createModel('claude-sonnet-4-5').doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Long task' }] }]
      })

      const reader = stream.getReader()
      const first = await reader.read()
      const second = await reader.read()
      const third = await reader.read()

      expect(first.value).toEqual({ type: 'stream-start', warnings: [] })
      expect(second.value).toEqual({ type: 'text-start', id: 'text-0' })
      expect(third.value).toEqual({ type: 'text-delta', id: 'text-0', delta: 'First chunk' })

      expect(capturedAbortController).toBeInstanceOf(AbortController)
      expect(capturedAbortController?.signal.aborted).toBe(false)

      await reader.cancel('User clicked stop')

      expect(capturedAbortController?.signal.aborted).toBe(true)

      releaseSecondMessage?.()
      await new Promise(resolve => setTimeout(resolve, 10))
    })

    it('rejects immediately without calling query() when abortSignal is already aborted', async () => {
      const abortController = new AbortController()
      abortController.abort(new Error('Pre-aborted request'))

      const agent = new AiClaudeAgent()
      const model = agent.createModel('claude-sonnet-4-5')

      await expect(model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Should not run' }] }],
        abortSignal: abortController.signal
      })).rejects.toThrow('Pre-aborted request')

      await expect(model.doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Should not stream' }] }],
        abortSignal: abortController.signal
      })).rejects.toThrow('Pre-aborted request')

      expect(queryMock).not.toHaveBeenCalled()
    })

    it('reports stream error when terminal result has non-success subtype and empty result string', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

      queryMock.mockImplementationOnce(() => toAsyncIterable<AiClaudeAgentMessage>([
        {
          type: 'result',
          subtype: 'error_max_turns',
          is_error: false,
          result: ''
        }
      ]))

      const agent = new AiClaudeAgent()
      const { stream } = await agent.createModel('claude-sonnet-4-5').doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Too many turns' }] }]
      })

      const parts = await readAllParts(stream)
      expect(parts).toContainEqual(expect.objectContaining({
        type: 'error',
        error: expect.objectContaining({
          message: 'Claude Agent SDK returned error "error_max_turns"'
        })
      }))
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'claude-agent',
        code: 'error',
        message: 'Claude Agent SDK returned error "error_max_turns"'
      }))
    })
  })

  describe('Error handling & Edge cases', () => {
    it('reports and throws when SDK result indicates is_error=true with trimmed errors', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      queryMock.mockImplementationOnce(() => toAsyncIterable([
        {
          type: 'result',
          subtype: '  error_during_execution  ',
          is_error: true,
          errors: ['  Permission denied  ', '   ', 'Rate limited']
        }
      ]))

      const agent = new AiClaudeAgent({ key: 'sk-ant-test' })
      const model = agent.createModel('claude-sonnet-4-5')

      await expect(model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Run' }] }]
      })).rejects.toThrow('Claude Agent SDK returned error "error_during_execution": Permission denied; Rate limited')

      expect(errorSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          group: 'claude-agent',
          code: 'error',
          message: 'Claude Agent SDK returned error "error_during_execution": Permission denied; Rate limited'
        })
      )
    })

    it('emits clean stream error when query() throws mid-iteration', async () => {
      queryMock.mockImplementationOnce(() => (async function* (): AsyncIterable<AiClaudeAgentMessage> {
        yield {
          type: 'stream_event',
          event: { type: 'content_block_delta', delta: { type: 'text_delta', text: 'Partial' } }
        }
        throw new Error('Transport disconnected')
      })())

      const agent = new AiClaudeAgent()
      const { stream } = await agent.createModel('claude-sonnet-4-5').doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Drop mid-stream' }] }]
      })

      const parts = await readAllParts(stream)
      expect(parts).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Partial' })
      expect(parts).toContainEqual(expect.objectContaining({
        type: 'error',
        error: expect.objectContaining({ message: 'Transport disconnected' })
      }))
    })

    it('propagates non-error empty result subtype gracefully in doGenerate and finishes stream when iterator ends without result', async () => {
      queryMock.mockImplementationOnce(() => toAsyncIterable<AiClaudeAgentMessage>([
        { type: 'result', subtype: '   ', is_error: false, result: 'Done' }
      ]))

      const agent = new AiClaudeAgent()
      const generated = await agent.createModel().doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Check empty subtype' }] }]
      })
      expect(generated.content).toEqual([{ type: 'text', text: 'Done' }])
      expect(generated.finishReason).toEqual({ unified: 'stop', raw: undefined })

      queryMock.mockImplementationOnce(() => toAsyncIterable<AiClaudeAgentMessage>([]))
      const { stream } = await agent.createModel().doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Empty stream' }] }]
      })
      const parts = await readAllParts(stream)
      expect(parts).toContainEqual(expect.objectContaining({ type: 'finish' }))
    })
  })
})
