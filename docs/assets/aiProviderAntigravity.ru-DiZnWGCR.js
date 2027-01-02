import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderAntigravity - Фабрика провайдера Google Antigravity CLI`}),`
`,c.jsx(t.h1,{id:`aiproviderantigravity`,children:c.jsx(t.code,{children:`aiProviderAntigravity`})}),`
`,c.jsxs(t.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsxs(t.strong,{children:[`Google Antigravity CLI (`,c.jsx(t.code,{children:`agy`}),`)`]}),`. Инициализирует `,c.jsx(t.code,{children:`AiAntigravityCLI`}),` с параметрами `,c.jsx(t.code,{children:`options?.options?.providerOptions`}),` и возвращает его фабрику провайдера `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Создаёт экземпляр `,c.jsx(t.code,{children:`new AiAntigravityCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Вызывает `,c.jsx(t.code,{children:`.createFactory()`}),`, возвращая вызываемую фабрику `,c.jsx(t.code,{children:`AiProviderFactory`}),`, работающую поверх локального процесса `,c.jsx(t.code,{children:`agy`}),` CLI.`]}),`
`,c.jsxs(t.li,{children:[`Совместима с `,c.jsx(t.code,{children:`AiConfig`}),` / `,c.jsx(t.code,{children:`AiSingle`}),` (как встроенный провайдер `,c.jsx(t.code,{children:`'antigravity'`}),` или кастомная фабрика) и не требует установки дополнительных SDK-пакетов или API-ключа.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiOptions`}),` — Дополнительные параметры генерации:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiAntigravityCliOptions`}),` — Настройки, передаваемые в `,c.jsx(t.code,{children:`AiAntigravityCLI`}),` (например, `,c.jsx(t.code,{children:`binary`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`timeout`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`extraArgs`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера Antigravity CLI.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderAntigravity } from '@dxtmisha/ai'

const factory = await aiProviderAntigravity({
  options: {
    providerOptions: {
      cwd: '/path/to/workspace',
      timeout: 60_000
    }
  }
})

const model = factory('gemini-2.5-pro')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};