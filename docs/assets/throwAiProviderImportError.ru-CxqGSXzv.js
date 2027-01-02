import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/throwAiProviderImportError - Ошибка отсутствующего SDK провайдера`}),`
`,c.jsx(t.h1,{id:`throwaiproviderimporterror`,children:c.jsx(t.code,{children:`throwAiProviderImportError`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует неудачный импорт SDK провайдера через `,c.jsx(t.code,{children:`ErrorCenter`}),` и выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError`}),` с подсказкой по установке. Обёртки облачных провайдеров вызывают её, когда их опциональную peer-зависимость не удаётся загрузить.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Регистрирует причину с `,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),` и сообщением с именем пакета, который нужно установить.`]}),`
`,c.jsxs(t.li,{children:[`Сохраняет исходную ошибку импорта в `,c.jsx(t.code,{children:`details`}),` и `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Повторно выбрасывает входящий `,c.jsx(t.code,{children:`ErrorCenterError`}),` без изменений и без повторной регистрации.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageName: string`}),` — Имя пакета SDK, который не удалось загрузить.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error: unknown`}),` — Исходная ошибка импорта.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`never`}),` — Функция всегда выбрасывает ошибку.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { throwAiProviderImportError } from '@dxtmisha/ai'

try {
  await import('@ai-sdk/openai')
} catch (error) {
  throwAiProviderImportError('@ai-sdk/openai', error)
  // ErrorCenterError: Failed to load "@ai-sdk/openai". Make sure it is installed: npm install @ai-sdk/openai
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};