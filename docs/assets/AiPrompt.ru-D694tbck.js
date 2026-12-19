import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiPrompt - Менеджер системного prompt`}),`
`,c.jsx(n.h1,{id:`класс-aiprompt`,children:`Класс AiPrompt`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiPrompt`}),` управляет накопленными системными инструкциями (prompt) для запросов `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`, `,c.jsx(n.code,{children:`toSystem`}),`). Он последовательно добавляет строки и формирует очищенную строку `,c.jsx(n.code,{children:`system`}),` (или `,c.jsx(n.code,{children:`undefined`}),`, если prompt пуст) для вызовов Vercel AI SDK.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поэтапная сборка prompt`}),` — метод `,c.jsx(n.code,{children:`add()`}),` добавляет каждую инструкцию с новой строки и возвращает `,c.jsx(n.code,{children:`this`}),` для цепочки вызовов.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Чистое форматирование `,c.jsx(n.code,{children:`system`})]}),` — `,c.jsx(n.code,{children:`toSystem()`}),` обрезает крайние пробелы и переносы строк и возвращает `,c.jsx(n.code,{children:`undefined`}),`, если текст отсутствует.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Повторное использование`}),` — `,c.jsx(n.code,{children:`reset()`}),` полностью очищает буфер для последующих запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нулевые зависимости и SSR-безопасность`}),` — чистый менеджер строк в памяти без браузерных глобалов и разделяемого состояния.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Возвращает сырую накопленную строку prompt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(prompt: string): this`}),` — Добавляет `,c.jsx(n.code,{children:"\\n${prompt}"}),` к накопленному буферу и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Очищает накопленный prompt (`,c.jsx(n.code,{children:`''`}),`) и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSystem(): string | undefined`}),` — Возвращает очищенную от пробелов строку prompt или `,c.jsx(n.code,{children:`undefined`}),`, если она пуста.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiPrompt } from '@dxtmisha/ai'

const prompt = new AiPrompt()

prompt
  .add('Вы — строгий ревьюер TypeScript.')
  .add('Отвечайте кратко.')

console.log(prompt.toSystem())
// 'Вы — строгий ревьюер TypeScript.\\nОтвечайте кратко.'

prompt.reset()
console.log(prompt.toSystem()) // undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};