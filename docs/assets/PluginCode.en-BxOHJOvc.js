import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PluginCode - Source code of a processed file`}),`
`,c.jsx(n.h1,{id:`plugincode-class`,children:`PluginCode Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PluginCode`}),` class wraps the `,c.jsx(n.strong,{children:`source code of one file`}),` in the Vite plugin: it keeps the original and the modified text and offers chainable edits.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new PluginCode(id, code)`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`checks`,children:`Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVue / isScss / isCss(): boolean`}),` — file type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModified(): boolean`}),` — whether the code differs from the original.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(pattern: string | RegExp, flags?: string): boolean`}),` — searches the code.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`reading-and-editing`,children:`Reading and editing`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get() / getCode() / getId(): string`}),` — modified code, original code, file id.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code): this`}),` — replaces the modified code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addStart(code) / addStartIfNone(code, pattern?)`}),` — adds code at the beginning.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addAfterScript(code): this`}),` — adds after `,c.jsx(n.code,{children:`<script setup>`}),`, or at the beginning when there is none.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replace(pattern, replacement): this`}),` — replaces fragments.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PluginCode } from '@dxtmisha/constructor'

const code = new PluginCode('/src/App.vue', '<script setup>\\n<\/script>')

code.addAfterScript("import { ref } from 'vue'")
code.isModified() // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};