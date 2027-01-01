import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/replaceCurrencySymbol - Единые символы валют`}),`
`,c.jsx(n.h1,{id:`replacecurrencysymbol`,children:c.jsx(n.code,{children:`replaceCurrencySymbol`})}),`
`,c.jsxs(n.p,{children:[`Заменяет символы валют в отформатированной строке, чтобы результат `,c.jsx(n.code,{children:`Intl`}),` в браузере совпадал с серверным. Правила замены берутся из `,c.jsx(n.code,{children:`currencySymbolList`}),` пакета `,c.jsx(n.code,{children:`@dxtmisha/media`}),`; часть из них действует только для определённых локалей.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string`}),` — отформатированная строка или символ валюты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`location?: string`}),` — локаль, например `,c.jsx(n.code,{children:`en-US`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — строка с заменёнными символами; пустая строка для пустого ввода.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceCurrencySymbol } from '@dxtmisha/functional-basic'

const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(10)

replaceCurrencySymbol(price, 'en-US')
replaceCurrencySymbol(undefined) // ''
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};