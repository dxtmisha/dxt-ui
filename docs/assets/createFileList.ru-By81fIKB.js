import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/createFileList - Создание объекта FileList`}),`
`,c.jsx(n.h1,{id:`createfilelist`,children:c.jsx(n.code,{children:`createFileList`})}),`
`,c.jsxs(n.p,{children:[`Создаёт браузерный объект `,c.jsx(n.code,{children:`FileList`}),` из одного `,c.jsx(n.code,{children:`File`}),`, массива экземпляров `,c.jsx(n.code,{children:`File`}),` или существующего `,c.jsx(n.code,{children:`FileList`}),` с помощью `,c.jsx(n.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита SSR и API`}),`: Возвращает `,c.jsx(n.code,{children:`undefined`}),` вне DOM-окружения, при `,c.jsx(n.code,{children:`value`}),`, равном `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`, либо при недоступности `,c.jsx(n.code,{children:`File`}),` / `,c.jsx(n.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Существующий `,c.jsx(n.code,{children:`FileList`})]}),`: Возвращает переданный `,c.jsx(n.code,{children:`FileList`}),` без изменений, если `,c.jsx(n.code,{children:`multiple`}),` равен `,c.jsx(n.code,{children:`true`}),` или `,c.jsx(n.code,{children:`value.length <= 1`}),`. Если `,c.jsx(n.code,{children:`multiple`}),` равен `,c.jsx(n.code,{children:`false`}),` и `,c.jsx(n.code,{children:`value.length > 1`}),`, создаёт новый `,c.jsx(n.code,{children:`FileList`}),` с первым файлом через `,c.jsx(n.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`File`}),` и `,c.jsx(n.code,{children:`readonly File[]`})]}),`: Отбирает валидные экземпляры `,c.jsx(n.code,{children:`File`}),`, ограничивает список первым элементом при `,c.jsx(n.code,{children:`multiple = false`}),`, добавляет файлы в `,c.jsx(n.code,{children:`DataTransfer`}),` и возвращает `,c.jsx(n.code,{children:`dataTransfer.files`}),`. Возвращает `,c.jsx(n.code,{children:`undefined`}),`, если валидных объектов `,c.jsx(n.code,{children:`File`}),` нет.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: File | readonly File[] | FileList | null`}),` — Входной файл, массив файлов или существующий `,c.jsx(n.code,{children:`FileList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: boolean`}),` — Разрешено ли несколько файлов (по умолчанию `,c.jsx(n.code,{children:`true`}),`). При `,c.jsx(n.code,{children:`false`}),` сохраняется только первый файл.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`FileList | undefined`}),` — Созданный или переданный `,c.jsx(n.code,{children:`FileList`}),`, либо `,c.jsx(n.code,{children:`undefined`}),` при недоступности API или отсутствии валидных файлов.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createFileList } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};