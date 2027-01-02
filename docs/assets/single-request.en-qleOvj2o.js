import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/2. Single Request (Ai)`}),`
`,c.jsxs(t.h1,{id:`single-request-aisingle`,children:[`Single Request (`,c.jsx(t.code,{children:`AiSingle`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.code,{children:`AiSingle`}),` class for stateless, one-shot requests: text generation, streaming, structured JSON objects, multimodal analysis (images/files), and tool calling.`]}),`
`,c.jsx(t.h2,{id:`basic-text-generation`,children:`Basic Text Generation`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const ai = new AiSingle({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY,
  model: 'gpt-4o-mini',
  maxRetries: 2,
  timeoutMs: 30000,
  logger: false
})

const text = await ai.generate('Explain TypeScript generics in two sentences.', false)
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`By default, `,c.jsx(t.code,{children:`generate(prompt, exitOnError = true)`}),` terminates the Node.js process on unrecoverable failure for CLI scripts. Pass `,c.jsx(t.code,{children:`false`}),` as the second argument in web apps, servers, and libraries, or use `,c.jsx(t.code,{children:`generateResult()`}),` which returns a structured status object.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`full-result--token-usage-generateresult`,children:[`Full Result & Token Usage (`,c.jsx(t.code,{children:`generateResult`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Summarize this paragraph.', false)

if (result.status === 'success') {
  console.log(result.text)
  console.log(result.usage)        // { inputTokens, outputTokens, totalTokens, ... }
  console.log(result.finishReason) // 'stop' | 'length' | 'tool-calls' | ...
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsxs(t.h2,{id:`streaming-generatestream--generatefullstream`,children:[`Streaming (`,c.jsx(t.code,{children:`generateStream`}),` & `,c.jsx(t.code,{children:`generateFullStream`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Stream plain text chunks with `,c.jsx(t.code,{children:`generateStream()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('Write a haiku about TypeScript.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsxs(t.p,{children:[`Stream typed events (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`) with `,c.jsx(t.code,{children:`generateFullStream()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Solve 17 * 24 step by step.')) {
  if (event.type === 'reasoning') {
    console.log('[thinking]', event.text)
  } else if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'finish') {
    console.log('\\nDone:', event.result.usage)
  }
}
`})}),`
`,c.jsxs(t.h2,{id:`structured-json-output-generateobject`,children:[`Structured JSON Output (`,c.jsx(t.code,{children:`generateObject`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Pass a `,c.jsx(t.strong,{children:`Zod`}),`, `,c.jsx(t.strong,{children:`Standard Schema`}),`, `,c.jsxs(t.strong,{children:[`Vercel AI SDK `,c.jsx(t.code,{children:`Schema`})]}),`, or raw `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`JSONSchema7`})}),` schema to get a validated typed object:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { z } from 'zod'

const ReviewSchema = z.object({
  score: z.number(),
  summary: z.string(),
  issues: z.array(z.string())
})

const review = await ai.generateObject(ReviewSchema, 'Review this pull request...')
// review is typed as { score: number; summary: string; issues: string[] } | undefined
`})}),`
`,c.jsxs(t.p,{children:[`Use `,c.jsx(t.code,{children:`generateObjectResult(schema, prompt)`}),` when you also need `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`usage`}),`, raw `,c.jsx(t.code,{children:`text`}),`, or `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsx(t.h2,{id:`system-prompts-context-images--files`,children:`System Prompts, Context, Images & Files`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ai.getPrompt().set('You are a concise technical reviewer.')
ai.getContents().add('Module: src/auth.ts')

// Attach images (automatically compressed when \`compress: true\` or options are set)
ai.getImages().add({
  mime: 'image/png',
  url: 'https://example.com/ui-screenshot.png'
})

// Attach documents (PDF, CSV, Markdown, etc.)
ai.getFiles().add({
  mime: 'application/pdf',
  url: 'https://example.com/spec.pdf'
})

const reply = await ai.generate('Check visual alignment against the spec.', false)

// Clear accumulated context/attachments before reusing the same instance
ai.reset()
`})}),`
`,c.jsxs(t.h2,{id:`tool-calling-gettools`,children:[`Tool Calling (`,c.jsx(t.code,{children:`getTools`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { tool } from 'ai'
import { z } from 'zod'

ai.getTools().add('getWeather', tool({
  description: 'Get current weather for a city',
  inputSchema: z.object({ city: z.string() }),
  execute: async ({ city }) => ({ city, temperatureC: 28, condition: 'sunny' })
}))

const answer = await ai.generate('What is the weather in Ho Chi Minh City?', false)
`})}),`
`,c.jsxs(t.h2,{id:`cancellation-abortsignal`,children:[`Cancellation (`,c.jsx(t.code,{children:`AbortSignal`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const controller = new AbortController()
setTimeout(() => controller.abort(new Error('Cancelled by user')), 5000)

const result = await ai.generateResult('Long analysis...', false, controller.signal)
// result.status === 'aborted'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};