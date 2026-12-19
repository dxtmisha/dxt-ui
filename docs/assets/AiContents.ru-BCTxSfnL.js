import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiContents - Менеджер текстового содержимого`}),`
`,c.jsx(n.h1,{id:`класс-aicontents`,children:`Класс AiContents`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiContents`}),` управляет накопленными текстовыми блоками контекста для запросов `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`) и преобразует их в массив `,c.jsx(n.code,{children:`TextPart[]`}),` формата Vercel AI SDK для мультимодальных сообщений пользователя.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защитная иммутабельность`}),` — метод `,c.jsx(n.code,{children:`get()`}),` возвращает поверхностную копию внутреннего массива, исключая внешние мутации состояния.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с Vercel AI SDK`}),` — метод `,c.jsx(n.code,{children:`toParts()`}),` преобразует каждую накопленную строку в объект `,c.jsx(n.code,{children:`TextPart`}),` вида `,c.jsx(n.code,{children:`{ type: 'text', text }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочка вызовов`}),` — методы `,c.jsx(n.code,{children:`add()`}),` и `,c.jsx(n.code,{children:`reset()`}),` возвращают `,c.jsx(n.code,{children:`this`}),` для лаконичной последовательной записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфность`}),` — лёгкий менеджер в памяти без браузерных зависимостей и глобального состояния.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string[]`}),` — Возвращает поверхностную копию накопленного текстового содержимого.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(content: string): this`}),` — Добавляет строку содержимого в накопленный список и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Очищает всё накопленное текстовое содержимое и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toParts(): TextPart[]`}),` — Преобразует все накопленные строки в блоки `,c.jsx(n.code,{children:`TextPart[]`}),` Vercel AI SDK (`,c.jsx(n.code,{children:`{ type: 'text', text }`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiContents } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};