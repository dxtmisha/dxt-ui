import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/toNumberByMax - Преобразование в число с ограничением максимума`}),`
`,c.jsx(t.h1,{id:`tonumberbymax`,children:c.jsx(t.code,{children:`toNumberByMax`})}),`
`,c.jsxs(t.p,{children:[`Преобразует входное значение в число и, если оно превышает указанный максимум, возвращает строку с символом `,c.jsx(t.code,{children:`+`}),` в конце. Опционально выполняет локализованное форматирование результата.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: NumberOrString | null`}),` — Входное значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: NumberOrString | null`}),` — Максимально допустимое значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formatting?: boolean`}),` — Флаг включения форматирования через `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language?: string`}),` — Код языка для форматирования (например, `,c.jsx(t.code,{children:`'ru-RU'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string | number`}),` — Отформатированная строка (например, `,c.jsx(t.code,{children:`'99+'`}),`) или число.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toNumberByMax } from '@dxtmisha/functional-basic'

console.log(toNumberByMax(150, 99)) // '99+'
console.log(toNumberByMax(50, 99)) // 50
console.log(toNumberByMax(1000, 500, true, 'ru-RU')) // '500+'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};