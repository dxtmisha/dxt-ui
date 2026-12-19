import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Functions/convectorTypography - Форматирование значений типографики`}),`
`,c.jsx(n.h1,{id:`convectortypography`,children:c.jsx(n.code,{children:`convectorTypography`})}),`
`,c.jsx(n.p,{children:`Функция нормализует токены дизайна типографики, преобразуя простые строковые значения в стандартные базовые конфигурации шрифтов.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — элемент свойства токена дизайна для преобразования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`}),` — функция напрямую изменяет свойство `,c.jsx(n.code,{children:`value`}),` переданного объекта `,c.jsx(n.code,{children:`item`}),`.`]}),`
`,c.jsx(n.h2,{id:`принцип-работы`,children:`Принцип работы`}),`
`,c.jsxs(n.p,{children:[`Функция проверяет, является ли `,c.jsx(n.code,{children:`item.value`}),` строкой. Если да, она оборачивает строку в объект с ключом `,c.jsx(n.code,{children:`basic`}),` для обеспечения совместимости со сложными адаптивными структурами типографики: `,c.jsx(n.code,{children:`{ basic: item.value }`}),`.`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { convectorTypography } from '@dxtmisha/scripts'

const item = { value: '16px/1.5 Inter' }
convectorTypography(item)

console.log(item.value) // { basic: "16px/1.5 Inter" }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};