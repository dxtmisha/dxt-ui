import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiModel - Ленивый менеджер языковой модели`}),`
`,c.jsx(t.h1,{id:`класс-aimodel`,children:`Класс AiModel`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiModel`}),` управляет ленивой инициализацией, кэшированием, переключением и сбросом экземпляра `,c.jsx(t.code,{children:`LanguageModel`}),` Vercel AI SDK на основе `,c.jsx(t.code,{children:`AiProviders`}),`, `,c.jsx(t.code,{children:`AiConfig`}),` и `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая инициализация`}),` — загружает клиент провайдера только при первом вызове `,c.jsx(t.code,{children:`ensure()`}),` и записывает диагностическую информацию через `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Быстрое переключение модели`}),` — если обёртка провайдера возвращает фабрику (`,c.jsx(t.code,{children:`AiProviderFactory`}),`), вызов `,c.jsx(t.code,{children:`invalidate(false)`}),` синхронно переключает модель без пересоздания клиента провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от гонок и дублирования (Concurrency & Race Conditions)`}),` — дедуплицирует параллельные вызовы `,c.jsx(t.code,{children:`ensure()`}),` через `,c.jsx(t.code,{children:`initPromise`}),`, читает актуальный `,c.jsx(t.code,{children:`config.getModel()`}),` после загрузки провайдера и отслеживает счётчик сбросов (`,c.jsx(t.code,{children:`initVersion`}),`), исключая перезапись состояния устаревшими промисами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка фабрик и готовых моделей`}),` — прозрачно работает как с `,c.jsx(t.code,{children:`AiProviderFactory`}),`, так и с готовым экземпляром `,c.jsx(t.code,{children:`LanguageModel`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiModel(config: AiConfig, logger: AiLogger)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — менеджер конфигурации AI-клиента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger: AiLogger`}),` — диагностический логгер, связанный с той же конфигурацией.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): LanguageModel | undefined`}),` — Возвращает текущий инициализированный экземпляр `,c.jsx(t.code,{children:`LanguageModel`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ensure(): Promise<LanguageModel | undefined>`}),` — Лениво инициализирует и кэширует `,c.jsx(t.code,{children:`LanguageModel`}),` через `,c.jsx(t.code,{children:`AiProviders.resolve()`}),`, логируя метаданные при успехе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`invalidate(resetClient?: boolean): void`}),` — Полностью сбрасывает `,c.jsx(t.code,{children:`LanguageModel`}),` и кэшированную `,c.jsx(t.code,{children:`providerFactory`}),` при `,c.jsx(t.code,{children:`resetClient = true`}),`, иначе переключает модель через кэшированную фабрику по `,c.jsx(t.code,{children:`config.getModel()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger, AiModel, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const config = new AiConfig(
  { provider: 'openai', key: process.env.OPENAI_API_KEY, model: 'gpt-4o' },
  resetClient => aiModel.invalidate(resetClient)
)
const aiModel = new AiModel(config, new AiLogger(config))

const model = await aiModel.ensure()
config.setModel('gpt-4.1') // Переиспользует кэшированную фабрику провайдера
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};