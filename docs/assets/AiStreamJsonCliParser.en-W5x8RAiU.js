import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiStreamJsonCliParser - Abstract Stream-JSON CLI Parser`}),`
`,c.jsx(n.h1,{id:`aistreamjsoncliparser-class`,children:`AiStreamJsonCliParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),` class is an `,c.jsx(n.strong,{children:`abstract base parser`}),` extending `,c.jsx(n.code,{children:`AiCliParser`}),` for Claude-compatible CLIs that emit `,c.jsx(n.code,{children:`--output-format json`}),` and `,c.jsx(n.code,{children:`--output-format stream-json`}),` outputs (such as `,c.jsx(n.code,{children:`AiClaudeCliParser`}),`, `,c.jsx(n.code,{children:`AiCursorCliParser`}),`, and `,c.jsx(n.code,{children:`AiQwenCliParser`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Claude-Compatible Protocol Parsing`}),` — normalizes `,c.jsx(n.code,{children:`system/init`}),` session metadata, Anthropic-style `,c.jsx(n.code,{children:`stream_event`}),` text deltas, and terminal `,c.jsx(n.code,{children:`result`}),` envelopes into Vercel AI SDK v4 structures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Generic Subclass Specialization`}),` — parameterized with `,c.jsx(n.code,{children:`<TEvent, TPayload, TUsage>`}),` (with optional `,c.jsx(n.code,{children:`type?: string`}),` compatibility) so provider parsers retain exact stream event, payload, and usage typings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Extensible Template Hooks`}),` — exposes `,c.jsx(n.code,{children:`parseExtraStreamEvent()`}),` for provider-specific stream events (e.g., Cursor `,c.jsx(n.code,{children:`assistant`}),` messages) and `,c.jsx(n.code,{children:`resolveResultEnvelope()`}),` for custom JSON layouts (e.g., Qwen event arrays).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Envelope & Usage Normalization`}),` — verifies own envelope properties via `,c.jsx(n.code,{children:`hasKey`}),`, preserves plain-text and non-envelope user JSON outputs, normalizes empty `,c.jsx(n.code,{children:`subtype`}),` strings, and computes total input tokens across non-cached, cache-read, and cache-write metrics while preserving `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Status Error Handling`}),` — formats failed CLI statuses via `,c.jsx(n.code,{children:`toResultErrorMessage()`}),` and routes JSON execution errors through `,c.jsx(n.code,{children:`ErrorCenter`}),` while allowing non-empty partial responses on non-`,c.jsx(n.code,{children:`is_error`}),` statuses.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsxs(n.p,{children:[`Inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new ConcreteStreamJsonCliParser(descriptor: AiCliDescriptor)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptor: AiCliDescriptor`}),` — CLI provider metadata descriptor used for error messages and `,c.jsx(n.code,{children:`ErrorCenter`}),` grouping.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): TEvent | undefined`}),` — Parses a single NDJSON line from `,c.jsx(n.code,{children:`--output-format stream-json`}),`, returning `,c.jsx(n.code,{children:`undefined`}),` for plain text or payloads lacking an own string `,c.jsx(n.code,{children:`type`}),` discriminator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Converts a single NDJSON line into a normalized `,c.jsx(n.code,{children:`AiCliStreamAction`}),` (`,c.jsx(n.code,{children:`metadata`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`result`}),`, or `,c.jsx(n.code,{children:`ignore`}),`), or returns `,c.jsx(n.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw `,c.jsx(n.code,{children:`stdout`}),` from `,c.jsx(n.code,{children:`--output-format json`}),` into `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),`, falling back to plain text when no recognized result envelope is found.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<TUsage> | null): AiCliUsage`}),` — Converts Claude-compatible CLI token counters into normalized Vercel AI SDK v4 `,c.jsx(n.code,{children:`AiCliUsage`}),`, preserving `,c.jsx(n.code,{children:`0`}),` and filtering non-finite values.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResultEnvelope(value: unknown): value is TPayload`}),` — Checks whether a parsed JSON value is a non-array object with own `,c.jsx(n.code,{children:`type === 'result'`}),` and at least one own envelope key (`,c.jsx(n.code,{children:`result`}),`, `,c.jsx(n.code,{children:`subtype`}),`, `,c.jsx(n.code,{children:`is_error`}),`, `,c.jsx(n.code,{children:`session_id`}),`, or `,c.jsx(n.code,{children:`usage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseExtraStreamEvent(_event: TEvent): AiCliStreamAction | undefined`}),` — Optional hook allowing subclasses to intercept provider-specific stream event types before default `,c.jsx(n.code,{children:`result`}),` and `,c.jsx(n.code,{children:`ignore`}),` handling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolveResultEnvelope(value: unknown): TPayload | undefined`}),` — Extracts a result envelope from parsed `,c.jsx(n.code,{children:`stdout`}),` JSON; overridable by subclasses whose CLI wraps results in an array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJsonGenerateResult(payload: TPayload, displayModelId: string): AiCliGenerateResult`}),` — Converts a validated JSON result payload into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, reporting terminal errors through `,c.jsx(n.code,{children:`ErrorCenter`}),` before throwing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toResultErrorMessage(isError: boolean, subtype?: string, responseText?: string): string | undefined`}),` — Formats an error message when `,c.jsx(n.code,{children:`is_error`}),` is `,c.jsx(n.code,{children:`true`}),` or a non-`,c.jsx(n.code,{children:`success`}),` subtype has empty text, returning `,c.jsx(n.code,{children:`undefined`}),` on valid outputs.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`extending-aistreamjsoncliparser`,children:`Extending AiStreamJsonCliParser`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aistreamjsoncliusage`,children:`AiStreamJsonCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — Non-cached input token count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_input_tokens?: number`}),` — Cached input tokens read.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_creation_input_tokens?: number`}),` — Input tokens written to cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — Output token count.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aistreamjsoncliresultpayload`,children:`AiStreamJsonCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — Result subtype (e.g. `,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — Whether the CLI reported an error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — Final response text or error detail.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiStreamJsonCliUsage`}),` — Token usage metrics.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aistreamjsonclistreamevent`,children:`AiStreamJsonCliStreamEvent`}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`AiStreamJsonCliResultPayload`}),` with:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Stream event discriminator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: { type?: string; delta?: { type?: string; text?: string } }`}),` — Nested Anthropic-style stream delta event.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};