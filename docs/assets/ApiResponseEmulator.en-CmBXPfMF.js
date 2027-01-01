import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiResponseEmulator - API response emulation for tests`}),`
`,c.jsx(n.h1,{id:`apiresponseemulator-class`,children:`ApiResponseEmulator Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ApiResponseEmulator`}),` class is a `,c.jsx(n.strong,{children:`static registry of API response emulators`}),` used exclusively for testing. Each emulator describes an endpoint and several named responses, and the active one can be switched at runtime. The registry is intentionally shared across SSR requests, so do not use it in production.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`registration`,children:`Registration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(item: ApiResponseEmulatorItem | ApiResponseEmulatorList): void`}),` — adds emulators; an emulator with the same id is replaced.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addResponse(id: string, code: string, response): boolean`}),` — adds or overrides one named response and makes it active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addResponses(id: string, responses: ApiResponseEmulatorResponses): boolean`}),` — adds or overrides several named responses.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: string): boolean`}),` — removes an emulator and its active selection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — clears all emulators and selections.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`active-response`,children:`Active response`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setResponse(id: string, code?: string): boolean`}),` — selects the active response; `,c.jsx(n.code,{children:`undefined`}),` clears the override. Returns `,c.jsx(n.code,{children:`false`}),` if the emulator or code does not exist.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setResponses(responses: ApiResponseEmulatorActiveMap): boolean`}),` — selects responses for several emulators at once.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetActive(): void`}),` — clears the selections but keeps the emulators.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`reading`,children:`Reading`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — whether at least one emulator is registered.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: string): boolean`}),` — whether the emulator exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(id: string): ApiResponseEmulatorItem | undefined`}),` — emulator by id.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): ApiResponseEmulatorList`}),` — all emulators.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(id: string): ApiResponseEmulatorInfo | undefined`}),` — JSON-serializable summary of one emulator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfoList(): ApiResponseEmulatorInfo[]`}),` — summaries of all emulators.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse(id: string): ApiResponseItem | undefined`}),` — response item with a lazy response function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponseList(): ApiResponseItem[]`}),` — all response items.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`browser-control`,children:`Browser control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerWindow(key?: string): void`}),` — exposes the control methods on `,c.jsx(n.code,{children:`window`}),` in DOM runtimes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ApiMethodItem, ApiResponseEmulator } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};