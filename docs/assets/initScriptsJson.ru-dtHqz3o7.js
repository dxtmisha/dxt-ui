import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/initScriptsJson - Генерация скриптов гидратации`}),`
`,c.jsx(t.h1,{id:`initscriptsjson`,children:c.jsx(t.code,{children:`initScriptsJson`})}),`
`,c.jsxs(t.p,{children:[`Функция для генерации JSON-скриптов, необходимых для гидратации данных на стороне клиента. Она собирает текущее состояние из `,c.jsx(t.code,{children:`ServerStorage`}),` и данные гидратации `,c.jsx(t.code,{children:`Api`}),`, объединяя их в одну строку HTML-скриптов.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Строка со скриптами JSON (например, `,c.jsx(t.code,{children:`<script type="application/json">...<\/script>`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initScriptsJson } from '@dxtmisha/nitro-basic'

const hydrationScripts = initScriptsJson()
// Вставьте hydrationScripts в ваш HTML шаблон перед закрывающим тегом </body>
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};