import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiResponse - API Request Emulation`}),`
`,c.jsx(n.h1,{id:`apiresponse-class`,children:`ApiResponse Class`}),`
`,c.jsx(n.p,{children:`A manager class for intercepting, caching, and emulating API responses. It allows you to intercept outgoing API requests and return predefined mock data instead of triggering actual physical network traffic.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiResponse`}),` is an `,c.jsx(n.strong,{children:`auxiliary class`}),`, designed for API emulation and mocking. In most cases, it is recommended to register mock responses through the `,c.jsx(n.code,{children:`response`}),` parameter in the global `,c.jsx(n.code,{children:`Api`}),` configuration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Request Interception`}),` — matches outbound requests intelligently based on target route, HTTP method, and payload object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Capabilities`}),` — supports static predefined fallback objects or executes dynamic callback logic capable of interpreting request query context.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Network Lag Simulation`}),` — built-in system specifically tailored for simulating actual latency ping scenarios (randomized offset timers).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Developer Mode`}),` — prints useful debug information in browser consoles showing which payload mapped directly to a specific fallback mock point.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the constructor `,c.jsx(n.code,{children:`ApiResponse(requestDefault)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requestDefault: ApiDefault`}),` — default request class used for configuration and storage.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ApiResponse } from '@dxtmisha/functional-basic'

const apiResponse = new ApiResponse(myApiDefault)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`emulator`,children:c.jsx(n.code,{children:`emulator`})}),`
`,c.jsx(n.p,{children:`Core engine loop that validates request configurations and executes matched routing latency mock responses. This method only runs in DOM environments.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — The properties of the request to emulate.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — The emulated response data.`]}),`
`,c.jsx(n.h4,{id:`emulatorasync`,children:c.jsx(n.code,{children:`emulatorAsync`})}),`
`,c.jsx(n.p,{children:`Synchronous version of the emulator. It returns the mock response immediately without any delay or loading state. This method only runs in DOM environments.`}),`
`,c.jsxs(n.p,{children:[`If the first matching response is a factory, this method returns `,c.jsx(n.code,{children:`undefined`}),` and leaves the mock available for `,c.jsx(n.code,{children:`emulator()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — The properties of the request to emulate.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`T | undefined`}),` — The emulated response data.`]}),`
`,c.jsx(n.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(path: string = '', method: ApiMethod, request?: ApiFetch['request'], devMode?: boolean, toData?: boolean, staticOnly = false): ApiResponseItem | undefined`}),` — Finds a matching response. When both the lookup and the record specify `,c.jsx(n.code,{children:`toData`}),`, their values must match. With `,c.jsx(n.code,{children:`staticOnly`}),`, a matching factory stays available for asynchronous execution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): (ApiResponseItem & Record<string, unknown>)[]`}),` — Returns a list of all registered emulator configurations.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(response: ApiResponseItem | ApiResponseItem[]): this`}),` — Adds mock response objects to the local registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDevMode(devMode: boolean): this`}),` — Toggles the development debug log mode.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`removal`,children:`Removal`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(response: ApiResponseItem | ApiResponseItem[]): this`}),` — Removes mock responses by item reference in developer mode.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h4,{id:`apiresponseitem`,children:c.jsx(n.code,{children:`ApiResponseItem`})}),`
`,c.jsx(n.p,{children:`An object defining a mock response configuration.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string | RegExp`}),` — The matching URL path or pattern.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethod`}),` — The HTTP method (GET, POST, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: any | ((request?: any) => any)`}),` — The mock data or a function returning it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request'] | '*any'`}),` — Optional request payload to match against.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — Optional response unwrapping mode for matching.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lag?: boolean | number`}),` — Simulates network latency (`,c.jsx(n.code,{children:`true`}),` for random 0–2000ms delay, or a number for fixed delay in ms).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disable?: any`}),` — Condition to disable the mock (boolean or function).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isForGlobal?: boolean`}),` — Mark as global mock (hidden from getList).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`guide-api-emulation`,children:`Guide: API Emulation`}),`
`,c.jsx(n.p,{children:`The following rules and conditions define how the emulation system intercepts and mocks network requests:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mock Registration`}),` — responses added via `,c.jsx(n.code,{children:`add()`}),` take precedence and are checked before any real network call is initiated.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Matching Criteria`}),` — a mock is triggered only if the path (string or RegExp), HTTP method, and request body all match the configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Body Wildcards`}),` — using `,c.jsx(n.code,{children:`*any`}),` as the request value allows the mock to match any payload, bypassing deep object comparison.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Data`}),` — the `,c.jsx(n.code,{children:`response`}),` property can be a function, allowing you to generate dynamic mock data based on the incoming request parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Latency Simulation`}),` — setting `,c.jsx(n.code,{children:`lag: true`}),` adds a random delay (0-2000ms), while passing a number (e.g. `,c.jsx(n.code,{children:`lag: 500`}),`) uses a fixed delay in milliseconds; both trigger the common loading state (`,c.jsx(n.code,{children:`d-response-loading`}),` class on body).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Match Persistence`}),` — by default, an emulator configuration matches only once unless `,c.jsx(n.code,{children:`devMode`}),` is enabled, preventing duplicate mock triggers for the same state.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};