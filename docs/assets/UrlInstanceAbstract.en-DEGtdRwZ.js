import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/UrlInstanceAbstract - Base class for URL state`}),`
`,c.jsx(t.h1,{id:`urlinstanceabstract-class`,children:`UrlInstanceAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`UrlInstanceAbstract`}),` class is the `,c.jsx(t.strong,{children:`base class for URL-based state`}),`, shared by the hash and query implementations. It stores parsed data, notifies watchers about changed keys and writes updates back to the address.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data`,children:`Data`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — reads a value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — changes a value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — subscribes to changes of a key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — removes the subscription.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lifecycle`,children:`Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reload(): this`}),` — initializes on the first call, then refreshes data from the URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — clears timers and listeners.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`extension-points`,children:`Extension points`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract getLocation(): Record<string, unknown>`}),` — parses data from the URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract update(): this`}),` — writes the data to the URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract init(): this`}),` — initializes data and listeners.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract removeListener(): void`}),` — removes window listeners.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.p,{children:`Extend the class to keep state in another part of the address.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { UrlInstanceAbstract } from '@dxtmisha/functional-basic'

class MemoryUrl extends UrlInstanceAbstract {
  protected source: Record<string, unknown> = {}

  protected getLocation(): Record<string, unknown> {
    return { ...this.source }
  }

  protected removeListener(): void {}

  protected update(): this {
    this.source = { ...this.getData() }
    return this
  }

  protected init(): this {
    return this.initData()
  }
}

const url = new MemoryUrl().reload()

url.set('page', 2)
url.get('page', 1) // 2
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};