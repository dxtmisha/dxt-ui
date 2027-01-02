import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PluginCode - Исходный код обрабатываемого файла`}),`
`,c.jsx(t.h1,{id:`класс-plugincode`,children:`Класс PluginCode`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PluginCode`}),` оборачивает `,c.jsx(t.strong,{children:`исходный код одного файла`}),` в Vite-плагине: хранит исходный и изменённый текст и даёт цепочку правок.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginCode(id, code)`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверки`,children:`Проверки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVue / isScss / isCss(): boolean`}),` — тип файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModified(): boolean`}),` — отличается ли код от исходного.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(pattern: string | RegExp, flags?: string): boolean`}),` — ищет в коде.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`чтение-и-правка`,children:`Чтение и правка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get() / getCode() / getId(): string`}),` — изменённый код, исходный код, id файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code): this`}),` — заменяет изменённый код.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addStart(code) / addStartIfNone(code, pattern?)`}),` — добавляет код в начало.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addAfterScript(code): this`}),` — добавляет после `,c.jsx(t.code,{children:`<script setup>`}),`, а при его отсутствии — в начало.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replace(pattern, replacement): this`}),` — заменяет фрагменты.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginCode } from '@dxtmisha/constructor'

const code = new PluginCode('/src/App.vue', '<script setup>\\n<\/script>')

code.addAfterScript("import { ref } from 'vue'")
code.isModified() // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};