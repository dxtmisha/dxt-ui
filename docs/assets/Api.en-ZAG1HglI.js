import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Api - Request Management (Static)`}),`
`,c.jsx(t.h1,{id:`api-class`,children:`Api Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Api`}),` class is a `,c.jsx(t.strong,{children:`Primary Class (Static)`}),` and serves as the main entry point for managing HTTP requests. It is a static wrapper around a globally managed `,c.jsx(t.code,{children:`ApiInstance`}),`, providing a clean, singleton-based interface for standard network operations.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Interface`}),` — perform standard HTTP operations (`,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`POST`}),`, etc.) without manual instantiation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Lifecycle Hooks`}),` — configure request preparation and analysis once for the entire application.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isolation`}),` — utilizes `,c.jsx(t.code,{children:`ServerStorage`}),` to manage individual instance isolation during server-side rendering.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Simplified Setup`}),` — provides a unified `,c.jsx(t.code,{children:`setConfig`}),` method to apply multiple configuration layers at once.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.p,{children:`Methods for performing physical network requests.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request<T>(pathRequest: string | ApiFetch): Promise<T>`}),` — Core executor; accepts a path string or configuration object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(request: ApiFetch): Promise<T>`}),` — Sends a GET request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post<T>(request: ApiFetch): Promise<T>`}),` — Sends a POST request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`put<T>(request: ApiFetch): Promise<T>`}),` — Sends a PUT request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`patch<T>(request: ApiFetch): Promise<T>`}),` — Sends a PATCH request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delete<T>(request: ApiFetch): Promise<T>`}),` — Sends a DELETE request.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLocalhost(): boolean`}),` — Checks if the current environment is a local development server.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): void`}),` — Changes the base API URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHeaders(headers: Record<string, string>): void`}),` — Sets default request headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRequestDefault(request: Record<string, any>): void`}),` — Sets default request body data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPreparation(callback): void`}),` — Registers a hook to run before every enabled request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnd(callback): void`}),` — Registers a hook to run after every enabled response.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeout(timeout: number): void`}),` — Changes the global request timeout.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrigin(origin: string): void`}),` — Changes the origin (protocol and domain) for the base URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setWrapper(wrapper): void`}),` — Sets the wrapper function for requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config?: ApiConfig): void`}),` — Applies a complete configuration object.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): ApiStatus`}),` — Accesses the status manager for the last request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(): ApiResponse`}),` — Accesses the response/emulation manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydration(): ApiHydration`}),` — Accesses the hydration manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydrationScript(): string`}),` — Returns the script block for SSR-to-client hydration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrigin(): string`}),` — Returns the base origin URL combined with the API path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(path: string, api?: boolean): string`}),` — Returns the fully resolved URL with `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),`, `,c.jsx(t.code,{children:`{language}`}),` placeholder substitution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBody(request, method?): string | FormData | undefined`}),` — Prepares the request body.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBodyForGet(request, path?, method?): string`}),` — Prepares the query string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ApiInstance`}),` — Returns the underlying `,c.jsx(t.code,{children:`ApiInstance`}),` object.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`apiconfig`,children:`ApiConfig`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`urlRoot?: string`}),` — the base URL for the API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`origin?: string`}),` — protocol and domain for the base URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: ApiHeadersValue`}),` — default request headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requestDefault?: ApiDefaultValue`}),` — default request data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — entry hook.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — exit hook.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout?: number`}),` — global timeout in milliseconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`devMode?: boolean`}),` — enable developer mode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — wrapper function for request execution.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`proxy-architecture`,children:`Proxy Architecture`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Api`}),` class operates as a `,c.jsx(t.strong,{children:`Static Proxy`}),`. All method calls are redirected to an internal `,c.jsx(t.code,{children:`ApiInstance`}),`.`]}),`
`,c.jsx(t.h3,{id:`instance-management`,children:`Instance Management`}),`
`,c.jsxs(t.p,{children:[`The internal manager is stored in `,c.jsx(t.code,{children:`ServerStorage`}),` using a unique key (`,c.jsx(t.code,{children:`__ui:api-instance__`}),`). This architecture solves two major problems:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thread Safety in SSR`}),`: During server-side rendering, `,c.jsx(t.code,{children:`ServerStorage`}),` ensures that each incoming request has its own isolated API configuration and state, preventing data leaks between users.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Singleton Simplicity on Client`}),`: On the client side, it behaves as a true singleton, allowing you to configure the API in your entry point and use it anywhere without passing instances.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`delegation`,children:`Delegation`}),`
`,c.jsxs(t.p,{children:[`While `,c.jsx(t.code,{children:`Api`}),` is the preferred interface for standard application logic, the core logic (retries, hydration logic, jitter) resides within `,c.jsx(t.code,{children:`ApiInstance`}),`. For advanced scenarios involving multiple base URLs or different header sets simultaneously, you may instantiate `,c.jsx(t.code,{children:`ApiInstance`}),` directly.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};