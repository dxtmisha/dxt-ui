import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiBase - Abstract Client Base`}),`
`,c.jsx(n.h1,{id:`aibase-class`,children:`AiBase Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiBase`}),` abstract class is the `,c.jsx(n.strong,{children:`Shared Orchestration Foundation`}),` for AI clients in `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (extended by stateless `,c.jsx(n.code,{children:`AiSingle`}),` and stateful `,c.jsx(n.code,{children:`AiChat`}),`). It lazily initializes and connects `,c.jsx(n.code,{children:`AiConfig`}),`, `,c.jsx(n.code,{children:`AiLogger`}),`, `,c.jsx(n.code,{children:`AiModel`}),`, `,c.jsx(n.code,{children:`AiRunner`}),`, `,c.jsx(n.code,{children:`AiTools`}),`, `,c.jsx(n.code,{children:`AiPrompt`}),`, `,c.jsx(n.code,{children:`AiImages`}),`, `,c.jsx(n.code,{children:`AiFiles`}),`, and `,c.jsx(n.code,{children:`AiContents`}),`, while providing protected helpers for multimodal user message construction, conditional image compression, and input buffer resets.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Subsystem Allocation`}),` — instantiates optional managers (`,c.jsx(n.code,{children:`logger`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`runner`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`images`}),`, `,c.jsx(n.code,{children:`files`}),`, `,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`contents`}),`) only on first access to minimize memory overhead.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Model Invalidation`}),` — links `,c.jsx(n.code,{children:`AiConfig`}),` updates directly to `,c.jsx(n.code,{children:`AiModel.invalidate(resetClient)`}),` so API key/provider changes reset the cached client while model switches reuse the loaded provider factory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multimodal Message Assembly`}),` — combines queued images, files, static text contents, and dynamic user input into clean Vercel AI SDK `,c.jsx(n.code,{children:`ModelMessage`}),` payloads.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero-Allocation Usage Inspection`}),` — `,c.jsx(n.code,{children:`getTotalUsage()`}),` and `,c.jsx(n.code,{children:`getLastResult()`}),` safely return empty/undefined defaults before `,c.jsx(n.code,{children:`AiRunner`}),` is ever created.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiBase(config?: AiBaseConfigOptions) // via subclass
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiBaseConfigOptions = {}`}),` — Initial client configuration options (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, `,c.jsx(n.code,{children:`logger`}),`, `,c.jsx(n.code,{children:`options`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`manager--metadata-accessors`,children:`Manager & Metadata Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiConfig`}),` — Returns the `,c.jsx(n.code,{children:`AiConfig`}),` manager instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): AiContents`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiContents`}),` static text context manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFiles(): AiFiles`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiFiles`}),` file attachments manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImages`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiImages`}),` image attachments and compression manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Returns a defensive snapshot of the most recent generation or stream result, if any.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLogger`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiLogger`}),` diagnostic logger.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): AiModel`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiModel`}),` language model resolver.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiPrompt`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiPrompt`}),` system prompt manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRunner(): AiRunner`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiRunner`}),` execution engine.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTools(): AiTools`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiTools`}),` tool and multi-step loop manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Returns cumulative token usage statistics across completed requests on this client.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lifecycle--reset`,children:`Lifecycle & Reset`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears accumulated system prompt, images, files, and static text contents while preserving registered tools and client config.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Resets cumulative token usage statistics to zero.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-subclass-helpers`,children:`Protected Subclass Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getToolParams(): AiToolCallParams | undefined`}),` — Returns resolved tool call parameters when `,c.jsx(n.code,{children:`AiTools`}),` is configured, or `,c.jsx(n.code,{children:`undefined`}),` when empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetInput(): this`}),` — Clears accumulated per-request attachments (`,c.jsx(n.code,{children:`images`}),`, `,c.jsx(n.code,{children:`files`}),`, `,c.jsx(n.code,{children:`contents`}),`) without touching `,c.jsx(n.code,{children:`prompt`}),` or `,c.jsx(n.code,{children:`tools`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compressImages(): Promise<void>`}),` — Compresses accumulated images in place when `,c.jsx(n.code,{children:`AiImages`}),` is initialized and compression is enabled in `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createUserMessage(contents?: string): ModelMessage`}),` — Builds a Vercel AI SDK user `,c.jsx(n.code,{children:`ModelMessage`}),` combining queued images, files, static contents, and dynamic input.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`subclass-extension-example`,children:`Subclass Extension Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiBase, type AiGenerateResult } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...AiConfigOptions`}),` — All connection, retry, timeout, compression, logging, and generation options supported by `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: ToolSet`}),` — Initial registered Vercel AI SDK tools.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — Initial tool selection strategy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWhen?: AiStopWhen`}),` — Initial multi-step loop stop condition or positive integer step count.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aitotalusage`,children:`AiTotalUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens: number`}),` — Cumulative input tokens across completed requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens: number`}),` — Cumulative output tokens across completed requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`totalTokens: number`}),` — Cumulative total tokens across completed requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requests: number`}),` — Number of completed requests that reported usage.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};