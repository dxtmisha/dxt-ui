import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiCliParser - Abstract Base CLI Output Parser`}),`
`,c.jsx(n.h1,{id:`aicliparser-class`,children:`AiCliParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiCliParser`}),` class is the `,c.jsx(n.strong,{children:`abstract base parser`}),` converting raw JSON and NDJSON outputs emitted by CLI providers into standardized Vercel AI SDK v4 structures (`,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, and `,c.jsx(n.code,{children:`AiCliUsage`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Parser Contract`}),` — requires concrete subclasses to implement `,c.jsx(n.code,{children:`parseStreamLine()`}),` for streaming NDJSON lines and `,c.jsx(n.code,{children:`toGenerateResult()`}),` for non-streaming `,c.jsx(n.code,{children:`stdout`}),` envelopes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardized SDK Result Builders`}),` — provides public builders (`,c.jsx(n.code,{children:`createGenerateResult()`}),`, `,c.jsx(n.code,{children:`toEmptyUsage()`}),`) and protected helpers (`,c.jsx(n.code,{children:`toTextGenerateResult()`}),`, `,c.jsx(n.code,{children:`toNdjsonGenerateResult()`}),`) guaranteeing consistent `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),` shapes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Shared NDJSON Parsing & Aggregation`}),` — `,c.jsx(n.code,{children:`parseJsonEvent()`}),` safely decodes JSON event lines with own-property discriminator validation, while `,c.jsx(n.code,{children:`toNdjsonGenerateResult()`}),` aggregates NDJSON streams into a single generation result with `,c.jsx(n.code,{children:`result.response`}),` and plain-text fallbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Numeric Filtering`}),` — `,c.jsx(n.code,{children:`toFiniteNumber()`}),` retains valid `,c.jsx(n.code,{children:`0`}),` counters while rejecting `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`, and non-numeric inputs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — `,c.jsx(n.code,{children:`reportStatusError()`}),` emits structured errors through `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: descriptor.providerId`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`) before throwing.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new ConcreteCliParser(descriptor: AiCliDescriptor)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptor: AiCliDescriptor`}),` — CLI provider metadata descriptor used for error messages and `,c.jsx(n.code,{children:`ErrorCenter`}),` grouping.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),` object with optional conversation ID, raw finish status, and token usage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — `,c.jsx(n.em,{children:`(Abstract)`}),` Parses a single trimmed NDJSON line into a normalized `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, or returns `,c.jsx(n.code,{children:`undefined`}),` to treat the line as plain text fallback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns a fresh empty normalized Vercel AI SDK v4 token usage object via `,c.jsx(n.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — `,c.jsx(n.em,{children:`(Abstract)`}),` Parses raw `,c.jsx(n.code,{children:`stdout`}),` from non-streaming execution into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseJsonEvent<TEvent>(rawLine: string, discriminatorKey?: string): TEvent | undefined`}),` — Parses a single NDJSON line into a typed JSON object containing an own string discriminator property (defaults to `,c.jsx(n.code,{children:`'type'`}),`), or returns `,c.jsx(n.code,{children:`undefined`}),` for plain text or invalid payloads.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reportStatusError(message: string, details?: unknown): never`}),` — Registers a CLI status error via `,c.jsx(n.code,{children:`ErrorCenter`}),` under `,c.jsx(n.code,{children:`descriptor.providerId`}),` and throws an `,c.jsx(n.code,{children:`Error`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toFiniteNumber(value?: unknown): number | undefined`}),` — Returns the numeric value when finite (preserving `,c.jsx(n.code,{children:`0`}),`), otherwise `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toNdjsonGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Aggregates an NDJSON `,c.jsx(n.code,{children:`stdout`}),` stream into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` using `,c.jsx(n.code,{children:`parseStreamLine()`}),`, supporting `,c.jsx(n.code,{children:`result.response`}),` fallback and plain-text fallback when no recognized events are present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toTextGenerateResult(text: string, displayModelId: string): AiCliGenerateResult`}),` — Converts plain text CLI output into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`extending-aicliparser`,children:`Extending AiCliParser`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliParser, type AiCliGenerateResult, type AiCliStreamAction } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiclistreamaction`,children:`AiCliStreamAction`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`{ type: 'ignore' }`}),` — Recognized protocol event that emits no stream output.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`{ type: 'metadata', id: string }`}),` — Response metadata event with session or conversation ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`{ type: 'text-delta', delta: string }`}),` — Incremental text chunk.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`{ type: 'result', response?: string, finishStatus?: string, usage?: AiCliUsage, errorMessage?: string, errorDetails?: unknown }`}),` — Terminal execution summary or error payload.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};