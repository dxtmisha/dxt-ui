import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiModel - Ленивый менеджер языковой модели`}),`
`,c.jsx(n.h1,{id:`класс-aimodel`,children:`Класс AiModel`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiModel`}),` управляет ленивой инициализацией, кэшированием, переключением и сбросом экземпляра `,c.jsx(n.code,{children:`LanguageModel`}),` Vercel AI SDK на основе `,c.jsx(n.code,{children:`AiProviders`}),`, `,c.jsx(n.code,{children:`AiConfig`}),` и `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая инициализация`}),` — загружает клиент провайдера только при первом вызове `,c.jsx(n.code,{children:`ensure()`}),` и записывает диагностическую информацию через `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Быстрое переключение модели`}),` — если обёртка провайдера возвращает фабрику (`,c.jsx(n.code,{children:`AiProviderFactory`}),`), вызов `,c.jsx(n.code,{children:`invalidate(false)`}),` синхронно переключает модель без пересоздания клиента провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от гонок и дублирования (Concurrency & Race Conditions)`}),` — дедуплицирует параллельные вызовы `,c.jsx(n.code,{children:`ensure()`}),` через `,c.jsx(n.code,{children:`initPromise`}),`, читает актуальный `,c.jsx(n.code,{children:`config.getModel()`}),` после загрузки провайдера и отслеживает счётчик сбросов (`,c.jsx(n.code,{children:`initVersion`}),`), исключая перезапись состояния устаревшими промисами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка фабрик и готовых моделей`}),` — прозрачно работает как с `,c.jsx(n.code,{children:`AiProviderFactory`}),`, так и с готовым экземпляром `,c.jsx(n.code,{children:`LanguageModel`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiModel(config: AiConfig, logger: AiLogger)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — менеджер конфигурации AI-клиента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger: AiLogger`}),` — диагностический логгер, связанный с той же конфигурацией.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): LanguageModel | undefined`}),` — Возвращает текущий инициализированный экземпляр `,c.jsx(n.code,{children:`LanguageModel`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ensure(): Promise<LanguageModel | undefined>`}),` — Лениво инициализирует и кэширует `,c.jsx(n.code,{children:`LanguageModel`}),` через `,c.jsx(n.code,{children:`AiProviders.resolve()`}),`, логируя метаданные при успехе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`invalidate(resetClient?: boolean): void`}),` — Полностью сбрасывает `,c.jsx(n.code,{children:`LanguageModel`}),` и кэшированную `,c.jsx(n.code,{children:`providerFactory`}),` при `,c.jsx(n.code,{children:`resetClient = true`}),`, иначе переключает модель через кэшированную фабрику по `,c.jsx(n.code,{children:`config.getModel()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger, AiModel, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const config = new AiConfig(
  { provider: 'openai', key: process.env.OPENAI_API_KEY, model: 'gpt-4o' },
  resetClient => aiModel.invalidate(resetClient)
)
const aiModel = new AiModel(config, new AiLogger(config))

const model = await aiModel.ensure()
config.setModel('gpt-4.1') // Переиспользует кэшированную фабрику провайдера
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};