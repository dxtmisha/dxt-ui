import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiTools - Tool & Multi-Step Manager`}),`
`,c.jsx(n.h1,{id:`aitools-class`,children:`AiTools Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiTools`}),` class manages `,c.jsxs(n.strong,{children:[`Vercel AI SDK Tools (`,c.jsx(n.code,{children:`ToolSet`}),`)`]}),`, `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`toolChoice`})}),`, and `,c.jsxs(n.strong,{children:[`multi-step `,c.jsx(n.code,{children:`stopWhen`}),` conditions`]}),` for both stateless (`,c.jsx(n.code,{children:`AiSingle`}),`) and multi-turn (`,c.jsx(n.code,{children:`AiChat`}),`) clients. When tools are registered without an explicit `,c.jsx(n.code,{children:`stopWhen`}),`, `,c.jsx(n.code,{children:`AiTools`}),` automatically applies `,c.jsx(n.code,{children:`stepCountIs(5)`}),` so tool outputs are returned to the model to produce a final natural-language answer.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Multi-Step Default`}),` — defaults to `,c.jsx(n.code,{children:`stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)`}),` (`,c.jsx(n.code,{children:`5`}),` steps) when tools are active, preventing premature single-step termination after tool execution.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Flexible `,c.jsx(n.code,{children:`stopWhen`}),` Input`]}),` — accepts a positive integer step count (normalized via `,c.jsx(n.code,{children:`stepCountIs`}),`), a single `,c.jsx(n.code,{children:`StopCondition`}),`, or a `,c.jsx(n.code,{children:`ReadonlyArray<StopCondition>`}),` (`,c.jsx(n.code,{children:`as const`}),` supported).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Defensive Snapshot & Prototype Protection`}),` — shallow-clones tool sets, `,c.jsx(n.code,{children:`stopWhen`}),` arrays, and object-form `,c.jsx(n.code,{children:`toolChoice`}),` settings while rejecting unsafe prototype keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean Empty-State Passthrough`}),` — `,c.jsx(n.code,{children:`toCallParams()`}),` returns `,c.jsx(n.code,{children:`{}`}),` when no tools or stop conditions are configured.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiTools(
  tools?: ToolSet,
  stopWhen?: AiStopWhen,
  toolChoice?: ToolChoice<ToolSet>
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: ToolSet`}),` — Optional initial map of Vercel AI SDK tool definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWhen?: AiStopWhen`}),` — Optional step count integer, `,c.jsx(n.code,{children:`StopCondition`}),`, or `,c.jsx(n.code,{children:`StopCondition[]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — Optional tool selection strategy (`,c.jsx(n.code,{children:`'auto'`}),`, `,c.jsx(n.code,{children:`'none'`}),`, `,c.jsx(n.code,{children:`'required'`}),`, or `,c.jsx(n.code,{children:`{ type: 'tool', toolName }`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state-checks`,children:`State Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isEmpty(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when no tools are registered.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(name: string): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when a tool is registered under `,c.jsx(n.code,{children:`name`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`reading-tools--settings`,children:`Reading Tools & Settings`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ToolSet`}),` — Returns a shallow copy of all registered tool definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNames(): string[]`}),` — Returns an array of registered tool names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStopWhen(): AiStopWhen | undefined`}),` — Returns the configured `,c.jsx(n.code,{children:`stopWhen`}),` value (cloning arrays).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getToolChoice(): ToolChoice<ToolSet> | undefined`}),` — Returns the configured `,c.jsx(n.code,{children:`toolChoice`}),` strategy (cloning object form).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`updating-tools--settings`,children:`Updating Tools & Settings`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(tools?: ToolSet): this`}),` — Replaces all registered tools with a shallow copy of `,c.jsx(n.code,{children:`tools`}),` (defaults to `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setStopWhen(stopWhen?: AiStopWhen): this`}),` — Sets or clears the multi-step stop condition or positive integer step count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setToolChoice(toolChoice?: ToolChoice<ToolSet>): this`}),` — Sets or clears the tool selection strategy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(name: string, definition: ToolSet[string]): this`}),` — Registers or replaces a single tool by name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(tools: ToolSet): this`}),` — Merges multiple tool definitions into the current registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(name: string): this`}),` — Removes a registered tool by name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears all registered tools, `,c.jsx(n.code,{children:`stopWhen`}),`, and `,c.jsx(n.code,{children:`toolChoice`}),` settings.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sdk-serialization`,children:`SDK Serialization`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCallParams(): AiToolCallParams`}),` — Produces `,c.jsx(n.code,{children:`{ tools?, toolChoice?, stopWhen? }`}),` ready to spread into `,c.jsx(n.code,{children:`generateText()`}),` or `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { jsonSchema, tool } from 'ai'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};