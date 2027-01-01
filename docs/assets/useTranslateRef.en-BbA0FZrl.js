import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useTranslateRef - Localization and translation`}),`
`,c.jsx(n.h1,{id:`usetranslateref`,children:c.jsx(n.code,{children:`useTranslateRef`})}),`
`,c.jsx(n.p,{children:`Composable for obtaining reactive translations based on keys or an array of keys. It automatically updates when the application language changes.`}),`
`,c.jsxs(n.p,{children:[`Stale ref updates are ignored after a language change. `,c.jsx(n.code,{children:`TranslateInstance`}),` also preserves the original language and location of each load: a late dictionary for the previous language cannot overwrite the current locale's cache, including for newly created hooks.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: T extends (string | string[])[]`}),` — an array of keys or key tuples for translation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateInstance?: TranslateInstance`}),` — custom `,c.jsx(n.code,{children:`TranslateInstance`}),` (defaults to `,c.jsx(n.code,{children:`Translate.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ShallowRef<TranslateList<T>>`}),` — a shallow reactive reference containing the translated texts.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useTranslateRef, t } from '@dxtmisha/functional'

// Basic usage
const translations = useTranslateRef(['home.title', 'home.description'])

// Using shorthand 't'
const labels = t(['button.save', 'button.cancel'])

// In template: <h1>{{ translations['home.title'] }}</h1>
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};