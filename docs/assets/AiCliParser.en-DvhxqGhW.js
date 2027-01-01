import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiCliParser - Abstract Base CLI Output Parser`}),`
`,c.jsx(t.h1,{id:`aicliparser-class`,children:`AiCliParser Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiCliParser`}),` class is the `,c.jsx(t.strong,{children:`abstract base parser`}),` converting raw JSON and NDJSON outputs emitted by CLI providers into standardized Vercel AI SDK v4 structures (`,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, and `,c.jsx(t.code,{children:`AiCliUsage`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Parser Contract`}),` — requires concrete subclasses to implement `,c.jsx(t.code,{children:`parseStreamLine()`}),` for streaming NDJSON lines and `,c.jsx(t.code,{children:`toGenerateResult()`}),` for non-streaming `,c.jsx(t.code,{children:`stdout`}),` envelopes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardized SDK Result Builders`}),` — provides public builders (`,c.jsx(t.code,{children:`createGenerateResult()`}),`, `,c.jsx(t.code,{children:`toEmptyUsage()`}),`) and protected helpers (`,c.jsx(t.code,{children:`toTextGenerateResult()`}),`, `,c.jsx(t.code,{children:`toNdjsonGenerateResult()`}),`) guaranteeing consistent `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),` shapes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Shared NDJSON Parsing & Aggregation`}),` — `,c.jsx(t.code,{children:`parseJsonEvent()`}),` safely decodes JSON event lines with own-property discriminator validation, while `,c.jsx(t.code,{children:`toNdjsonGenerateResult()`}),` aggregates NDJSON streams into a single generation result with `,c.jsx(t.code,{children:`result.response`}),` and plain-text fallbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Numeric Filtering`}),` — `,c.jsx(t.code,{children:`toFiniteNumber()`}),` retains valid `,c.jsx(t.code,{children:`0`}),` counters while rejecting `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, and non-numeric inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Routing`}),` — `,c.jsx(t.code,{children:`reportStatusError()`}),` emits structured errors through `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: descriptor.providerId`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`) before throwing.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new ConcreteCliParser(descriptor: AiCliDescriptor)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — CLI provider metadata descriptor used for error messages and `,c.jsx(t.code,{children:`ErrorCenter`}),` grouping.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),` object with optional conversation ID, raw finish status, and token usage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — `,c.jsx(t.em,{children:`(Abstract)`}),` Parses a single trimmed NDJSON line into a normalized `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, or returns `,c.jsx(t.code,{children:`undefined`}),` to treat the line as plain text fallback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns a fresh empty normalized Vercel AI SDK v4 token usage object via `,c.jsx(t.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — `,c.jsx(t.em,{children:`(Abstract)`}),` Parses raw `,c.jsx(t.code,{children:`stdout`}),` from non-streaming execution into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseJsonEvent<TEvent>(rawLine: string, discriminatorKey?: string): TEvent | undefined`}),` — Parses a single NDJSON line into a typed JSON object containing an own string discriminator property (defaults to `,c.jsx(t.code,{children:`'type'`}),`), or returns `,c.jsx(t.code,{children:`undefined`}),` for plain text or invalid payloads.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reportStatusError(message: string, details?: unknown): never`}),` — Registers a CLI status error via `,c.jsx(t.code,{children:`ErrorCenter`}),` under `,c.jsx(t.code,{children:`descriptor.providerId`}),` and throws an `,c.jsx(t.code,{children:`Error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toFiniteNumber(value?: unknown): number | undefined`}),` — Returns the numeric value when finite (preserving `,c.jsx(t.code,{children:`0`}),`), otherwise `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toNdjsonGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Aggregates an NDJSON `,c.jsx(t.code,{children:`stdout`}),` stream into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` using `,c.jsx(t.code,{children:`parseStreamLine()`}),`, supporting `,c.jsx(t.code,{children:`result.response`}),` fallback and plain-text fallback when no recognized events are present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toTextGenerateResult(text: string, displayModelId: string): AiCliGenerateResult`}),` — Converts plain text CLI output into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`extending-aicliparser`,children:`Extending AiCliParser`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliParser, type AiCliGenerateResult, type AiCliStreamAction } from '@dxtmisha/ai'

type CustomCliEvent = {
  type: string
  delta?: string
  sessionId?: string
}

class CustomCliParser extends AiCliParser {
  parseStreamLine(rawLine: string): AiCliStreamAction | undefined {
    const event = this.parseJsonEvent<CustomCliEvent>(rawLine)

    if (!event) {
      return undefined
    }

    if (event.type === 'init' && event.sessionId) {
      return { type: 'metadata', id: event.sessionId }
    }

    if (event.type === 'delta' && typeof event.delta === 'string') {
      return { type: 'text-delta', delta: event.delta }
    }

    return { type: 'ignore' }
  }

  toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult {
    return this.toNdjsonGenerateResult(stdoutText, displayModelId)
  }
}
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiclistreamaction`,children:`AiCliStreamAction`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'ignore' }`}),` — Recognized protocol event that emits no stream output.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'metadata', id: string }`}),` — Response metadata event with session or conversation ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'text-delta', delta: string }`}),` — Incremental text chunk.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'result', response?: string, finishStatus?: string, usage?: AiCliUsage, errorMessage?: string, errorDetails?: unknown }`}),` — Terminal execution summary or error payload.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};