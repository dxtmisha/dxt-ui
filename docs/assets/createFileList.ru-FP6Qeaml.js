import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/createFileList - Создание объекта FileList`}),`
`,c.jsx(t.h1,{id:`createfilelist`,children:c.jsx(t.code,{children:`createFileList`})}),`
`,c.jsxs(t.p,{children:[`Создаёт браузерный объект `,c.jsx(t.code,{children:`FileList`}),` из одного `,c.jsx(t.code,{children:`File`}),`, массива экземпляров `,c.jsx(t.code,{children:`File`}),` или существующего `,c.jsx(t.code,{children:`FileList`}),` с помощью `,c.jsx(t.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита SSR и API`}),`: Возвращает `,c.jsx(t.code,{children:`undefined`}),` вне DOM-окружения, при `,c.jsx(t.code,{children:`value`}),`, равном `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`, либо при недоступности `,c.jsx(t.code,{children:`File`}),` / `,c.jsx(t.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Существующий `,c.jsx(t.code,{children:`FileList`})]}),`: Возвращает переданный `,c.jsx(t.code,{children:`FileList`}),` без изменений, если `,c.jsx(t.code,{children:`multiple`}),` равен `,c.jsx(t.code,{children:`true`}),` или `,c.jsx(t.code,{children:`value.length <= 1`}),`. Если `,c.jsx(t.code,{children:`multiple`}),` равен `,c.jsx(t.code,{children:`false`}),` и `,c.jsx(t.code,{children:`value.length > 1`}),`, создаёт новый `,c.jsx(t.code,{children:`FileList`}),` с первым файлом через `,c.jsx(t.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`File`}),` и `,c.jsx(t.code,{children:`readonly File[]`})]}),`: Отбирает валидные экземпляры `,c.jsx(t.code,{children:`File`}),`, ограничивает список первым элементом при `,c.jsx(t.code,{children:`multiple = false`}),`, добавляет файлы в `,c.jsx(t.code,{children:`DataTransfer`}),` и возвращает `,c.jsx(t.code,{children:`dataTransfer.files`}),`. Возвращает `,c.jsx(t.code,{children:`undefined`}),`, если валидных объектов `,c.jsx(t.code,{children:`File`}),` нет.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: File | readonly File[] | FileList | null`}),` — Входной файл, массив файлов или существующий `,c.jsx(t.code,{children:`FileList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: boolean`}),` — Разрешено ли несколько файлов (по умолчанию `,c.jsx(t.code,{children:`true`}),`). При `,c.jsx(t.code,{children:`false`}),` сохраняется только первый файл.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`FileList | undefined`}),` — Созданный или переданный `,c.jsx(t.code,{children:`FileList`}),`, либо `,c.jsx(t.code,{children:`undefined`}),` при недоступности API или отсутствии валидных файлов.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createFileList } from '@dxtmisha/functional-basic'

const fileA = new File(['hello'], 'a.txt', { type: 'text/plain' })
const fileB = new File(['world'], 'b.txt', { type: 'text/plain' })

// Создание FileList из одного File
const singleList = createFileList(fileA)

// Создание FileList из нескольких файлов
const multiList = createFileList([fileA, fileB])

// Ограничение первым файлом (например, для <input type="file"> без multiple)
const limitedList = createFileList([fileA, fileB], false)

if (limitedList) {
  fileInput.files = limitedList
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};