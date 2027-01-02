import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiClaudeAgent - Оркестратор провайдера Claude Agent SDK`}),`
`,c.jsx(t.h1,{id:`класс-aiclaudeagent`,children:`Класс AiClaudeAgent`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiClaudeAgent`}),` интегрирует `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` с контрактом `,c.jsx(t.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4. Он лениво загружает опциональную зависимость SDK и поддерживает как `,c.jsx(t.code,{children:`doGenerate()`}),`, так и `,c.jsx(t.code,{children:`doStream()`}),` через асинхронный итератор `,c.jsx(t.code,{children:`query()`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая загрузка опционального SDK`}),` — динамически импортирует `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` при первом вызове, дедуплицирует параллельные импорты, проверяет экспорт `,c.jsx(t.code,{children:`query`}),` и отправляет ошибки в `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Недеструктивное слияние опций и безопасный `,c.jsx(t.code,{children:`env`})]}),` — объединяет базовые `,c.jsx(t.code,{children:`config.options.providerOptions.claudeAgent`}),` с параметрами конкретного вызова (пропуская `,c.jsx(t.code,{children:`undefined`}),`), безопасно объединяет словари `,c.jsx(t.code,{children:`env`}),` (блокируя `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) и передаёт `,c.jsx(t.code,{children:`apiKey`}),` исключительно через `,c.jsx(t.code,{children:`env.ANTHROPIC_API_KEY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Надёжная отмена и жизненный цикл потока`}),` — связывает `,c.jsx(t.code,{children:`abortSignal`}),` вызова и пользовательский `,c.jsx(t.code,{children:`abortController`}),` в единый `,c.jsx(t.code,{children:`AbortController`}),` для `,c.jsx(t.code,{children:`query()`}),`, немедленно прерывая сессию агента и закрывая `,c.jsx(t.code,{children:`AiStreamWriter`}),` при `,c.jsx(t.code,{children:`ReadableStream.cancel()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единая обработка ошибок и токенов`}),` — нормализует статистику токенов и кэша Anthropic через `,c.jsx(t.code,{children:`AiClaudeCliParser`}),` и маршрутизирует ошибки терминальных сообщений `,c.jsx(t.code,{children:`result`}),` в `,c.jsx(t.code,{children:`ErrorCenter`}),` в обоих режимах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прямая передача HTTP(S) ссылок`}),` — объявляет `,c.jsx(t.code,{children:`supportedUrls`}),` (`,c.jsx(t.code,{children:`/^https?:\\/\\//i`}),`) для прямой сериализации URL через `,c.jsx(t.code,{children:`AiCliPrompt`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiClaudeAgent(config?: AiConfigOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config?: AiConfigOptions`}),` — опциональная базовая конфигурация клиента (включая `,c.jsx(t.code,{children:`key`}),` и `,c.jsx(t.code,{children:`options.providerOptions.claudeAgent`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-менеджерам`,children:`Доступ к менеджерам`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParser(): AiClaudeCliParser`}),` — Лениво инициализирует и возвращает экземпляр `,c.jsx(t.code,{children:`AiClaudeCliParser`}),` для нормализации результатов и статистики токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiCliPrompt`}),` — Лениво инициализирует и возвращает сериализатор `,c.jsx(t.code,{children:`AiCliPrompt`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`создание-провайдера-и-модели`,children:`Создание провайдера и модели`}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Лениво импортирует `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` и возвращает вызываемую фабрику `,c.jsx(t.code,{children:`AiProviderFactory`}),` (`,c.jsx(t.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — функция-фабрика провайдера для `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgent({
  key: process.env.ANTHROPIC_API_KEY,
  options: {
    providerOptions: {
      claudeAgent: { cwd: '/workspace/app', permissionMode: 'acceptEdits' }
    }
  }
})

const factory = await agent.createFactory()
const model = factory('claude-sonnet-4-5')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Создаёт объект `,c.jsx(t.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4, привязанный к указанному идентификатору модели.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId?: string | null`}),` — опциональный идентификатор модели (при отсутствии, `,c.jsx(t.code,{children:`null`}),`, пустой или пробельной строке используется `,c.jsx(t.code,{children:`'default'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — экземпляр `,c.jsx(t.code,{children:`LanguageModel`}),` версии v4 с поддержкой `,c.jsx(t.code,{children:`doGenerate()`}),` и `,c.jsx(t.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

AiProviders.add('claude-agent', aiProviderClaudeAgent)

const ai = new AiSingle({
  provider: 'claude-agent',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5',
  options: {
    providerOptions: {
      claudeAgent: {
        cwd: process.cwd(),
        permissionMode: 'default',
        maxTurns: 5
      }
    }
  }
})

const reply = await ai.generate('Проверь структуру репозитория.', false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};