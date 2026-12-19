import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Functions/convectorFontFamilies - Форматирование семейств шрифтов`}),`
`,c.jsx(n.h1,{id:`convectorfontfamilies`,children:c.jsx(n.code,{children:`convectorFontFamilies`})}),`
`,c.jsx(n.p,{children:`Функция преобразует необработанные строки семейств шрифтов в стандартные списки шрифтов CSS, добавляя системные резервные шрифты по умолчанию.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — элемент свойства токена дизайна для преобразования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`}),` — функция напрямую изменяет свойство `,c.jsx(n.code,{children:`value`}),` переданного объекта `,c.jsx(n.code,{children:`item`}),`.`]}),`
`,c.jsx(n.h2,{id:`принцип-работы`,children:`Принцип работы`}),`
`,c.jsxs(n.p,{children:[`Функция проверяет, является ли `,c.jsx(n.code,{children:`item.value`}),` строкой и не содержит ли она символов интерполяции в фигурных скобках `,c.jsx(n.code,{children:`{`}),` или `,c.jsx(n.code,{children:`}`}),`. Если оба условия выполняются, она оборачивает значение в одинарные кавычки и добавляет `,c.jsx(n.code,{children:`, sans-serif`}),` для обеспечения стандартного резервного поведения браузера.`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { convectorFontFamilies } from '@dxtmisha/scripts'

const item = { value: 'Inter' }
convectorFontFamilies(item)

console.log(item.value) // "'Inter', sans-serif"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};