import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/UrlInstanceAbstract - Base class for URL state`}),`
`,c.jsx(n.h1,{id:`urlinstanceabstract-class`,children:`UrlInstanceAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`UrlInstanceAbstract`}),` class is the `,c.jsx(n.strong,{children:`base class for URL-based state`}),`, shared by the hash and query implementations. It stores parsed data, notifies watchers about changed keys and writes updates back to the address.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`data`,children:`Data`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — reads a value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — changes a value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — subscribes to changes of a key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — removes the subscription.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lifecycle`,children:`Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reload(): this`}),` — initializes on the first call, then refreshes data from the URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — clears timers and listeners.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`extension-points`,children:`Extension points`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract getLocation(): Record<string, unknown>`}),` — parses data from the URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract update(): this`}),` — writes the data to the URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract init(): this`}),` — initializes data and listeners.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract removeListener(): void`}),` — removes window listeners.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.p,{children:`Extend the class to keep state in another part of the address.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { UrlInstanceAbstract } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};