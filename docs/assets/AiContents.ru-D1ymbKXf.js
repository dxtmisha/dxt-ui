import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiContents - Менеджер текстового содержимого`}),`
`,c.jsx(t.h1,{id:`класс-aicontents`,children:`Класс AiContents`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiContents`}),` управляет накопленными текстовыми блоками контекста для запросов `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`) и преобразует их в массив `,c.jsx(t.code,{children:`TextPart[]`}),` формата Vercel AI SDK для мультимодальных сообщений пользователя.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защитная иммутабельность`}),` — метод `,c.jsx(t.code,{children:`get()`}),` возвращает поверхностную копию внутреннего массива, исключая внешние мутации состояния.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с Vercel AI SDK`}),` — метод `,c.jsx(t.code,{children:`toParts()`}),` преобразует каждую накопленную строку в объект `,c.jsx(t.code,{children:`TextPart`}),` вида `,c.jsx(t.code,{children:`{ type: 'text', text }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочка вызовов`}),` — методы `,c.jsx(t.code,{children:`add()`}),` и `,c.jsx(t.code,{children:`reset()`}),` возвращают `,c.jsx(t.code,{children:`this`}),` для лаконичной последовательной записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфность`}),` — лёгкий менеджер в памяти без браузерных зависимостей и глобального состояния.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string[]`}),` — Возвращает поверхностную копию накопленного текстового содержимого.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(content: string): this`}),` — Добавляет строку содержимого в накопленный список и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Очищает всё накопленное текстовое содержимое и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toParts(): TextPart[]`}),` — Преобразует все накопленные строки в блоки `,c.jsx(t.code,{children:`TextPart[]`}),` Vercel AI SDK (`,c.jsx(t.code,{children:`{ type: 'text', text }`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiContents } from '@dxtmisha/ai'

const contents = new AiContents()

contents
  .add('Правила проекта: используйте строгий TypeScript.')
  .add('Целевой фреймворк: Vue 3.')

console.log(contents.get())
// ['Правила проекта: используйте строгий TypeScript.', 'Целевой фреймворк: Vue 3.']

console.log(contents.toParts())
// [
//   { type: 'text', text: 'Правила проекта: используйте строгий TypeScript.' },
//   { type: 'text', text: 'Целевой фреймворк: Vue 3.' }
// ]

contents.reset()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};