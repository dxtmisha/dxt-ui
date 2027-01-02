import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiTools - Tool & Multi-Step Manager`}),`
`,c.jsx(t.h1,{id:`aitools-class`,children:`AiTools Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiTools`}),` class manages `,c.jsxs(t.strong,{children:[`Vercel AI SDK Tools (`,c.jsx(t.code,{children:`ToolSet`}),`)`]}),`, `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`toolChoice`})}),`, and `,c.jsxs(t.strong,{children:[`multi-step `,c.jsx(t.code,{children:`stopWhen`}),` conditions`]}),` for both stateless (`,c.jsx(t.code,{children:`AiSingle`}),`) and multi-turn (`,c.jsx(t.code,{children:`AiChat`}),`) clients. When tools are registered without an explicit `,c.jsx(t.code,{children:`stopWhen`}),`, `,c.jsx(t.code,{children:`AiTools`}),` automatically applies `,c.jsx(t.code,{children:`stepCountIs(5)`}),` so tool outputs are returned to the model to produce a final natural-language answer.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Multi-Step Default`}),` — defaults to `,c.jsx(t.code,{children:`stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)`}),` (`,c.jsx(t.code,{children:`5`}),` steps) when tools are active, preventing premature single-step termination after tool execution.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Flexible `,c.jsx(t.code,{children:`stopWhen`}),` Input`]}),` — accepts a positive integer step count (normalized via `,c.jsx(t.code,{children:`stepCountIs`}),`), a single `,c.jsx(t.code,{children:`StopCondition`}),`, or a `,c.jsx(t.code,{children:`ReadonlyArray<StopCondition>`}),` (`,c.jsx(t.code,{children:`as const`}),` supported).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Defensive Snapshot & Prototype Protection`}),` — shallow-clones tool sets, `,c.jsx(t.code,{children:`stopWhen`}),` arrays, and object-form `,c.jsx(t.code,{children:`toolChoice`}),` settings while rejecting unsafe prototype keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean Empty-State Passthrough`}),` — `,c.jsx(t.code,{children:`toCallParams()`}),` returns `,c.jsx(t.code,{children:`{}`}),` when no tools or stop conditions are configured.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiTools(
  tools?: ToolSet,
  stopWhen?: AiStopWhen,
  toolChoice?: ToolChoice<ToolSet>
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: ToolSet`}),` — Optional initial map of Vercel AI SDK tool definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWhen?: AiStopWhen`}),` — Optional step count integer, `,c.jsx(t.code,{children:`StopCondition`}),`, or `,c.jsx(t.code,{children:`StopCondition[]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — Optional tool selection strategy (`,c.jsx(t.code,{children:`'auto'`}),`, `,c.jsx(t.code,{children:`'none'`}),`, `,c.jsx(t.code,{children:`'required'`}),`, or `,c.jsx(t.code,{children:`{ type: 'tool', toolName }`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state-checks`,children:`State Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isEmpty(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when no tools are registered.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(name: string): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when a tool is registered under `,c.jsx(t.code,{children:`name`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`reading-tools--settings`,children:`Reading Tools & Settings`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ToolSet`}),` — Returns a shallow copy of all registered tool definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNames(): string[]`}),` — Returns an array of registered tool names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStopWhen(): AiStopWhen | undefined`}),` — Returns the configured `,c.jsx(t.code,{children:`stopWhen`}),` value (cloning arrays).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getToolChoice(): ToolChoice<ToolSet> | undefined`}),` — Returns the configured `,c.jsx(t.code,{children:`toolChoice`}),` strategy (cloning object form).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`updating-tools--settings`,children:`Updating Tools & Settings`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(tools?: ToolSet): this`}),` — Replaces all registered tools with a shallow copy of `,c.jsx(t.code,{children:`tools`}),` (defaults to `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setStopWhen(stopWhen?: AiStopWhen): this`}),` — Sets or clears the multi-step stop condition or positive integer step count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setToolChoice(toolChoice?: ToolChoice<ToolSet>): this`}),` — Sets or clears the tool selection strategy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(name: string, definition: ToolSet[string]): this`}),` — Registers or replaces a single tool by name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(tools: ToolSet): this`}),` — Merges multiple tool definitions into the current registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(name: string): this`}),` — Removes a registered tool by name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears all registered tools, `,c.jsx(t.code,{children:`stopWhen`}),`, and `,c.jsx(t.code,{children:`toolChoice`}),` settings.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sdk-serialization`,children:`SDK Serialization`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toCallParams(): AiToolCallParams`}),` — Produces `,c.jsx(t.code,{children:`{ tools?, toolChoice?, stopWhen? }`}),` ready to spread into `,c.jsx(t.code,{children:`generateText()`}),` or `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { jsonSchema, tool } from 'ai'
import { AiChat, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const chat = new AiChat({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY,
  model: 'gpt-4o'
})

chat.getTools()
  .add('checkOrder', tool({
    description: 'Check order delivery status by ID',
    inputSchema: jsonSchema<{ orderId: string }>({
      type: 'object',
      properties: { orderId: { type: 'string' } },
      required: ['orderId']
    }),
    execute: async ({ orderId }) => ({ orderId, status: 'shipped' })
  }))
  .setStopWhen(4)

const answer = await chat.send('Where is order #1042?')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};