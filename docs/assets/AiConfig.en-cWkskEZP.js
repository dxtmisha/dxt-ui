import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiConfig - Client Configuration Manager`}),`
`,c.jsx(t.h1,{id:`aiconfig-class`,children:`AiConfig Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiConfig`}),` class manages runtime configuration for the `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` client (`,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`id`}),`, image compression, retry limits, logging, and Vercel AI SDK call options). It isolates internal state via shallow cloning and notifies dependent managers (such as `,c.jsx(t.code,{children:`AiModel`}),`) via `,c.jsx(t.code,{children:`onInvalidate`}),` whenever connection or runtime settings change.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Immutable Snapshot Isolation`}),` — clones incoming and outgoing configuration objects (`,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`compress`}),`, `,c.jsx(t.code,{children:`options`}),`, including nested `,c.jsx(t.code,{children:`stopSequences`}),` and top-level `,c.jsx(t.code,{children:`providerOptions`}),` entries) so external mutations never silently alter internal state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Granular Invalidation`}),` — invokes `,c.jsx(t.code,{children:`onInvalidate(true)`}),` for connection-level changes (`,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`options`}),`, `,c.jsx(t.code,{children:`set`}),`) and `,c.jsx(t.code,{children:`onInvalidate(false)`}),` for lightweight updates (`,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`compress`}),`, `,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, `,c.jsx(t.code,{children:`logger`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Numeric & Logging Defaults`}),` — normalizes `,c.jsx(t.code,{children:`maxRetries`}),` and `,c.jsx(t.code,{children:`timeoutMs`}),` against negative, fractional, `,c.jsx(t.code,{children:`NaN`}),`, and `,c.jsx(t.code,{children:`Infinity`}),` values, and formats diagnostic `,c.jsx(t.code,{children:`getDetails()`}),` strings safely without exposing `,c.jsx(t.code,{children:`key`}),` or `,c.jsx(t.code,{children:`headers`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Chaining & Clearing`}),` — every setter returns `,c.jsx(t.code,{children:`this`}),`, and optional connection fields can be cleared by calling the setter with no arguments.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiConfig(
  config?: AiConfigOptions,
  onInvalidate?: (resetClient?: boolean) => void
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfigOptions = {}`}),` — initial AI client configuration options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onInvalidate?: (resetClient?: boolean) => void`}),` — optional callback triggered after updates (`,c.jsx(t.code,{children:`true`}),` requires recreating the provider client; `,c.jsx(t.code,{children:`false`}),` allows reusing it).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state-checks`,children:`State Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCompress(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when image compression is enabled (`,c.jsx(t.code,{children:`compress`}),` is neither `,c.jsx(t.code,{children:`undefined`}),` nor `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLogger(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when diagnostic logging is enabled (`,c.jsx(t.code,{children:`logger !== false`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`reading-configuration`,children:`Reading Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): AiConfigOptions`}),` — Returns an isolated shallow copy of the current configuration object with a cloned `,c.jsx(t.code,{children:`options`}),` record.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBaseURL(): string | undefined`}),` — Returns the configured custom provider base URL, if set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCompress(): AiImageCompressOptions`}),` — Returns a shallow copy of image compression options, or `,c.jsx(t.code,{children:`{}`}),` when disabled or set to a boolean.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDetails(): string`}),` — Returns formatted `,c.jsx(t.code,{children:`options`}),` entries (e.g. `,c.jsx(t.code,{children:`' (temperature: 0.3)'`}),`) for diagnostic logging, skipping `,c.jsx(t.code,{children:`undefined`}),` entries and handling non-serializable values safely.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHeaders(): Record<string, string> | undefined`}),` — Returns a shallow copy of custom HTTP headers, if configured.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getId(): string | undefined`}),` — Returns the unique provider cache identifier, if set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKey(): string | undefined`}),` — Returns the configured provider API key, if set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLoggerOption`}),` — Returns the active logger setting (`,c.jsx(t.code,{children:`true`}),`, `,c.jsx(t.code,{children:`false`}),`, or custom handler function; defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMaxRetries(): number`}),` — Returns a normalized non-negative integer retry count (`,c.jsx(t.code,{children:`0`}),` for negative, `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, or unset values).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): string | undefined`}),` — Returns the configured model identifier, if set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(): AiCallOptions`}),` — Returns a shallow copy of additional Vercel AI SDK call and provider options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProvider(): string | undefined`}),` — Returns the configured provider name registered in `,c.jsx(t.code,{children:`AiProviders`}),`, if set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeoutMs(): number | undefined`}),` — Returns the normalized positive integer request timeout in milliseconds, or `,c.jsx(t.code,{children:`undefined`}),` if unset or non-positive.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`updating-configuration`,children:`Updating Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(config?: AiConfigOptions): this`}),` — Replaces the entire configuration snapshot (defaults to `,c.jsx(t.code,{children:`{}`}),`) and triggers `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setBaseURL(baseURL?: string): this`}),` — Sets or clears the custom provider base URL and triggers `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCompress(compress?: AiImageCompressOptions | boolean): this`}),` — Enables (`,c.jsx(t.code,{children:`true`}),` by default), configures, or disables (`,c.jsx(t.code,{children:`false`}),`) image compression and triggers `,c.jsx(t.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHeaders(headers?: Record<string, string>): this`}),` — Sets or clears custom HTTP headers (cloned) and triggers `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setId(id?: string): this`}),` — Sets or clears the unique provider cache identifier and triggers `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key?: string): this`}),` — Sets or clears the provider API key and triggers `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLogger(logger?: AiLoggerOption): this`}),` — Enables (`,c.jsx(t.code,{children:`true`}),` by default), disables (`,c.jsx(t.code,{children:`false`}),`), or replaces the logger handler and triggers `,c.jsx(t.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMaxRetries(maxRetries?: number): this`}),` — Sets or resets (defaults to `,c.jsx(t.code,{children:`0`}),`) the maximum retry attempts on generation failure and triggers `,c.jsx(t.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model?: string): this`}),` — Sets or clears the target model identifier and triggers `,c.jsx(t.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOptions(options?: AiCallOptions): this`}),` — Replaces additional generation/provider options (defaults to `,c.jsx(t.code,{children:`{}`}),`) and triggers `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setProvider(provider?: string): this`}),` — Sets or clears the active provider name and triggers `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeoutMs(timeoutMs?: number): this`}),` — Sets or clears the request timeout in milliseconds without resetting the client and triggers `,c.jsx(t.code,{children:`onInvalidate(false)`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig } from '@dxtmisha/ai'

const config = new AiConfig(
  {
    provider: 'openai',
    key: process.env.OPENAI_API_KEY,
    model: 'gpt-4o',
    maxRetries: 2,
    options: { temperature: 0.3 }
  },
  (resetClient) => {
    console.log('Config updated, reset client:', resetClient)
  }
)

config
  .setModel('gpt-4.1')
  .setCompress({ maxSize: 1280, mime: 'image/webp' })

console.log(config.getModel())   // 'gpt-4.1'
console.log(config.getDetails()) // ' (temperature: 0.3)'
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiconfigoptions`,children:`AiConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Optional unique identifier for provider instance caching in `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`provider?: string`}),` — Provider name registered in `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Provider API key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — Target model identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Custom provider API base URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Custom HTTP headers for provider requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — Image compression options or toggle (`,c.jsx(t.code,{children:`true`}),` for defaults, `,c.jsx(t.code,{children:`false`}),` to disable).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxRetries?: number`}),` — Maximum number of retry attempts on generation failure (defaults to `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — Optional request timeout in milliseconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger?: AiLoggerOption`}),` — Logger toggle (`,c.jsx(t.code,{children:`true`}),` / `,c.jsx(t.code,{children:`false`}),`) or custom handler function (`,c.jsx(t.code,{children:`true`}),` by default).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Additional Vercel AI SDK generation and `,c.jsx(t.code,{children:`providerOptions`}),` settings.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};