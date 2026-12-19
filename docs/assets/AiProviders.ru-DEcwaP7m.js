import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiProviders - Реестр и кэш провайдеров (Static)`}),`
`,c.jsx(n.h1,{id:`класс-aiproviders`,children:`Класс AiProviders`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiProviders`}),` — это `,c.jsx(n.strong,{children:`статический реестр и кэш подключений`}),` для ленивых функций-обёрток AI-провайдеров (`,c.jsx(n.code,{children:`AiProviderWrapper`}),`), используемых с `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` и Vercel AI SDK. Он управляет регистрацией провайдеров, детерминированным кэшированием по параметрам подключения и автоматической очисткой кэша при обновлении или ошибке инициализации.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая регистрация провайдеров`}),` — хранит динамические импорты SDK (`,c.jsx(n.code,{children:`aiProviderOpenAi`}),`, `,c.jsx(n.code,{children:`aiProviderClaude`}),`, `,c.jsx(n.code,{children:`aiProviderGoogle`}),`, `,c.jsx(n.code,{children:`aiProviderAntigravity`}),` или пользовательские обёртки) без загрузки неиспользуемых пакетов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Детерминированный LRU-кэш подключений`}),` — кэширует до `,c.jsx(n.code,{children:`128`}),` промисов клиентов (LRU) по `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, рекурсивно отсортированным `,c.jsx(n.code,{children:`headers`}),` и `,c.jsx(n.code,{children:`options.providerOptions`}),` (корректно различая общие DAG-ссылки и циклы).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка при сбое`}),` — автоматически удаляет отклонённый промис из кэша, чтобы следующий вызов повторил инициализацию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статическая цепочка вызовов`}),` — методы `,c.jsx(n.code,{children:`add()`}),`, `,c.jsx(n.code,{children:`addList()`}),`, `,c.jsx(n.code,{children:`remove()`}),` и `,c.jsx(n.code,{children:`reset()`}),` возвращают `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`чтение-реестра`,children:`Чтение реестра`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.has(name: string): boolean`}),` — Проверяет, зарегистрирована ли обёртка провайдера под именем `,c.jsx(n.code,{children:`name`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.get(name: string): AiProviderWrapper | undefined`}),` — Возвращает зарегистрированную функцию-обёртку по имени `,c.jsx(n.code,{children:`name`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.getAll(): AiProviderMap`}),` — Возвращает поверхностную копию словаря всех зарегистрированных обёрток.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.getNames(): string[]`}),` — Возвращает массив имён всех зарегистрированных провайдеров.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`регистрация-и-жизненный-цикл`,children:`Регистрация и жизненный цикл`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.add(name: string, wrapper: AiProviderWrapper): typeof AiProviders`}),` — Добавляет или заменяет обёртку провайдера и очищает кэш для этого имени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.addList(wrappers: AiProviderMap): typeof AiProviders`}),` — Регистрирует сразу несколько обёрток из словаря.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.remove(name: string): typeof AiProviders`}),` — Удаляет обёртку провайдера и связанные записи кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.reset(): typeof AiProviders`}),` — Очищает все зарегистрированные обёртки и кэш экземпляров.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.resolve(config: AiConfigOptions): Promise<AiProviderClient | undefined>`}),` — Инициализирует и кэширует фабрику провайдера или `,c.jsx(n.code,{children:`LanguageModel`}),` для заданной конфигурации, возвращая `,c.jsx(n.code,{children:`undefined`}),`, если провайдер не зарегистрирован.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  antigravity: aiProviderAntigravity
})

const factory = await AiProviders.resolve({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};