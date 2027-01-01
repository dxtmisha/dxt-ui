import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiProviders - Реестр и кэш провайдеров (Static)`}),`
`,c.jsx(t.h1,{id:`класс-aiproviders`,children:`Класс AiProviders`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiProviders`}),` — это `,c.jsx(t.strong,{children:`статический реестр и кэш подключений`}),` для ленивых функций-обёрток AI-провайдеров (`,c.jsx(t.code,{children:`AiProviderWrapper`}),`), используемых с `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` и Vercel AI SDK. Он управляет регистрацией провайдеров, детерминированным кэшированием по параметрам подключения и автоматической очисткой кэша при обновлении или ошибке инициализации.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая регистрация провайдеров`}),` — хранит динамические импорты SDK (`,c.jsx(t.code,{children:`aiProviderOpenAi`}),`, `,c.jsx(t.code,{children:`aiProviderClaude`}),`, `,c.jsx(t.code,{children:`aiProviderGoogle`}),`, `,c.jsx(t.code,{children:`aiProviderAntigravity`}),` или пользовательские обёртки) без загрузки неиспользуемых пакетов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Детерминированный LRU-кэш подключений`}),` — кэширует до `,c.jsx(t.code,{children:`128`}),` промисов клиентов (LRU) по `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, рекурсивно отсортированным `,c.jsx(t.code,{children:`headers`}),` и `,c.jsx(t.code,{children:`options.providerOptions`}),` (корректно различая общие DAG-ссылки и циклы).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка при сбое`}),` — автоматически удаляет отклонённый промис из кэша, чтобы следующий вызов повторил инициализацию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статическая цепочка вызовов`}),` — методы `,c.jsx(t.code,{children:`add()`}),`, `,c.jsx(t.code,{children:`addList()`}),`, `,c.jsx(t.code,{children:`remove()`}),` и `,c.jsx(t.code,{children:`reset()`}),` возвращают `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`чтение-реестра`,children:`Чтение реестра`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.has(name: string): boolean`}),` — Проверяет, зарегистрирована ли обёртка провайдера под именем `,c.jsx(t.code,{children:`name`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.get(name: string): AiProviderWrapper | undefined`}),` — Возвращает зарегистрированную функцию-обёртку по имени `,c.jsx(t.code,{children:`name`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.getAll(): AiProviderMap`}),` — Возвращает поверхностную копию словаря всех зарегистрированных обёрток.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.getNames(): string[]`}),` — Возвращает массив имён всех зарегистрированных провайдеров.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`регистрация-и-жизненный-цикл`,children:`Регистрация и жизненный цикл`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.add(name: string, wrapper: AiProviderWrapper): typeof AiProviders`}),` — Добавляет или заменяет обёртку провайдера и очищает кэш для этого имени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.addList(wrappers: AiProviderMap): typeof AiProviders`}),` — Регистрирует сразу несколько обёрток из словаря.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.remove(name: string): typeof AiProviders`}),` — Удаляет обёртку провайдера и связанные записи кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.reset(): typeof AiProviders`}),` — Очищает все зарегистрированные обёртки и кэш экземпляров.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.resolve(config: AiConfigOptions): Promise<AiProviderClient | undefined>`}),` — Инициализирует и кэширует фабрику провайдера или `,c.jsx(t.code,{children:`LanguageModel`}),` для заданной конфигурации, возвращая `,c.jsx(t.code,{children:`undefined`}),`, если провайдер не зарегистрирован.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  antigravity: aiProviderAntigravity
})

const factory = await AiProviders.resolve({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};