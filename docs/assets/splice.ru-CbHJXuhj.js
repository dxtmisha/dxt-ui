import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/splice - Копирование и слияние свойств в объект`}),`
`,c.jsx(t.h1,{id:`splice`,children:c.jsx(t.code,{children:`splice`})}),`
`,c.jsxs(t.p,{children:[`Выполняет копирование и рекурсивное слияние собственных перечисляемых свойств из объекта замены в целевой объект. Поддерживает замену найденной по ключу или значению записи (`,c.jsx(t.code,{children:`indexStart`}),`) на месте с сохранением исходного порядка ключей и каскадного приоритета (свойства до точки `,c.jsx(t.code,{children:`indexStart`}),` перезаписываются свойствами из `,c.jsx(t.code,{children:`replacement`}),`, а свойства после `,c.jsx(t.code,{children:`indexStart`}),` накладываются поверх `,c.jsx(t.code,{children:`replacement`}),`, обладая наивысшим приоритетом).`]}),`
`,c.jsxs(t.p,{children:[`Включает встроенную защиту от `,c.jsx(t.strong,{children:`Prototype Pollution`}),` через `,c.jsx(t.code,{children:`forOwn`}),` (`,c.jsx(t.code,{children:`isPrototypeKey`}),`), автоматически блокируя небезопасные ключи (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внимание:`}),` Этот метод предназначен исключительно для обработки простых JSON-подобных объектов (таких как данные, полученные через API или файлы конфигураций); экземпляры встроенных классов (`,c.jsx(t.code,{children:`Date`}),`, `,c.jsx(t.code,{children:`RegExp`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) и функции не поддерживаются.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`array?: ObjectItem<I> | null`}),` — Целевой объект.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: ObjectItem<I> | I | null`}),` — Исходный объект со свойствами замены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`indexStart?: string | null`}),` — Ключ или значение свойства, начиная с которого выполняется замена.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<I = unknown>`}),` — Тип значения элементов.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ObjectItem<I>`}),` — Новый глубоко объединенный объект с примененными изменениями без мутации исходных структур.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { splice } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};