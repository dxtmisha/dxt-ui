import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiResponseEmulator - API response emulation for tests`}),`
`,c.jsx(t.h1,{id:`apiresponseemulator-class`,children:`ApiResponseEmulator Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ApiResponseEmulator`}),` class is a `,c.jsx(t.strong,{children:`static registry of API response emulators`}),` used exclusively for testing. Each emulator describes an endpoint and several named responses, and the active one can be switched at runtime. The registry is intentionally shared across SSR requests, so do not use it in production.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`registration`,children:`Registration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(item: ApiResponseEmulatorItem | ApiResponseEmulatorList): void`}),` — adds emulators; an emulator with the same id is replaced.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addResponse(id: string, code: string, response): boolean`}),` — adds or overrides one named response and makes it active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addResponses(id: string, responses: ApiResponseEmulatorResponses): boolean`}),` — adds or overrides several named responses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: string): boolean`}),` — removes an emulator and its active selection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — clears all emulators and selections.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`active-response`,children:`Active response`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setResponse(id: string, code?: string): boolean`}),` — selects the active response; `,c.jsx(t.code,{children:`undefined`}),` clears the override. Returns `,c.jsx(t.code,{children:`false`}),` if the emulator or code does not exist.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setResponses(responses: ApiResponseEmulatorActiveMap): boolean`}),` — selects responses for several emulators at once.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetActive(): void`}),` — clears the selections but keeps the emulators.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`reading`,children:`Reading`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — whether at least one emulator is registered.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: string): boolean`}),` — whether the emulator exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(id: string): ApiResponseEmulatorItem | undefined`}),` — emulator by id.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): ApiResponseEmulatorList`}),` — all emulators.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(id: string): ApiResponseEmulatorInfo | undefined`}),` — JSON-serializable summary of one emulator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfoList(): ApiResponseEmulatorInfo[]`}),` — summaries of all emulators.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(id: string): ApiResponseItem | undefined`}),` — response item with a lazy response function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponseList(): ApiResponseItem[]`}),` — all response items.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`browser-control`,children:`Browser control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerWindow(key?: string): void`}),` — exposes the control methods on `,c.jsx(t.code,{children:`window`}),` in DOM runtimes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ApiMethodItem, ApiResponseEmulator } from '@dxtmisha/functional-basic'

ApiResponseEmulator.add({
  id: 'user',
  emulator: { path: '/api/user', method: ApiMethodItem.get },
  responses: {
    default: { name: 'John' },
    empty: {}
  }
})

// switch the scenario
ApiResponseEmulator.setResponse('user', 'empty')

ApiResponseEmulator.resetActive()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};