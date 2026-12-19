import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/splice - Копирование и слияние свойств в объект`}),`
`,c.jsx(n.h1,{id:`splice`,children:c.jsx(n.code,{children:`splice`})}),`
`,c.jsxs(n.p,{children:[`Выполняет копирование и рекурсивное слияние собственных перечисляемых свойств из объекта замены в целевой объект. Поддерживает замену найденной по ключу или значению записи (`,c.jsx(n.code,{children:`indexStart`}),`) на месте с сохранением исходного порядка ключей и каскадного приоритета (свойства до точки `,c.jsx(n.code,{children:`indexStart`}),` перезаписываются свойствами из `,c.jsx(n.code,{children:`replacement`}),`, а свойства после `,c.jsx(n.code,{children:`indexStart`}),` накладываются поверх `,c.jsx(n.code,{children:`replacement`}),`, обладая наивысшим приоритетом).`]}),`
`,c.jsxs(n.p,{children:[`Включает встроенную защиту от `,c.jsx(n.strong,{children:`Prototype Pollution`}),` через `,c.jsx(n.code,{children:`forOwn`}),` (`,c.jsx(n.code,{children:`isPrototypeKey`}),`), автоматически блокируя небезопасные ключи (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание:`}),` Этот метод предназначен исключительно для обработки простых JSON-подобных объектов (таких как данные, полученные через API или файлы конфигураций); экземпляры встроенных классов (`,c.jsx(n.code,{children:`Date`}),`, `,c.jsx(n.code,{children:`RegExp`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) и функции не поддерживаются.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`array?: ObjectItem<I> | null`}),` — Целевой объект.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: ObjectItem<I> | I | null`}),` — Исходный объект со свойствами замены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`indexStart?: string | null`}),` — Ключ или значение свойства, начиная с которого выполняется замена.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<I = unknown>`}),` — Тип значения элементов.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ObjectItem<I>`}),` — Новый глубоко объединенный объект с примененными изменениями без мутации исходных структур.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { splice } from '@dxtmisha/functional-basic'

const target = { first: 1, middle: 2, last: 3 }
const replacement = { middleNew: 20 }

// Простое слияние без indexStart
console.log(splice(target, replacement))
// { first: 1, middle: 2, last: 3, middleNew: 20 }

// Замена записи на месте по ключу 'middle' с сохранением порядка полей
console.log(splice(target, replacement, 'middle'))
// { first: 1, middleNew: 20, last: 3 }

// Каскадный приоритет: свойства, объявленные после точки вставки, имеют приоритет над заменой
const base = {
  theme: 'light',
  anchor: '{link}',
  size: '14px' // Объявлено после точки anchor: наивысший приоритет
}
const injected = {
  theme: 'dark', // Перезаписывает base.theme (до anchor)
  color: 'blue',
  size: '12px' // Перекрывается base.size (после anchor)
}

console.log(splice(base, injected, 'anchor'))
// { theme: 'dark', color: 'blue', size: '14px' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};