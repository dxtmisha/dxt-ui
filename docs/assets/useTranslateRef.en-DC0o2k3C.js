import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useTranslateRef - Localization and translation`}),`
`,c.jsx(t.h1,{id:`usetranslateref`,children:c.jsx(t.code,{children:`useTranslateRef`})}),`
`,c.jsx(t.p,{children:`Composable for obtaining reactive translations based on keys or an array of keys. It automatically updates when the application language changes.`}),`
`,c.jsxs(t.p,{children:[`Stale ref updates are ignored after a language change. `,c.jsx(t.code,{children:`TranslateInstance`}),` also preserves the original language and location of each load: a late dictionary for the previous language cannot overwrite the current locale's cache, including for newly created hooks.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: T extends (string | string[])[]`}),` — an array of keys or key tuples for translation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateInstance?: TranslateInstance`}),` — custom `,c.jsx(t.code,{children:`TranslateInstance`}),` (defaults to `,c.jsx(t.code,{children:`Translate.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ShallowRef<TranslateList<T>>`}),` — a shallow reactive reference containing the translated texts.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useTranslateRef, t } from '@dxtmisha/functional'

// Basic usage
const translations = useTranslateRef(['home.title', 'home.description'])

// Using shorthand 't'
const labels = t(['button.save', 'button.cancel'])

// In template: <h1>{{ translations['home.title'] }}</h1>
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};