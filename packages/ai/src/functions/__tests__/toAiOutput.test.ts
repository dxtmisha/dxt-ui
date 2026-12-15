import { jsonSchema, type OutputInterface } from 'ai'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { toAiOutput } from '../toAiOutput'

describe('toAiOutput', () => {
  const sampleContext = {
    response: { id: 'resp-1', timestamp: new Date('2026-01-01T00:00:00Z'), modelId: 'gpt-4o' },
    usage: {
      inputTokens: 10,
      outputTokens: 5,
      totalTokens: 15,
      inputTokenDetails: { noCacheTokens: 10, cacheReadTokens: 0, cacheWriteTokens: 0 },
      outputTokenDetails: { textTokens: 5, reasoningTokens: 0 }
    },
    finishReason: 'stop' as const
  }

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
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

      const lazyOptionsSpec = toAiOutput({
        schema: () => sdkSchema,
        name: 'LazyLeadScore'
      })
      expect(await lazyOptionsSpec.responseFormat).toEqual({
        type: 'json',
        name: 'LazyLeadScore',
        schema: {
          type: 'object',
          properties: { score: { type: 'number' } },
          required: ['score']
        }
      })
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

    it('preserves exact OutputInterface generic return types including default Record<string, unknown>', () => {
      const defaultSpec = toAiOutput({
        type: 'object',
        properties: { ok: { type: 'boolean' } }
      })
      expectTypeOf(defaultSpec).toEqualTypeOf<OutputInterface<Record<string, unknown>>>()

      const typedSpec = toAiOutput<{ ok: boolean }>({
        type: 'object',
        properties: { ok: { type: 'boolean' } },
        required: ['ok']
      } as const)
      expectTypeOf(typedSpec).toEqualTypeOf<OutputInterface<{ ok: boolean }>>()
    })
  })

  describe('Boundary values, falsy traps, and metadata forwarding', () => {
    it('omits undefined name/description and preserves empty-string metadata on AiSchemaOptions', async () => {
      const rawSchema = {
        type: 'object',
        properties: { count: { type: 'number' } },
        required: ['count']
      } as const

      const minimalOptionsSpec = toAiOutput({ schema: rawSchema })
      const minimalFormat = await minimalOptionsSpec.responseFormat
      expect(minimalFormat).toEqual({
        type: 'json',
        schema: rawSchema
      })
      expect(minimalFormat && 'name' in minimalFormat).toBe(false)
      expect(minimalFormat && 'description' in minimalFormat).toBe(false)

      const undefinedMetaSpec = toAiOutput({
        schema: rawSchema,
        name: undefined,
        description: undefined
      })
      const undefinedMetaFormat = await undefinedMetaSpec.responseFormat
      expect(undefinedMetaFormat && 'name' in undefinedMetaFormat).toBe(false)
      expect(undefinedMetaFormat && 'description' in undefinedMetaFormat).toBe(false)

      const emptyStringMetaSpec = toAiOutput({
        schema: rawSchema,
        name: '',
        description: ''
      })
      expect(await emptyStringMetaSpec.responseFormat).toEqual({
        type: 'json',
        name: '',
        description: '',
        schema: rawSchema
      })
    })

    it('parses valid falsy numeric 0, boolean false, and empty string JSON values accurately', async () => {
      const spec = toAiOutput<{ count: number, active: boolean, note: string }>({
        type: 'object',
        properties: {
          count: { type: 'number' },
          active: { type: 'boolean' },
          note: { type: 'string' }
        },
        required: ['count', 'active', 'note']
      })

      expect(
        await spec.parseCompleteOutput(
          { text: '{"count":0,"active":false,"note":""}' },
          sampleContext
        )
      ).toEqual({ count: 0, active: false, note: '' })
    })

    it('rejects malformed JSON text during parseCompleteOutput', async () => {
      const spec = toAiOutput<{ ok: boolean }>({
        type: 'object',
        properties: { ok: { type: 'boolean' } }
      })

      await expect(
        spec.parseCompleteOutput({ text: '{malformed-json' }, sampleContext)
      ).rejects.toThrow()
    })
  })

  describe('Schema disambiguation and edge-case inputs', () => {
    it('guards legacy Zod v3 schemas carrying a .schema field both directly and inside AiSchemaOptions', async () => {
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

      const directSpec = toAiOutput<{ tag: string }>(compositeZodV3 as never)
      expect(directSpec.name).toBe('object')
      expect(
        await directSpec.parseCompleteOutput({ text: '{"tag":"v3"}' }, sampleContext)
      ).toEqual({ tag: 'v3' })

      const wrappedSpec = toAiOutput<{ tag: string }>({
        schema: compositeZodV3 as never,
        name: 'LegacyZod',
        description: 'Legacy Zod v3 schema'
      })
      const format = await wrappedSpec.responseFormat
      expect(format?.type).toBe('json')
      if (format?.type === 'json') {
        expect(format.name).toBe('LegacyZod')
        expect(format.description).toBe('Legacy Zod v3 schema')
      }
      expect(
        await wrappedSpec.parseCompleteOutput({ text: '{"tag":"wrapped"}' }, sampleContext)
      ).toEqual({ tag: 'wrapped' })
    })

    it('prioritizes Standard Schema (~standard) even when custom objects also carry .schema, _def, or safeParseAsync', async () => {
      const customStandardSchema = {
        '~standard': {
          version: 1 as const,
          vendor: 'custom',
          jsonSchema: {
            input: () => ({
              type: 'object',
              properties: { id: { type: 'string' } },
              required: ['id']
            }),
            output: () => ({
              type: 'object',
              properties: { id: { type: 'string' } },
              required: ['id']
            })
          },
          validate: (value: unknown) => ({ value: value as { id: string } })
        },
        'schema': { nested: true },
        '_def': { custom: true },
        'safeParseAsync': async () => {
          throw new Error('Should not route non-Zod Standard Schema to zodSchema()')
        }
      }

      const spec = toAiOutput(customStandardSchema)
      expect(
        await spec.parseCompleteOutput({ text: '{"id":"std-1"}' }, sampleContext)
      ).toEqual({ id: 'std-1' })
    })

    it('wraps raw JSONSchema7 objects containing $schema or non-Zod _def metadata without crashing', async () => {
      const schemaWithDraftAndDef = {
        $schema: 'http://json-schema.org/draft-07/schema#',
        type: 'object',
        _def: 'custom-vendor-tag',
        properties: {
          title: { type: 'string' }
        },
        required: ['title']
      }

      const spec = toAiOutput<{ title: string }>(schemaWithDraftAndDef as never)
      expect(await spec.responseFormat).toEqual({
        type: 'json',
        schema: schemaWithDraftAndDef
      })
      expect(
        await spec.parseCompleteOutput({ text: '{"title":"hello"}' }, sampleContext)
      ).toEqual({ title: 'hello' })
    })
  })

  describe('Immutability and multilingual Unicode JSON payloads', () => {
    it('does not mutate frozen as const schemas or AiSchemaOptions inputs', async () => {
      const frozenSchema = Object.freeze({
        type: 'object',
        properties: Object.freeze({
          ok: Object.freeze({ type: 'boolean' })
        }),
        required: Object.freeze(['ok'])
      } as const)

      const frozenOptions = Object.freeze({
        schema: frozenSchema,
        name: 'FrozenCheck',
        description: 'Immutable options'
      })

      const spec = toAiOutput<{ ok: boolean }>(frozenOptions)
      expect(await spec.responseFormat).toEqual({
        type: 'json',
        name: 'FrozenCheck',
        description: 'Immutable options',
        schema: frozenSchema
      })
      expect(
        await spec.parseCompleteOutput({ text: '{"ok":true}' }, sampleContext)
      ).toEqual({ ok: true })
    })

    it('handles Cyrillic, Vietnamese diacritics, CJK, and Emoji in metadata and parsed JSON', async () => {
      const spec = toAiOutput<{ greeting: string, author: string, badge: string }>({
        schema: {
          type: 'object',
          properties: {
            greeting: { type: 'string' },
            author: { type: 'string' },
            badge: { type: 'string' }
          },
          required: ['greeting', 'author', 'badge']
        },
        name: 'MultilingualCard',
        description: 'Привет Мир / Học tiếng Việt / 你好 🚀'
      })

      const format = await spec.responseFormat
      expect(format?.type).toBe('json')
      if (format?.type === 'json') {
        expect(format.description).toBe('Привет Мир / Học tiếng Việt / 你好 🚀')
      }

      expect(
        await spec.parseCompleteOutput(
          { text: '{"greeting":"Привет Мир","author":"Nguyễn Văn A","badge":"🚀 👨‍👩‍👧‍👦"}' },
          sampleContext
        )
      ).toEqual({
        greeting: 'Привет Мир',
        author: 'Nguyễn Văn A',
        badge: '🚀 👨‍👩‍👧‍👦'
      })
    })
  })
})
