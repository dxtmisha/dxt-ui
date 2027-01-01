import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/replaceCurrencySymbol - Единые символы валют`}),`
`,c.jsx(t.h1,{id:`replacecurrencysymbol`,children:c.jsx(t.code,{children:`replaceCurrencySymbol`})}),`
`,c.jsxs(t.p,{children:[`Заменяет символы валют в отформатированной строке, чтобы результат `,c.jsx(t.code,{children:`Intl`}),` в браузере совпадал с серверным. Правила замены берутся из `,c.jsx(t.code,{children:`currencySymbolList`}),` пакета `,c.jsx(t.code,{children:`@dxtmisha/media`}),`; часть из них действует только для определённых локалей.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — отформатированная строка или символ валюты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`location?: string`}),` — локаль, например `,c.jsx(t.code,{children:`en-US`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — строка с заменёнными символами; пустая строка для пустого ввода.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceCurrencySymbol } from '@dxtmisha/functional-basic'

const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(10)

replaceCurrencySymbol(price, 'en-US')
replaceCurrencySymbol(undefined) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};