import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/TextIncludeInstance - Request-Isolated Text Registry`}),`
`,c.jsx(n.h1,{id:`textincludeinstance-class`,children:`TextIncludeInstance Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`TextIncludeInstance`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` provides a request-isolated reactive registry (`,c.jsx(n.code,{children:`shallowRef<TextList>`}),`) of default component UI texts, used under the hood by `,c.jsx(n.code,{children:`TextInclude`}),` via `,c.jsx(n.code,{children:`ServerStorage`}),` to prevent cross-request SSR translation leaks.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Request-Isolated Reactive Registry`}),` — stores all 44 default component labels inside a `,c.jsx(n.code,{children:`shallowRef<TextList>`}),`, enabling safe per-request localization in SSR environments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Function Resolvers`}),` — evaluates both static strings and `,c.jsx(n.code,{children:`() => string`}),` resolver callbacks via `,c.jsx(n.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Non-Destructive Overrides`}),` — `,c.jsx(n.code,{children:`initText()`}),` merges partial overrides through `,c.jsx(n.code,{children:`getObjectNoUndefined`}),`, ignoring `,c.jsx(n.code,{children:`undefined`}),` values and filtering prototype pollution keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Own-Property Lookup Safety`}),` — `,c.jsx(n.code,{children:`getGlobalText()`}),` validates keys via `,c.jsx(n.code,{children:`hasKey()`}),`, preventing inherited `,c.jsx(n.code,{children:`Object.prototype`}),` properties from leaking or executing.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`reading--updating-texts`,children:`Reading & Updating Texts`}),`
`,c.jsx(n.h4,{id:`getglobaltext`,children:c.jsx(n.code,{children:`getGlobalText`})}),`
`,c.jsxs(n.p,{children:[`Resolves a text value from the instance's registry by its `,c.jsx(n.code,{children:`TextIndex`}),` key, executing function resolvers dynamically.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: TextIndex`}),` — Text key (e.g. `,c.jsx(n.code,{children:`'cancel'`}),`, `,c.jsx(n.code,{children:`'loading'`}),`, `,c.jsx(n.code,{children:`'search'`}),`, or a custom key).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Resolved text string, or `,c.jsx(n.code,{children:`undefined`}),` if missing or empty.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TextIncludeInstance } from '@dxtmisha/constructor'

const registry = new TextIncludeInstance()
const cancelLabel = registry.getGlobalText('cancel') // 'Cancel'
`})}),`
`,c.jsx(n.h4,{id:`inittext`,children:c.jsx(n.code,{children:`initText`})}),`
`,c.jsxs(n.p,{children:[`Merges partial text overrides into `,c.jsx(n.code,{children:`list.value`}),` non-destructively (preserving untouched defaults and ignoring `,c.jsx(n.code,{children:`undefined`}),` entries).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`texts?: Readonly<Partial<TextList>>`}),` — Partial dictionary of static strings or `,c.jsx(n.code,{children:`() => string`}),` callbacks.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`registry.initText({
  cancel: 'Abort',
  loading: () => 'Loading data...'
})
`})}),`
`,c.jsx(n.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly list: ShallowRef<TextList>`}),` — Reactive shallow reference holding the current text dictionary.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`textvalue`,children:`TextValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | (() => string) | undefined`}),` — Static text string or dynamic getter function.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`textlist`,children:`TextList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<TextIndex, TextValue>`}),` — Dictionary mapping standard `,c.jsx(n.code,{children:`TextIndex`}),` keys (and custom string keys) to `,c.jsx(n.code,{children:`TextValue`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};