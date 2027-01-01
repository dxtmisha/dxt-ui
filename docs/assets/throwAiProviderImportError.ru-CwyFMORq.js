import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/throwAiProviderImportError - Ошибка отсутствующего SDK провайдера`}),`
`,c.jsx(n.h1,{id:`throwaiproviderimporterror`,children:c.jsx(n.code,{children:`throwAiProviderImportError`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует неудачный импорт SDK провайдера через `,c.jsx(n.code,{children:`ErrorCenter`}),` и выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError`}),` с подсказкой по установке. Обёртки облачных провайдеров вызывают её, когда их опциональную peer-зависимость не удаётся загрузить.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Регистрирует причину с `,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),` и сообщением с именем пакета, который нужно установить.`]}),`
`,c.jsxs(n.li,{children:[`Сохраняет исходную ошибку импорта в `,c.jsx(n.code,{children:`details`}),` и `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Повторно выбрасывает входящий `,c.jsx(n.code,{children:`ErrorCenterError`}),` без изменений и без повторной регистрации.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`packageName: string`}),` — Имя пакета SDK, который не удалось загрузить.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error: unknown`}),` — Исходная ошибка импорта.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`never`}),` — Функция всегда выбрасывает ошибку.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { throwAiProviderImportError } from '@dxtmisha/ai'

try {
  await import('@ai-sdk/openai')
} catch (error) {
  throwAiProviderImportError('@ai-sdk/openai', error)
  // ErrorCenterError: Failed to load "@ai-sdk/openai". Make sure it is installed: npm install @ai-sdk/openai
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};