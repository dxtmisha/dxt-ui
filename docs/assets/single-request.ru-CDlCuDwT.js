import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/2. Одиночный запрос (Ai)`}),`
`,c.jsxs(t.h1,{id:`одиночный-запрос-aisingle`,children:[`Одиночный запрос (`,c.jsx(t.code,{children:`AiSingle`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Используйте класс `,c.jsx(t.code,{children:`AiSingle`}),` для разовых запросов без истории диалога: генерации текста, потокового вывода, структурированного JSON по схеме, мультимодального анализа (изображения/файлы) и вызова инструментов (tools).`]}),`
`,c.jsx(t.h2,{id:`базовая-генерация-текста`,children:`Базовая генерация текста`}),`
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

const text = await ai.generate('Объясни дженерики TypeScript в двух предложениях.', false)
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`По умолчанию `,c.jsx(t.code,{children:`generate(prompt, exitOnError = true)`}),` завершает процесс Node.js при неустранимой ошибке (удобно для CLI-скриптов). В веб-приложениях, на сервере и в библиотеках передавайте `,c.jsx(t.code,{children:`false`}),` вторым аргументом либо используйте `,c.jsx(t.code,{children:`generateResult()`}),`, который возвращает структурированный результат.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`полный-результат-и-токены-generateresult`,children:[`Полный результат и токены (`,c.jsx(t.code,{children:`generateResult`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Сделай краткую выжимку этого текста.', false)

if (result.status === 'success') {
  console.log(result.text)
  console.log(result.usage)        // { inputTokens, outputTokens, totalTokens, ... }
  console.log(result.finishReason) // 'stop' | 'length' | 'tool-calls' | ...
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsxs(t.h2,{id:`потоковый-вывод-generatestream-и-generatefullstream`,children:[`Потоковый вывод (`,c.jsx(t.code,{children:`generateStream`}),` и `,c.jsx(t.code,{children:`generateFullStream`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Потоковое чтение текстовых чанков через `,c.jsx(t.code,{children:`generateStream()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('Напиши хокку о TypeScript.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsxs(t.p,{children:[`Потоковое чтение типизированных событий (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`) через `,c.jsx(t.code,{children:`generateFullStream()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Реши 17 * 24 по шагам.')) {
  if (event.type === 'reasoning') {
    console.log('[размышление]', event.text)
  } else if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'finish') {
    console.log('\\nГотово:', event.result.usage)
  }
}
`})}),`
`,c.jsxs(t.h2,{id:`структурированный-json-generateobject`,children:[`Структурированный JSON (`,c.jsx(t.code,{children:`generateObject`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Передайте схему `,c.jsx(t.strong,{children:`Zod`}),`, `,c.jsx(t.strong,{children:`Standard Schema`}),`, `,c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`Schema`}),` Vercel AI SDK`]}),` или сырой `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`JSONSchema7`})}),`, чтобы получить валидированный типизированный объект:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { z } from 'zod'

const ReviewSchema = z.object({
  score: z.number(),
  summary: z.string(),
  issues: z.array(z.string())
})

const review = await ai.generateObject(ReviewSchema, 'Проверь этот pull request...')
// review имеет тип { score: number; summary: string; issues: string[] } | undefined
`})}),`
`,c.jsxs(t.p,{children:[`Если помимо объекта нужны `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`usage`}),`, сырой `,c.jsx(t.code,{children:`text`}),` или `,c.jsx(t.code,{children:`error`}),`, используйте `,c.jsx(t.code,{children:`generateObjectResult(schema, prompt)`}),`.`]}),`
`,c.jsx(t.h2,{id:`системный-промпт-контекст-изображения-и-файлы`,children:`Системный промпт, контекст, изображения и файлы`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ai.getPrompt().set('Ты лаконичный технический ревьюер.')
ai.getContents().add('Модуль: src/auth.ts')

// Изображения (автоматически сжимаются при \`compress: true\` или переданных настройках)
ai.getImages().add({
  mime: 'image/png',
  url: 'https://example.com/ui-screenshot.png'
})

// Документы (PDF, CSV, Markdown и т.д.)
ai.getFiles().add({
  mime: 'application/pdf',
  url: 'https://example.com/spec.pdf'
})

const reply = await ai.generate('Проверь вёрстку на соответствие спецификации.', false)

// Очистите накопленный контекст и вложения перед повторным использованием экземпляра
ai.reset()
`})}),`
`,c.jsxs(t.h2,{id:`вызов-инструментов-gettools`,children:[`Вызов инструментов (`,c.jsx(t.code,{children:`getTools`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { tool } from 'ai'
import { z } from 'zod'

ai.getTools().add('getWeather', tool({
  description: 'Получить текущую погоду для города',
  inputSchema: z.object({ city: z.string() }),
  execute: async ({ city }) => ({ city, temperatureC: 28, condition: 'sunny' })
}))

const answer = await ai.generate('Какая сейчас погода в Хошимине?', false)
`})}),`
`,c.jsxs(t.h2,{id:`отмена-запроса-abortsignal`,children:[`Отмена запроса (`,c.jsx(t.code,{children:`AbortSignal`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const controller = new AbortController()
setTimeout(() => controller.abort(new Error('Отменено пользователем')), 5000)

const result = await ai.generateResult('Длинный анализ...', false, controller.signal)
// result.status === 'aborted'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};