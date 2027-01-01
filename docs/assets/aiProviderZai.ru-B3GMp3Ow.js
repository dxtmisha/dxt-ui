import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderZai - Фабрика провайдера Z.ai`}),`
`,c.jsx(n.h1,{id:`aiproviderzai`,children:c.jsx(n.code,{children:`aiProviderZai`})}),`
`,c.jsxs(n.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsx(n.strong,{children:`Z.ai (GLM / Zhipu)`}),` через Chat Completions API из `,c.jsx(n.code,{children:`@ai-sdk/openai`}),`. Динамически импортирует `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` во время выполнения, настраивает `,c.jsx(n.code,{children:`createOpenAI`}),` с именем `,c.jsx(n.code,{children:`name: 'zai'`}),` и базовым URL Z.ai, изолирует чтение ключа переменными `,c.jsx(n.code,{children:`ZAI_API_KEY`}),` и `,c.jsx(n.code,{children:`ZHIPU_API_KEY`}),` (без отката к `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`) и возвращает фабрику `,c.jsx(n.code,{children:`LanguageModel`}),`, маршрутизирующую вызовы через `,c.jsx(n.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Лениво загружает `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` с помощью динамического `,c.jsx(n.code,{children:`import()`}),`, оставляя пакет опциональной peer-зависимостью до момента фактического вызова.`]}),`
`,c.jsxs(n.li,{children:[`Извлекает `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),` и `,c.jsx(n.code,{children:`headers`}),` из `,c.jsx(n.code,{children:`options`}),` с помощью `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Инициализирует `,c.jsx(n.code,{children:`createOpenAI(...)`}),` с `,c.jsx(n.code,{children:`name: 'zai'`}),` и значением `,c.jsx(n.code,{children:`baseURL`}),` по умолчанию `,c.jsx(n.code,{children:`'https://api.z.ai/api/paas/v4'`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Использует `,c.jsx(n.code,{children:`options.key`}),`, если ключ передан; в противном случае передаёт SSR-безопасную ленивую функцию, которая читает и обрезает `,c.jsx(n.code,{children:`process.env.ZAI_API_KEY`}),` (с резервным чтением `,c.jsx(n.code,{children:`process.env.ZHIPU_API_KEY`}),`) и выбрасывает понятную ошибку при отсутствии ключа, полностью исключая случайную утечку `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Возвращает `,c.jsx(n.code,{children:`AiProviderFactory`}),`, делегирующую каждый `,c.jsx(n.code,{children:`modelId`}),` в `,c.jsx(n.code,{children:`provider.chat(modelId)`}),` (Chat Completions API).`]}),`
`,c.jsxs(n.li,{children:[`Если `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` не удаётся загрузить, регистрирует сбой через `,c.jsx(n.code,{children:`ErrorCenter`}),` и выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) с подсказкой по установке, сохраняя исходную ошибку в `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — API-ключ Z.ai (если не указан или пуст, используется `,c.jsx(n.code,{children:`ZAI_API_KEY`}),`, затем `,c.jsx(n.code,{children:`ZHIPU_API_KEY`}),`; при отсутствии всех выбрасывается ошибка).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Опциональный пользовательский базовый URL OpenAI-совместимого API Z.ai / Zhipu (по умолчанию `,c.jsx(n.code,{children:`'https://api.z.ai/api/paas/v4'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Опциональные пользовательские HTTP-заголовки.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера Z.ai.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderZai } from '@dxtmisha/ai'

// Явный ключ с базовым URL Z.ai по умолчанию
const factory = await aiProviderZai({
  key: process.env.ZAI_API_KEY
})

const mainModel = factory('glm-4.5')
const airModel = factory('glm-4.5-air')

// Или автоматическое чтение ZAI_API_KEY / ZHIPU_API_KEY из окружения
const envFactory = await aiProviderZai({
  baseURL: 'https://open.bigmodel.cn/api/paas/v4'
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};