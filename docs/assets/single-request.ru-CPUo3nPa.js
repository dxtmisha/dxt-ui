import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/2. Одиночный запрос (Ai)`}),`
`,c.jsxs(n.h1,{id:`одиночный-запрос-aisingle`,children:[`Одиночный запрос (`,c.jsx(n.code,{children:`AiSingle`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Используйте класс `,c.jsx(n.code,{children:`AiSingle`}),` для разовых запросов без истории диалога: генерации текста, потокового вывода, структурированного JSON по схеме, мультимодального анализа (изображения/файлы) и вызова инструментов (tools).`]}),`
`,c.jsx(n.h2,{id:`базовая-генерация-текста`,children:`Базовая генерация текста`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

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
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`По умолчанию `,c.jsx(n.code,{children:`generate(prompt, exitOnError = true)`}),` завершает процесс Node.js при неустранимой ошибке (удобно для CLI-скриптов). В веб-приложениях, на сервере и в библиотеках передавайте `,c.jsx(n.code,{children:`false`}),` вторым аргументом либо используйте `,c.jsx(n.code,{children:`generateResult()`}),`, который возвращает структурированный результат.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`полный-результат-и-токены-generateresult`,children:[`Полный результат и токены (`,c.jsx(n.code,{children:`generateResult`}),`)`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Сделай краткую выжимку этого текста.', false)

if (result.status === 'success') {
  console.log(result.text)
  console.log(result.usage)        // { inputTokens, outputTokens, totalTokens, ... }
  console.log(result.finishReason) // 'stop' | 'length' | 'tool-calls' | ...
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsxs(n.h2,{id:`потоковый-вывод-generatestream-и-generatefullstream`,children:[`Потоковый вывод (`,c.jsx(n.code,{children:`generateStream`}),` и `,c.jsx(n.code,{children:`generateFullStream`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Потоковое чтение текстовых чанков через `,c.jsx(n.code,{children:`generateStream()`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('Напиши хокку о TypeScript.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsxs(n.p,{children:[`Потоковое чтение типизированных событий (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`) через `,c.jsx(n.code,{children:`generateFullStream()`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Реши 17 * 24 по шагам.')) {
  if (event.type === 'reasoning') {
    console.log('[размышление]', event.text)
  } else if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'finish') {
    console.log('\\nГотово:', event.result.usage)
  }
}
`})}),`
`,c.jsxs(n.h2,{id:`структурированный-json-generateobject`,children:[`Структурированный JSON (`,c.jsx(n.code,{children:`generateObject`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Передайте схему `,c.jsx(n.strong,{children:`Zod`}),`, `,c.jsx(n.strong,{children:`Standard Schema`}),`, `,c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`Schema`}),` Vercel AI SDK`]}),` или сырой `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`JSONSchema7`})}),`, чтобы получить валидированный типизированный объект:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { z } from 'zod'

const ReviewSchema = z.object({
  score: z.number(),
  summary: z.string(),
  issues: z.array(z.string())
})

const review = await ai.generateObject(ReviewSchema, 'Проверь этот pull request...')
// review имеет тип { score: number; summary: string; issues: string[] } | undefined
`})}),`
`,c.jsxs(n.p,{children:[`Если помимо объекта нужны `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`usage`}),`, сырой `,c.jsx(n.code,{children:`text`}),` или `,c.jsx(n.code,{children:`error`}),`, используйте `,c.jsx(n.code,{children:`generateObjectResult(schema, prompt)`}),`.`]}),`
`,c.jsx(n.h2,{id:`системный-промпт-контекст-изображения-и-файлы`,children:`Системный промпт, контекст, изображения и файлы`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ai.getPrompt().set('Ты лаконичный технический ревьюер.')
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
`,c.jsxs(n.h2,{id:`вызов-инструментов-gettools`,children:[`Вызов инструментов (`,c.jsx(n.code,{children:`getTools`}),`)`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { tool } from 'ai'
import { z } from 'zod'

ai.getTools().add('getWeather', tool({
  description: 'Получить текущую погоду для города',
  inputSchema: z.object({ city: z.string() }),
  execute: async ({ city }) => ({ city, temperatureC: 28, condition: 'sunny' })
}))

const answer = await ai.generate('Какая сейчас погода в Хошимине?', false)
`})}),`
`,c.jsxs(n.h2,{id:`отмена-запроса-abortsignal`,children:[`Отмена запроса (`,c.jsx(n.code,{children:`AbortSignal`}),`)`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const controller = new AbortController()
setTimeout(() => controller.abort(new Error('Отменено пользователем')), 5000)

const result = await ai.generateResult('Длинный анализ...', false, controller.signal)
// result.status === 'aborted'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};