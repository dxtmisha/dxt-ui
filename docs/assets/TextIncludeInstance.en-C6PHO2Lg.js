import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/TextIncludeInstance - Request-Isolated Text Registry`}),`
`,c.jsx(t.h1,{id:`textincludeinstance-class`,children:`TextIncludeInstance Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`TextIncludeInstance`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` provides a request-isolated reactive registry (`,c.jsx(t.code,{children:`shallowRef<TextList>`}),`) of default component UI texts, used under the hood by `,c.jsx(t.code,{children:`TextInclude`}),` via `,c.jsx(t.code,{children:`ServerStorage`}),` to prevent cross-request SSR translation leaks.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Request-Isolated Reactive Registry`}),` — stores all 44 default component labels inside a `,c.jsx(t.code,{children:`shallowRef<TextList>`}),`, enabling safe per-request localization in SSR environments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Function Resolvers`}),` — evaluates both static strings and `,c.jsx(t.code,{children:`() => string`}),` resolver callbacks via `,c.jsx(t.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Non-Destructive Overrides`}),` — `,c.jsx(t.code,{children:`initText()`}),` merges partial overrides through `,c.jsx(t.code,{children:`getObjectNoUndefined`}),`, ignoring `,c.jsx(t.code,{children:`undefined`}),` values and filtering prototype pollution keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Own-Property Lookup Safety`}),` — `,c.jsx(t.code,{children:`getGlobalText()`}),` validates keys via `,c.jsx(t.code,{children:`hasKey()`}),`, preventing inherited `,c.jsx(t.code,{children:`Object.prototype`}),` properties from leaking or executing.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`reading--updating-texts`,children:`Reading & Updating Texts`}),`
`,c.jsx(t.h4,{id:`getglobaltext`,children:c.jsx(t.code,{children:`getGlobalText`})}),`
`,c.jsxs(t.p,{children:[`Resolves a text value from the instance's registry by its `,c.jsx(t.code,{children:`TextIndex`}),` key, executing function resolvers dynamically.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: TextIndex`}),` — Text key (e.g. `,c.jsx(t.code,{children:`'cancel'`}),`, `,c.jsx(t.code,{children:`'loading'`}),`, `,c.jsx(t.code,{children:`'search'`}),`, or a custom key).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Resolved text string, or `,c.jsx(t.code,{children:`undefined`}),` if missing or empty.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { TextIncludeInstance } from '@dxtmisha/constructor'

const registry = new TextIncludeInstance()
const cancelLabel = registry.getGlobalText('cancel') // 'Cancel'
`})}),`
`,c.jsx(t.h4,{id:`inittext`,children:c.jsx(t.code,{children:`initText`})}),`
`,c.jsxs(t.p,{children:[`Merges partial text overrides into `,c.jsx(t.code,{children:`list.value`}),` non-destructively (preserving untouched defaults and ignoring `,c.jsx(t.code,{children:`undefined`}),` entries).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`texts?: Readonly<Partial<TextList>>`}),` — Partial dictionary of static strings or `,c.jsx(t.code,{children:`() => string`}),` callbacks.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`registry.initText({
  cancel: 'Abort',
  loading: () => 'Loading data...'
})
`})}),`
`,c.jsx(t.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly list: ShallowRef<TextList>`}),` — Reactive shallow reference holding the current text dictionary.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`textvalue`,children:`TextValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | (() => string) | undefined`}),` — Static text string or dynamic getter function.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`textlist`,children:`TextList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<TextIndex, TextValue>`}),` — Dictionary mapping standard `,c.jsx(t.code,{children:`TextIndex`}),` keys (and custom string keys) to `,c.jsx(t.code,{children:`TextValue`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};