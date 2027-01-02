import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getInject - Safe Injected Value Access`}),`
`,c.jsx(t.h1,{id:`getinject`,children:c.jsx(t.code,{children:`getInject`})}),`
`,c.jsxs(t.p,{children:[`Utility function that safely reads an injected provide/inject value by its key or `,c.jsx(t.code,{children:`InjectionKey`}),` when a Vue injection context is available (`,c.jsx(t.code,{children:`hasInjectionContext()`}),`). Preserves all falsy values (`,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`NaN`}),`) and treats only `,c.jsx(t.code,{children:`null`}),` and `,c.jsx(t.code,{children:`undefined`}),` as absent, returning the optional `,c.jsx(t.code,{children:`defaultValue`}),` fallback. When called outside an injection context, it returns `,c.jsx(t.code,{children:`defaultValue`}),` without logging console warnings.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: InjectionKey<T> | string`}),` — String key or typed `,c.jsx(t.code,{children:`InjectionKey<T>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: D | (() => D)`}),` — Optional fallback value or factory executed when the key is absent or when called outside context.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`InjectedValue<T, D>`}),` — Provided value, `,c.jsx(t.code,{children:`defaultValue`}),`, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type InjectionKey } from 'vue'
import { getInject } from '@dxtmisha/functional'

// 1. With string key and default value
const theme = getInject('theme', 'dark') // string

// 2. With default value factory
const config = getInject('config', () => ({ debug: false }))

// 3. With typed InjectionKey
interface UserService {
  name: string
}
const userKey: InjectionKey<UserService> = Symbol('user')
const user = getInject(userKey) // UserService | undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};