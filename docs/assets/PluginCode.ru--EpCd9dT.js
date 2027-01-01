import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PluginCode - Исходный код обрабатываемого файла`}),`
`,c.jsx(n.h1,{id:`класс-plugincode`,children:`Класс PluginCode`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PluginCode`}),` оборачивает `,c.jsx(n.strong,{children:`исходный код одного файла`}),` в Vite-плагине: хранит исходный и изменённый текст и даёт цепочку правок.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new PluginCode(id, code)`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверки`,children:`Проверки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVue / isScss / isCss(): boolean`}),` — тип файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModified(): boolean`}),` — отличается ли код от исходного.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(pattern: string | RegExp, flags?: string): boolean`}),` — ищет в коде.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`чтение-и-правка`,children:`Чтение и правка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get() / getCode() / getId(): string`}),` — изменённый код, исходный код, id файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code): this`}),` — заменяет изменённый код.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addStart(code) / addStartIfNone(code, pattern?)`}),` — добавляет код в начало.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addAfterScript(code): this`}),` — добавляет после `,c.jsx(n.code,{children:`<script setup>`}),`, а при его отсутствии — в начало.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replace(pattern, replacement): this`}),` — заменяет фрагменты.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PluginCode } from '@dxtmisha/constructor'

const code = new PluginCode('/src/App.vue', '<script setup>\\n<\/script>')

code.addAfterScript("import { ref } from 'vue'")
code.isModified() // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};