import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Functions/convectorFontFamilies - Форматирование семейств шрифтов`}),`
`,c.jsx(t.h1,{id:`convectorfontfamilies`,children:c.jsx(t.code,{children:`convectorFontFamilies`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`convectorFontFamilies`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Функция преобразует необработанные строки семейств шрифтов в стандартные списки шрифтов CSS, добавляя системные резервные шрифты по умолчанию.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: PropertyItemInput`}),` — элемент свойства токена дизайна для преобразования.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`void`}),` — функция напрямую изменяет свойство `,c.jsx(t.code,{children:`value`}),` переданного объекта `,c.jsx(t.code,{children:`item`}),`.`]}),`
`,c.jsx(t.h2,{id:`принцип-работы`,children:`Принцип работы`}),`
`,c.jsxs(t.p,{children:[`Функция проверяет, является ли `,c.jsx(t.code,{children:`item.value`}),` строкой и не содержит ли она символов интерполяции в фигурных скобках `,c.jsx(t.code,{children:`{`}),` или `,c.jsx(t.code,{children:`}`}),`. Если оба условия выполняются, она оборачивает значение в одинарные кавычки и добавляет `,c.jsx(t.code,{children:`, sans-serif`}),` для обеспечения стандартного резервного поведения браузера.`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = { value: 'Inter' }
convectorFontFamilies(item)

console.log(item.value) // "'Inter', sans-serif"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};