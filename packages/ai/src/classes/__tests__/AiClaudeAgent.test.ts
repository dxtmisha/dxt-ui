import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { Ai } from '../Ai'
import { AiProviders } from '../Ai/AiProviders'
import { AiClaudeAgent } from '../AiClaudeAgent'
import { aiProviderClaudeAgent } from '../../functions/providers/aiProviderClaudeAgent'
import type { AiCliLanguageModel } from '../../types/aiCliTypes'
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

describe('AiClaudeAgent', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Lazy getters, createModel, createFactory)', () => {
    it('lazily initializes prompt and parser and creates v4 LanguageModel instances', async () => {
      const agent = new AiClaudeAgent({ key: 'test-key' })

      expect(agent.getPrompt()).toBe(agent.getPrompt())
      expect(agent.getParser()).toBe(agent.getParser())

      const defaultModel = agent.createModel()
      expectTypeOf(defaultModel).toEqualTypeOf<AiCliLanguageModel>()
      expect(defaultModel.specificationVersion).toBe('v4')
      expect(defaultModel.provider).toBe('claude-agent')
      expect(defaultModel.modelId).toBe('default')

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
          result: 'Agent reply',
          usage: {
            input_tokens: 50,
            output_tokens: 20,
            cache_read_input_tokens: 10
          }
        }
      ]))

      AiProviders.add('claude-agent', aiProviderClaudeAgent)

      const ai = new Ai({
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
      expect(reply).toBe('Agent reply')
      expect(queryMock).toHaveBeenCalledWith({
        prompt: 'Inspect repo',
        options: expect.objectContaining({
          model: 'claude-sonnet-4-5',
          permissionMode: 'acceptEdits',
          allowDangerouslySkipPermissions: true,
          cwd: '/tmp/workspace',
          includePartialMessages: false,
          env: expect.objectContaining({
            ANTHROPIC_API_KEY: 'sk-ant-test'
          })
        })
      })
    })
  })

  describe('Error handling', () => {
    it('reports and throws when SDK result indicates is_error=true', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      queryMock.mockImplementationOnce(() => toAsyncIterable([
        {
          type: 'result',
          subtype: 'error_during_execution',
          is_error: true,
          errors: ['Permission denied']
        }
      ]))

      const agent = new AiClaudeAgent({ key: 'sk-ant-test' })
      const model = agent.createModel('claude-sonnet-4-5')

      await expect(model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Run' }] }]
      })).rejects.toThrow('Claude Agent SDK returned error "error_during_execution": Permission denied')

      expect(errorSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          group: 'claude-agent',
          message: 'Claude Agent SDK returned error "error_during_execution": Permission denied'
        })
      )
    })
  })
})
