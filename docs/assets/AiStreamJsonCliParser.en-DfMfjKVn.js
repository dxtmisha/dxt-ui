import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiStreamJsonCliParser - Abstract Stream-JSON CLI Parser`}),`
`,c.jsx(t.h1,{id:`aistreamjsoncliparser-class`,children:`AiStreamJsonCliParser Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),` class is an `,c.jsx(t.strong,{children:`abstract base parser`}),` extending `,c.jsx(t.code,{children:`AiCliParser`}),` for Claude-compatible CLIs that emit `,c.jsx(t.code,{children:`--output-format json`}),` and `,c.jsx(t.code,{children:`--output-format stream-json`}),` outputs (such as `,c.jsx(t.code,{children:`AiClaudeCliParser`}),`, `,c.jsx(t.code,{children:`AiCursorCliParser`}),`, and `,c.jsx(t.code,{children:`AiQwenCliParser`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Claude-Compatible Protocol Parsing`}),` — normalizes `,c.jsx(t.code,{children:`system/init`}),` session metadata, Anthropic-style `,c.jsx(t.code,{children:`stream_event`}),` text deltas, and terminal `,c.jsx(t.code,{children:`result`}),` envelopes into Vercel AI SDK v4 structures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Generic Subclass Specialization`}),` — parameterized with `,c.jsx(t.code,{children:`<TEvent, TPayload, TUsage>`}),` (with optional `,c.jsx(t.code,{children:`type?: string`}),` compatibility) so provider parsers retain exact stream event, payload, and usage typings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Extensible Template Hooks`}),` — exposes `,c.jsx(t.code,{children:`parseExtraStreamEvent()`}),` for provider-specific stream events (e.g., Cursor `,c.jsx(t.code,{children:`assistant`}),` messages) and `,c.jsx(t.code,{children:`resolveResultEnvelope()`}),` for custom JSON layouts (e.g., Qwen event arrays).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Envelope & Usage Normalization`}),` — verifies own envelope properties via `,c.jsx(t.code,{children:`hasKey`}),`, preserves plain-text and non-envelope user JSON outputs, normalizes empty `,c.jsx(t.code,{children:`subtype`}),` strings, and computes total input tokens across non-cached, cache-read, and cache-write metrics while preserving `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Status Error Handling`}),` — formats failed CLI statuses via `,c.jsx(t.code,{children:`toResultErrorMessage()`}),` and routes JSON execution errors through `,c.jsx(t.code,{children:`ErrorCenter`}),` while allowing non-empty partial responses on non-`,c.jsx(t.code,{children:`is_error`}),` statuses.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsxs(t.p,{children:[`Inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new ConcreteStreamJsonCliParser(descriptor: AiCliDescriptor)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — CLI provider metadata descriptor used for error messages and `,c.jsx(t.code,{children:`ErrorCenter`}),` grouping.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): TEvent | undefined`}),` — Parses a single NDJSON line from `,c.jsx(t.code,{children:`--output-format stream-json`}),`, returning `,c.jsx(t.code,{children:`undefined`}),` for plain text or payloads lacking an own string `,c.jsx(t.code,{children:`type`}),` discriminator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Converts a single NDJSON line into a normalized `,c.jsx(t.code,{children:`AiCliStreamAction`}),` (`,c.jsx(t.code,{children:`metadata`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`result`}),`, or `,c.jsx(t.code,{children:`ignore`}),`), or returns `,c.jsx(t.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw `,c.jsx(t.code,{children:`stdout`}),` from `,c.jsx(t.code,{children:`--output-format json`}),` into `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),`, falling back to plain text when no recognized result envelope is found.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<TUsage> | null): AiCliUsage`}),` — Converts Claude-compatible CLI token counters into normalized Vercel AI SDK v4 `,c.jsx(t.code,{children:`AiCliUsage`}),`, preserving `,c.jsx(t.code,{children:`0`}),` and filtering non-finite values.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResultEnvelope(value: unknown): value is TPayload`}),` — Checks whether a parsed JSON value is a non-array object with own `,c.jsx(t.code,{children:`type === 'result'`}),` and at least one own envelope key (`,c.jsx(t.code,{children:`result`}),`, `,c.jsx(t.code,{children:`subtype`}),`, `,c.jsx(t.code,{children:`is_error`}),`, `,c.jsx(t.code,{children:`session_id`}),`, or `,c.jsx(t.code,{children:`usage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseExtraStreamEvent(_event: TEvent): AiCliStreamAction | undefined`}),` — Optional hook allowing subclasses to intercept provider-specific stream event types before default `,c.jsx(t.code,{children:`result`}),` and `,c.jsx(t.code,{children:`ignore`}),` handling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolveResultEnvelope(value: unknown): TPayload | undefined`}),` — Extracts a result envelope from parsed `,c.jsx(t.code,{children:`stdout`}),` JSON; overridable by subclasses whose CLI wraps results in an array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJsonGenerateResult(payload: TPayload, displayModelId: string): AiCliGenerateResult`}),` — Converts a validated JSON result payload into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, reporting terminal errors through `,c.jsx(t.code,{children:`ErrorCenter`}),` before throwing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toResultErrorMessage(isError: boolean, subtype?: string, responseText?: string): string | undefined`}),` — Formats an error message when `,c.jsx(t.code,{children:`is_error`}),` is `,c.jsx(t.code,{children:`true`}),` or a non-`,c.jsx(t.code,{children:`success`}),` subtype has empty text, returning `,c.jsx(t.code,{children:`undefined`}),` on valid outputs.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`extending-aistreamjsoncliparser`,children:`Extending AiStreamJsonCliParser`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  AiStreamJsonCliParser,
  type AiCliDescriptor,
  type AiCliStreamAction,
  type AiStreamJsonCliResultPayload,
  type AiStreamJsonCliStreamEvent,
  type AiStreamJsonCliUsage
} from '@dxtmisha/ai'

const CUSTOM_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'custom-stream-cli',
  displayName: 'Custom Stream CLI',
  optionsKey: 'customStreamCli',
  defaultCommand: 'custom-cli'
}

type CustomStreamEvent = AiStreamJsonCliStreamEvent & {
  text?: string
}

class CustomStreamJsonCliParser extends AiStreamJsonCliParser<
  CustomStreamEvent,
  AiStreamJsonCliResultPayload,
  AiStreamJsonCliUsage
> {
  constructor() {
    super(CUSTOM_DESCRIPTOR)
  }

  protected override parseExtraStreamEvent(event: CustomStreamEvent): AiCliStreamAction | undefined {
    if (event.type === 'assistant' && typeof event.text === 'string' && event.text.length > 0) {
      return { type: 'text-delta', delta: event.text }
    }

    return undefined
  }
}
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aistreamjsoncliusage`,children:`AiStreamJsonCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — Non-cached input token count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_read_input_tokens?: number`}),` — Cached input tokens read.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_creation_input_tokens?: number`}),` — Input tokens written to cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — Output token count.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aistreamjsoncliresultpayload`,children:`AiStreamJsonCliResultPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — Event type (`,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — Result subtype (e.g. `,c.jsx(t.code,{children:`'success'`}),`, `,c.jsx(t.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — Whether the CLI reported an error.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — Final response text or error detail.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiStreamJsonCliUsage`}),` — Token usage metrics.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aistreamjsonclistreamevent`,children:`AiStreamJsonCliStreamEvent`}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`AiStreamJsonCliResultPayload`}),` with:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — Stream event discriminator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: { type?: string; delta?: { type?: string; text?: string } }`}),` — Nested Anthropic-style stream delta event.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};