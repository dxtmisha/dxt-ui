import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiConfig - Client Configuration Manager`}),`
`,c.jsx(n.h1,{id:`aiconfig-class`,children:`AiConfig Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiConfig`}),` class manages runtime configuration for the `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` client (`,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`id`}),`, image compression, retry limits, logging, and Vercel AI SDK call options). It isolates internal state via shallow cloning and notifies dependent managers (such as `,c.jsx(n.code,{children:`AiModel`}),`) via `,c.jsx(n.code,{children:`onInvalidate`}),` whenever connection or runtime settings change.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Immutable Snapshot Isolation`}),` — clones incoming and outgoing configuration objects (`,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`options`}),`, including nested `,c.jsx(n.code,{children:`stopSequences`}),` and top-level `,c.jsx(n.code,{children:`providerOptions`}),` entries) so external mutations never silently alter internal state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Granular Invalidation`}),` — invokes `,c.jsx(n.code,{children:`onInvalidate(true)`}),` for connection-level changes (`,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`options`}),`, `,c.jsx(n.code,{children:`set`}),`) and `,c.jsx(n.code,{children:`onInvalidate(false)`}),` for lightweight updates (`,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, `,c.jsx(n.code,{children:`logger`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Numeric & Logging Defaults`}),` — normalizes `,c.jsx(n.code,{children:`maxRetries`}),` and `,c.jsx(n.code,{children:`timeoutMs`}),` against negative, fractional, `,c.jsx(n.code,{children:`NaN`}),`, and `,c.jsx(n.code,{children:`Infinity`}),` values, and formats diagnostic `,c.jsx(n.code,{children:`getDetails()`}),` strings safely without exposing `,c.jsx(n.code,{children:`key`}),` or `,c.jsx(n.code,{children:`headers`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Chaining & Clearing`}),` — every setter returns `,c.jsx(n.code,{children:`this`}),`, and optional connection fields can be cleared by calling the setter with no arguments.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiConfig(
  config?: AiConfigOptions,
  onInvalidate?: (resetClient?: boolean) => void
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfigOptions = {}`}),` — initial AI client configuration options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onInvalidate?: (resetClient?: boolean) => void`}),` — optional callback triggered after updates (`,c.jsx(n.code,{children:`true`}),` requires recreating the provider client; `,c.jsx(n.code,{children:`false`}),` allows reusing it).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state-checks`,children:`State Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCompress(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when image compression is enabled (`,c.jsx(n.code,{children:`compress`}),` is neither `,c.jsx(n.code,{children:`undefined`}),` nor `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLogger(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when diagnostic logging is enabled (`,c.jsx(n.code,{children:`logger !== false`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`reading-configuration`,children:`Reading Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): AiConfigOptions`}),` — Returns an isolated shallow copy of the current configuration object with a cloned `,c.jsx(n.code,{children:`options`}),` record.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBaseURL(): string | undefined`}),` — Returns the configured custom provider base URL, if set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCompress(): AiImageCompressOptions`}),` — Returns a shallow copy of image compression options, or `,c.jsx(n.code,{children:`{}`}),` when disabled or set to a boolean.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDetails(): string`}),` — Returns formatted `,c.jsx(n.code,{children:`options`}),` entries (e.g. `,c.jsx(n.code,{children:`' (temperature: 0.3)'`}),`) for diagnostic logging, skipping `,c.jsx(n.code,{children:`undefined`}),` entries and handling non-serializable values safely.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHeaders(): Record<string, string> | undefined`}),` — Returns a shallow copy of custom HTTP headers, if configured.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getId(): string | undefined`}),` — Returns the unique provider cache identifier, if set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKey(): string | undefined`}),` — Returns the configured provider API key, if set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLoggerOption`}),` — Returns the active logger setting (`,c.jsx(n.code,{children:`true`}),`, `,c.jsx(n.code,{children:`false`}),`, or custom handler function; defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxRetries(): number`}),` — Returns a normalized non-negative integer retry count (`,c.jsx(n.code,{children:`0`}),` for negative, `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`, or unset values).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): string | undefined`}),` — Returns the configured model identifier, if set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): AiCallOptions`}),` — Returns a shallow copy of additional Vercel AI SDK call and provider options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProvider(): string | undefined`}),` — Returns the configured provider name registered in `,c.jsx(n.code,{children:`AiProviders`}),`, if set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeoutMs(): number | undefined`}),` — Returns the normalized positive integer request timeout in milliseconds, or `,c.jsx(n.code,{children:`undefined`}),` if unset or non-positive.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`updating-configuration`,children:`Updating Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(config?: AiConfigOptions): this`}),` — Replaces the entire configuration snapshot (defaults to `,c.jsx(n.code,{children:`{}`}),`) and triggers `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setBaseURL(baseURL?: string): this`}),` — Sets or clears the custom provider base URL and triggers `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCompress(compress?: AiImageCompressOptions | boolean): this`}),` — Enables (`,c.jsx(n.code,{children:`true`}),` by default), configures, or disables (`,c.jsx(n.code,{children:`false`}),`) image compression and triggers `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHeaders(headers?: Record<string, string>): this`}),` — Sets or clears custom HTTP headers (cloned) and triggers `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setId(id?: string): this`}),` — Sets or clears the unique provider cache identifier and triggers `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key?: string): this`}),` — Sets or clears the provider API key and triggers `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLogger(logger?: AiLoggerOption): this`}),` — Enables (`,c.jsx(n.code,{children:`true`}),` by default), disables (`,c.jsx(n.code,{children:`false`}),`), or replaces the logger handler and triggers `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMaxRetries(maxRetries?: number): this`}),` — Sets or resets (defaults to `,c.jsx(n.code,{children:`0`}),`) the maximum retry attempts on generation failure and triggers `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model?: string): this`}),` — Sets or clears the target model identifier and triggers `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: AiCallOptions): this`}),` — Replaces additional generation/provider options (defaults to `,c.jsx(n.code,{children:`{}`}),`) and triggers `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setProvider(provider?: string): this`}),` — Sets or clears the active provider name and triggers `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeoutMs(timeoutMs?: number): this`}),` — Sets or clears the request timeout in milliseconds without resetting the client and triggers `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiconfigoptions`,children:`AiConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Optional unique identifier for provider instance caching in `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`provider?: string`}),` — Provider name registered in `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Provider API key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Target model identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Custom provider API base URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Custom HTTP headers for provider requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — Image compression options or toggle (`,c.jsx(n.code,{children:`true`}),` for defaults, `,c.jsx(n.code,{children:`false`}),` to disable).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxRetries?: number`}),` — Maximum number of retry attempts on generation failure (defaults to `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — Optional request timeout in milliseconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger?: AiLoggerOption`}),` — Logger toggle (`,c.jsx(n.code,{children:`true`}),` / `,c.jsx(n.code,{children:`false`}),`) or custom handler function (`,c.jsx(n.code,{children:`true`}),` by default).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Additional Vercel AI SDK generation and `,c.jsx(n.code,{children:`providerOptions`}),` settings.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};