import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/writeClipboardData - Запись текста в буфер обмена`}),`
`,c.jsx(t.h1,{id:`writeclipboarddata`,children:c.jsx(t.code,{children:`writeClipboardData`})}),`
`,c.jsxs(t.p,{children:[`Записывает текстовую строку в буфер обмена пользователя в DOM-окружении. Использует современный API `,c.jsx(t.code,{children:`navigator.clipboard.writeText(text)`}),`, а в случае ошибки переключается на резервный метод со скрытым временным элементом `,c.jsx(t.code,{children:`<textarea>`}),` и `,c.jsx(t.code,{children:`document.execCommand('copy')`}),`, передавая ошибку в `,c.jsx(t.code,{children:`ErrorCenter`}),` (группа `,c.jsx(t.code,{children:`'clipboard'`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — Текст для записи.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если текст записан в буфер обмена (любым из способов); `,c.jsx(t.code,{children:`false`}),`, если оба способа не сработали или код выполняется вне браузера. При ошибке буфера обмена промис не отклоняется.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { writeClipboardData } from '@dxtmisha/functional-basic'

await writeClipboardData('Скопированный текст')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};