import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiPrompt - Менеджер системного prompt`}),`
`,c.jsx(t.h1,{id:`класс-aiprompt`,children:`Класс AiPrompt`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiPrompt`}),` управляет накопленными системными инструкциями (prompt) для запросов `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`, `,c.jsx(t.code,{children:`toSystem`}),`). Он последовательно добавляет строки и формирует очищенную строку `,c.jsx(t.code,{children:`system`}),` (или `,c.jsx(t.code,{children:`undefined`}),`, если prompt пуст) для вызовов Vercel AI SDK.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поэтапная сборка prompt`}),` — метод `,c.jsx(t.code,{children:`add()`}),` добавляет каждую инструкцию с новой строки и возвращает `,c.jsx(t.code,{children:`this`}),` для цепочки вызовов.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Чистое форматирование `,c.jsx(t.code,{children:`system`})]}),` — `,c.jsx(t.code,{children:`toSystem()`}),` обрезает крайние пробелы и переносы строк и возвращает `,c.jsx(t.code,{children:`undefined`}),`, если текст отсутствует.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Повторное использование`}),` — `,c.jsx(t.code,{children:`reset()`}),` полностью очищает буфер для последующих запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нулевые зависимости и SSR-безопасность`}),` — чистый менеджер строк в памяти без браузерных глобалов и разделяемого состояния.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Возвращает сырую накопленную строку prompt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(prompt: string): this`}),` — Добавляет `,c.jsx(t.code,{children:"\\n${prompt}"}),` к накопленному буферу и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Очищает накопленный prompt (`,c.jsx(t.code,{children:`''`}),`) и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSystem(): string | undefined`}),` — Возвращает очищенную от пробелов строку prompt или `,c.jsx(t.code,{children:`undefined`}),`, если она пуста.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiPrompt } from '@dxtmisha/ai'

const prompt = new AiPrompt()

prompt
  .add('Вы — строгий ревьюер TypeScript.')
  .add('Отвечайте кратко.')

console.log(prompt.toSystem())
// 'Вы — строгий ревьюер TypeScript.\\nОтвечайте кратко.'

prompt.reset()
console.log(prompt.toSystem()) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};