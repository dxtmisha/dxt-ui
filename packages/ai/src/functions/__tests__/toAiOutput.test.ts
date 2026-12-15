import { jsonSchema, type OutputInterface } from 'ai'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { toAiOutput } from '../toAiOutput'

describe('toAiOutput', () => {
  const sampleContext = {
    response: { id: 'resp-1', timestamp: new Date(), modelId: 'gpt-4o' },
    usage: {
      inputTokens: 10,
      outputTokens: 5,
      totalTokens: 15,
      inputTokenDetails: { noCacheTokens: 10, cacheReadTokens: 0, cacheWriteTokens: 0 },
      outputTokenDetails: { textTokens: 5, reasoningTokens: 0 }
    },
    finishReason: 'stop' as const
  }

  it('converts a raw JSONSchema7 object into an Output.object specification and parses JSON', async () => {
    const spec = toAiOutput<{ category: string, urgent: boolean }>({
      type: 'object',
      properties: {
        category: { type: 'string' },
        urgent: { type: 'boolean' }
      },
      required: ['category', 'urgent'],
      additionalProperties: false
    })

    expect(spec.name).toBe('object')
    expect(await spec.responseFormat).toEqual({
      type: 'json',
      schema: {
        type: 'object',
        properties: {
          category: { type: 'string' },
          urgent: { type: 'boolean' }
        },
        required: ['category', 'urgent'],
        additionalProperties: false
      }
    })

    const parsed = await spec.parseCompleteOutput(
      { text: '{"category":"billing","urgent":true}' },
      sampleContext
    )
    expect(parsed).toEqual({ category: 'billing', urgent: true })
  })

  it('supports AI SDK jsonSchema(), LazySchema functions, and AiSchemaOptions with name and description', async () => {
    const sdkSchema = jsonSchema<{ score: number }>({
      type: 'object',
      properties: { score: { type: 'number' } },
      required: ['score']
    })

    const specWithMeta = toAiOutput({
      schema: sdkSchema,
      name: 'LeadScore',
      description: 'Calculated lead qualification score'
    })

    expect(await specWithMeta.responseFormat).toEqual({
      type: 'json',
      name: 'LeadScore',
      description: 'Calculated lead qualification score',
      schema: {
        type: 'object',
        properties: { score: { type: 'number' } },
        required: ['score']
      }
    })

    const lazySpec = toAiOutput(() => sdkSchema)
    expect(
      await lazySpec.parseCompleteOutput({ text: '{"score":95}' }, sampleContext)
    ).toEqual({ score: 95 })
  })

  it('supports Standard Schema (~standard) validators and rejects invalid payloads', async () => {
    const standardSchema = {
      '~standard': {
        version: 1 as const,
        vendor: 'custom',
        jsonSchema: {
          input: () => ({
            type: 'object',
            properties: { email: { type: 'string' } },
            required: ['email']
          }),
          output: () => ({
            type: 'object',
            properties: { email: { type: 'string' } },
            required: ['email']
          })
        },
        validate: (value: unknown) => {
          if (
            typeof value === 'object'
            && value !== null
            && 'email' in value
            && typeof (value as { email: unknown }).email === 'string'
          ) {
            return { value: value as { email: string } }
          }
          return { issues: [{ message: 'Invalid email' }] }
        }
      }
    }

    const spec = toAiOutput(standardSchema)
    expect(
      await spec.parseCompleteOutput({ text: '{"email":"client@example.com"}' }, sampleContext)
    ).toEqual({ email: 'client@example.com' })

    await expect(
      spec.parseCompleteOutput({ text: '{"email":123}' }, sampleContext)
    ).rejects.toThrow()
  })

  it('preserves exact OutputInterface return type, supports as const schemas, and guards Zod v3 schemas carrying a .schema field', async () => {
    const readonlySchema = {
      type: 'object',
      properties: {
        ok: { type: 'boolean' }
      },
      required: ['ok']
    } as const

    const readonlySpec = toAiOutput<{ ok: boolean }>(readonlySchema)
    expectTypeOf(readonlySpec).toEqualTypeOf<OutputInterface<{ ok: boolean }>>()
    expect(
      await readonlySpec.parseCompleteOutput({ text: '{"ok":true}' }, sampleContext)
    ).toEqual({ ok: true })

    // Legacy Zod v3-like schema with an inner .schema property is routed to zodSchema(), not misclassified as AiSchemaOptions
    const compositeZodV3 = {
      _def: {
        typeName: 'ZodObject',
        shape: () => ({}),
        unknownKeys: 'strip',
        catchall: { _def: { typeName: 'ZodNever' } }
      },
      schema: { inner: true },
      safeParse: (value: unknown) => ({ success: true as const, data: value }),
      safeParseAsync: async (value: unknown) => ({ success: true as const, data: value })
    }

    const zodSpec = toAiOutput<{ tag: string }>(compositeZodV3 as never)
    expect(zodSpec.name).toBe('object')
    expect(
      await zodSpec.parseCompleteOutput({ text: '{"tag":"v3"}' }, sampleContext)
    ).toEqual({ tag: 'v3' })
  })
})
