import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/initScriptsJson - Генерация скриптов гидратации`}),`
`,c.jsx(r.h1,{id:`initscriptsjson`,children:c.jsx(r.code,{children:`initScriptsJson`})}),`
`,c.jsxs(r.p,{children:[`Функция для генерации JSON-скриптов, необходимых для гидратации данных на стороне клиента. Она собирает текущее состояние из `,c.jsx(r.code,{children:`ServerStorage`}),` и данные гидратации `,c.jsx(r.code,{children:`Api`}),`, объединяя их в одну строку HTML-скриптов.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`string`}),` — Строка со скриптами JSON (например, `,c.jsx(r.code,{children:`<script type="application/json">...<\/script>`}),`).`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initScriptsJson } from '@dxtmisha/nitro-basic'

const hydrationScripts = initScriptsJson()
// Вставьте hydrationScripts в ваш HTML шаблон перед закрывающим тегом </body>
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};