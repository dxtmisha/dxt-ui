import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginCode - Source code of a processed file`}),`
`,c.jsx(t.h1,{id:`plugincode-class`,children:`PluginCode Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PluginCode`}),` class wraps the `,c.jsx(t.strong,{children:`source code of one file`}),` in the Vite plugin: it keeps the original and the modified text and offers chainable edits.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new PluginCode(id, code)`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`checks`,children:`Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVue / isScss / isCss(): boolean`}),` — file type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModified(): boolean`}),` — whether the code differs from the original.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(pattern: string | RegExp, flags?: string): boolean`}),` — searches the code.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`reading-and-editing`,children:`Reading and editing`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get() / getCode() / getId(): string`}),` — modified code, original code, file id.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code): this`}),` — replaces the modified code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addStart(code) / addStartIfNone(code, pattern?)`}),` — adds code at the beginning.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addAfterScript(code): this`}),` — adds after `,c.jsx(t.code,{children:`<script setup>`}),`, or at the beginning when there is none.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replace(pattern, replacement): this`}),` — replaces fragments.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PluginCode } from '@dxtmisha/constructor'

const code = new PluginCode('/src/App.vue', '<script setup>\\n<\/script>')

code.addAfterScript("import { ref } from 'vue'")
code.isModified() // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};