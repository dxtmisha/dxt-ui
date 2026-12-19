import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/getInject - Safe Injected Value Access`}),`
`,c.jsx(n.h1,{id:`getinject`,children:c.jsx(n.code,{children:`getInject`})}),`
`,c.jsxs(n.p,{children:[`Utility function that safely reads an injected provide/inject value by its key or `,c.jsx(n.code,{children:`InjectionKey`}),` when a Vue injection context is available (`,c.jsx(n.code,{children:`hasInjectionContext()`}),`). Preserves all falsy values (`,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`NaN`}),`) and treats only `,c.jsx(n.code,{children:`null`}),` and `,c.jsx(n.code,{children:`undefined`}),` as absent, returning the optional `,c.jsx(n.code,{children:`defaultValue`}),` fallback. When called outside an injection context, it returns `,c.jsx(n.code,{children:`defaultValue`}),` without logging console warnings.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: InjectionKey<T> | string`}),` — String key or typed `,c.jsx(n.code,{children:`InjectionKey<T>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D | (() => D)`}),` — Optional fallback value or factory executed when the key is absent or when called outside context.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`InjectedValue<T, D>`}),` — Provided value, `,c.jsx(n.code,{children:`defaultValue`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type InjectionKey } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};