import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Браузер и Web API/writeClipboardData - Запись текста в буфер обмена`}),`
`,c.jsx(n.h1,{id:`writeclipboarddata`,children:c.jsx(n.code,{children:`writeClipboardData`})}),`
`,c.jsxs(n.p,{children:[`Записывает текстовую строку в буфер обмена пользователя в DOM-окружении. Использует современный API `,c.jsx(n.code,{children:`navigator.clipboard.writeText(text)`}),`, а в случае ошибки переключается на резервный метод со скрытым временным элементом `,c.jsx(n.code,{children:`<textarea>`}),` и `,c.jsx(n.code,{children:`document.execCommand('copy')`}),`, передавая ошибку в `,c.jsx(n.code,{children:`ErrorCenter`}),` (группа `,c.jsx(n.code,{children:`'clipboard'`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — Текст для записи.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если текст записан в буфер обмена (любым из способов); `,c.jsx(n.code,{children:`false`}),`, если оба способа не сработали или код выполняется вне браузера. При ошибке буфера обмена промис не отклоняется.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { writeClipboardData } from '@dxtmisha/functional-basic'

await writeClipboardData('Скопированный текст')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};