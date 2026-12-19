import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Functions/aiProviderAntigravity - Фабрика провайдера Google Antigravity CLI`}),`
`,c.jsx(n.h1,{id:`aiproviderantigravity`,children:c.jsx(n.code,{children:`aiProviderAntigravity`})}),`
`,c.jsxs(n.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsxs(n.strong,{children:[`Google Antigravity CLI (`,c.jsx(n.code,{children:`agy`}),`)`]}),`. Инициализирует `,c.jsx(n.code,{children:`AiAntigravityCLI`}),` с параметрами `,c.jsx(n.code,{children:`options?.options?.providerOptions`}),` и возвращает его фабрику провайдера `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Создаёт экземпляр `,c.jsx(n.code,{children:`new AiAntigravityCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Вызывает `,c.jsx(n.code,{children:`.createFactory()`}),`, возвращая вызываемую фабрику `,c.jsx(n.code,{children:`AiProviderFactory`}),`, работающую поверх локального процесса `,c.jsx(n.code,{children:`agy`}),` CLI.`]}),`
`,c.jsxs(n.li,{children:[`Совместима с `,c.jsx(n.code,{children:`AiConfig`}),` / `,c.jsx(n.code,{children:`AiSingle`}),` (как встроенный провайдер `,c.jsx(n.code,{children:`'antigravity'`}),` или кастомная фабрика) и не требует установки дополнительных SDK-пакетов или API-ключа.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiOptions`}),` — Дополнительные параметры генерации:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiAntigravityCliOptions`}),` — Настройки, передаваемые в `,c.jsx(n.code,{children:`AiAntigravityCLI`}),` (например, `,c.jsx(n.code,{children:`binary`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`timeout`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`extraArgs`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера Antigravity CLI.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderAntigravity } from '@dxtmisha/ai'

const factory = await aiProviderAntigravity({
  options: {
    providerOptions: {
      cwd: '/path/to/workspace',
      timeout: 60_000
    }
  }
})

const model = factory('gemini-2.5-pro')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};