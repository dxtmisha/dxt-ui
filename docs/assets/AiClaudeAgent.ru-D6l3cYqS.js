import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiClaudeAgent - Оркестратор провайдера Claude Agent SDK`}),`
`,c.jsx(n.h1,{id:`класс-aiclaudeagent`,children:`Класс AiClaudeAgent`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiClaudeAgent`}),` интегрирует `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` с контрактом `,c.jsx(n.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4. Он лениво загружает опциональную зависимость SDK и поддерживает как `,c.jsx(n.code,{children:`doGenerate()`}),`, так и `,c.jsx(n.code,{children:`doStream()`}),` через асинхронный итератор `,c.jsx(n.code,{children:`query()`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая загрузка опционального SDK`}),` — динамически импортирует `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` при первом вызове, дедуплицирует параллельные импорты, проверяет экспорт `,c.jsx(n.code,{children:`query`}),` и отправляет ошибки в `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Недеструктивное слияние опций и безопасный `,c.jsx(n.code,{children:`env`})]}),` — объединяет базовые `,c.jsx(n.code,{children:`config.options.providerOptions.claudeAgent`}),` с параметрами конкретного вызова (пропуская `,c.jsx(n.code,{children:`undefined`}),`), безопасно объединяет словари `,c.jsx(n.code,{children:`env`}),` (блокируя `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) и передаёт `,c.jsx(n.code,{children:`apiKey`}),` исключительно через `,c.jsx(n.code,{children:`env.ANTHROPIC_API_KEY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Надёжная отмена и жизненный цикл потока`}),` — связывает `,c.jsx(n.code,{children:`abortSignal`}),` вызова и пользовательский `,c.jsx(n.code,{children:`abortController`}),` в единый `,c.jsx(n.code,{children:`AbortController`}),` для `,c.jsx(n.code,{children:`query()`}),`, немедленно прерывая сессию агента и закрывая `,c.jsx(n.code,{children:`AiStreamWriter`}),` при `,c.jsx(n.code,{children:`ReadableStream.cancel()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единая обработка ошибок и токенов`}),` — нормализует статистику токенов и кэша Anthropic через `,c.jsx(n.code,{children:`AiClaudeCliParser`}),` и маршрутизирует ошибки терминальных сообщений `,c.jsx(n.code,{children:`result`}),` в `,c.jsx(n.code,{children:`ErrorCenter`}),` в обоих режимах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прямая передача HTTP(S) ссылок`}),` — объявляет `,c.jsx(n.code,{children:`supportedUrls`}),` (`,c.jsx(n.code,{children:`/^https?:\\/\\//i`}),`) для прямой сериализации URL через `,c.jsx(n.code,{children:`AiCliPrompt`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiClaudeAgent(config?: AiConfigOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config?: AiConfigOptions`}),` — опциональная базовая конфигурация клиента (включая `,c.jsx(n.code,{children:`key`}),` и `,c.jsx(n.code,{children:`options.providerOptions.claudeAgent`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-менеджерам`,children:`Доступ к менеджерам`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParser(): AiClaudeCliParser`}),` — Лениво инициализирует и возвращает экземпляр `,c.jsx(n.code,{children:`AiClaudeCliParser`}),` для нормализации результатов и статистики токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiCliPrompt`}),` — Лениво инициализирует и возвращает сериализатор `,c.jsx(n.code,{children:`AiCliPrompt`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`создание-провайдера-и-модели`,children:`Создание провайдера и модели`}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Лениво импортирует `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` и возвращает вызываемую фабрику `,c.jsx(n.code,{children:`AiProviderFactory`}),` (`,c.jsx(n.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — функция-фабрика провайдера для `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgent({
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
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Создаёт объект `,c.jsx(n.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4, привязанный к указанному идентификатору модели.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId?: string | null`}),` — опциональный идентификатор модели (при отсутствии, `,c.jsx(n.code,{children:`null`}),`, пустой или пробельной строке используется `,c.jsx(n.code,{children:`'default'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — экземпляр `,c.jsx(n.code,{children:`LanguageModel`}),` версии v4 с поддержкой `,c.jsx(n.code,{children:`doGenerate()`}),` и `,c.jsx(n.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};