import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiBase - Abstract Client Base`}),`
`,c.jsx(t.h1,{id:`aibase-class`,children:`AiBase Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiBase`}),` abstract class is the `,c.jsx(t.strong,{children:`Shared Orchestration Foundation`}),` for AI clients in `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` (extended by stateless `,c.jsx(t.code,{children:`AiSingle`}),` and stateful `,c.jsx(t.code,{children:`AiChat`}),`). It lazily initializes and connects `,c.jsx(t.code,{children:`AiConfig`}),`, `,c.jsx(t.code,{children:`AiLogger`}),`, `,c.jsx(t.code,{children:`AiModel`}),`, `,c.jsx(t.code,{children:`AiRunner`}),`, `,c.jsx(t.code,{children:`AiTools`}),`, `,c.jsx(t.code,{children:`AiPrompt`}),`, `,c.jsx(t.code,{children:`AiImages`}),`, `,c.jsx(t.code,{children:`AiFiles`}),`, and `,c.jsx(t.code,{children:`AiContents`}),`, while providing protected helpers for multimodal user message construction, conditional image compression, and input buffer resets.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Subsystem Allocation`}),` — instantiates optional managers (`,c.jsx(t.code,{children:`logger`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`runner`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`images`}),`, `,c.jsx(t.code,{children:`files`}),`, `,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`contents`}),`) only on first access to minimize memory overhead.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Model Invalidation`}),` — links `,c.jsx(t.code,{children:`AiConfig`}),` updates directly to `,c.jsx(t.code,{children:`AiModel.invalidate(resetClient)`}),` so API key/provider changes reset the cached client while model switches reuse the loaded provider factory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multimodal Message Assembly`}),` — combines queued images, files, static text contents, and dynamic user input into clean Vercel AI SDK `,c.jsx(t.code,{children:`ModelMessage`}),` payloads.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero-Allocation Usage Inspection`}),` — `,c.jsx(t.code,{children:`getTotalUsage()`}),` and `,c.jsx(t.code,{children:`getLastResult()`}),` safely return empty/undefined defaults before `,c.jsx(t.code,{children:`AiRunner`}),` is ever created.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiBase(config?: AiBaseConfigOptions) // via subclass
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiBaseConfigOptions = {}`}),` — Initial client configuration options (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`compress`}),`, `,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, `,c.jsx(t.code,{children:`logger`}),`, `,c.jsx(t.code,{children:`options`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`manager--metadata-accessors`,children:`Manager & Metadata Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiConfig`}),` — Returns the `,c.jsx(t.code,{children:`AiConfig`}),` manager instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): AiContents`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiContents`}),` static text context manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFiles(): AiFiles`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiFiles`}),` file attachments manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImages`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiImages`}),` image attachments and compression manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Returns a defensive snapshot of the most recent generation or stream result, if any.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLogger`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiLogger`}),` diagnostic logger.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): AiModel`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiModel`}),` language model resolver.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiPrompt`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiPrompt`}),` system prompt manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRunner(): AiRunner`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiRunner`}),` execution engine.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTools(): AiTools`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiTools`}),` tool and multi-step loop manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Returns cumulative token usage statistics across completed requests on this client.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lifecycle--reset`,children:`Lifecycle & Reset`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears accumulated system prompt, images, files, and static text contents while preserving registered tools and client config.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Resets cumulative token usage statistics to zero.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-subclass-helpers`,children:`Protected Subclass Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getToolParams(): AiToolCallParams | undefined`}),` — Returns resolved tool call parameters when `,c.jsx(t.code,{children:`AiTools`}),` is configured, or `,c.jsx(t.code,{children:`undefined`}),` when empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetInput(): this`}),` — Clears accumulated per-request attachments (`,c.jsx(t.code,{children:`images`}),`, `,c.jsx(t.code,{children:`files`}),`, `,c.jsx(t.code,{children:`contents`}),`) without touching `,c.jsx(t.code,{children:`prompt`}),` or `,c.jsx(t.code,{children:`tools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compressImages(): Promise<void>`}),` — Compresses accumulated images in place when `,c.jsx(t.code,{children:`AiImages`}),` is initialized and compression is enabled in `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createUserMessage(contents?: string): ModelMessage`}),` — Builds a Vercel AI SDK user `,c.jsx(t.code,{children:`ModelMessage`}),` combining queued images, files, static contents, and dynamic input.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`subclass-extension-example`,children:`Subclass Extension Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiBase, type AiGenerateResult } from '@dxtmisha/ai'

class CustomSingleTurnClient extends AiBase {
  async run(input: string = ''): Promise<AiGenerateResult> {
    return this.getRunner().generate(
      () => [this.createUserMessage(input)],
      {
        system: this.prompt?.toSystem(),
        tools: this.getToolParams(),
        onBeforeRequest: () => this.compressImages()
      }
    )
  }
}
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...AiConfigOptions`}),` — All connection, retry, timeout, compression, logging, and generation options supported by `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: ToolSet`}),` — Initial registered Vercel AI SDK tools.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — Initial tool selection strategy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWhen?: AiStopWhen`}),` — Initial multi-step loop stop condition or positive integer step count.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aitotalusage`,children:`AiTotalUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens: number`}),` — Cumulative input tokens across completed requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens: number`}),` — Cumulative output tokens across completed requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`totalTokens: number`}),` — Cumulative total tokens across completed requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requests: number`}),` — Number of completed requests that reported usage.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};