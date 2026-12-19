import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/Api - Request Management (Static)`}),`
`,c.jsx(n.h1,{id:`api-class`,children:`Api Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`Api`}),` class is a `,c.jsx(n.strong,{children:`Primary Class (Static)`}),` and serves as the main entry point for managing HTTP requests. It is a static wrapper around a globally managed `,c.jsx(n.code,{children:`ApiInstance`}),`, providing a clean, singleton-based interface for standard network operations.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Interface`}),` — perform standard HTTP operations (`,c.jsx(n.code,{children:`GET`}),`, `,c.jsx(n.code,{children:`POST`}),`, etc.) without manual instantiation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Lifecycle Hooks`}),` — configure request preparation and analysis once for the entire application.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isolation`}),` — utilizes `,c.jsx(n.code,{children:`ServerStorage`}),` to manage individual instance isolation during server-side rendering.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Simplified Setup`}),` — provides a unified `,c.jsx(n.code,{children:`setConfig`}),` method to apply multiple configuration layers at once.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.p,{children:`Methods for performing physical network requests.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request<T>(pathRequest: string | ApiFetch): Promise<T>`}),` — Core executor; accepts a path string or configuration object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(request: ApiFetch): Promise<T>`}),` — Sends a GET request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`post<T>(request: ApiFetch): Promise<T>`}),` — Sends a POST request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`put<T>(request: ApiFetch): Promise<T>`}),` — Sends a PUT request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`patch<T>(request: ApiFetch): Promise<T>`}),` — Sends a PATCH request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delete<T>(request: ApiFetch): Promise<T>`}),` — Sends a DELETE request.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLocalhost(): boolean`}),` — Checks if the current environment is a local development server.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): void`}),` — Changes the base API URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHeaders(headers: Record<string, string>): void`}),` — Sets default request headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRequestDefault(request: Record<string, any>): void`}),` — Sets default request body data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPreparation(callback): void`}),` — Registers a hook to run before every enabled request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnd(callback): void`}),` — Registers a hook to run after every enabled response.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeout(timeout: number): void`}),` — Changes the global request timeout.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOrigin(origin: string): void`}),` — Changes the origin (protocol and domain) for the base URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setWrapper(wrapper): void`}),` — Sets the wrapper function for requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConfig(config?: ApiConfig): void`}),` — Applies a complete configuration object.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): ApiStatus`}),` — Accesses the status manager for the last request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse(): ApiResponse`}),` — Accesses the response/emulation manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHydration(): ApiHydration`}),` — Accesses the hydration manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHydrationScript(): string`}),` — Returns the script block for SSR-to-client hydration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOrigin(): string`}),` — Returns the base origin URL combined with the API path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(path: string, api?: boolean): string`}),` — Returns the fully resolved URL with `,c.jsx(n.code,{children:`{locale}`}),`, `,c.jsx(n.code,{children:`{country}`}),`, `,c.jsx(n.code,{children:`{language}`}),` placeholder substitution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBody(request, method?): string | FormData | undefined`}),` — Prepares the request body.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBodyForGet(request, path?, method?): string`}),` — Prepares the query string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): ApiInstance`}),` — Returns the underlying `,c.jsx(n.code,{children:`ApiInstance`}),` object.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`apiconfig`,children:`ApiConfig`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`urlRoot?: string`}),` — the base URL for the API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`origin?: string`}),` — protocol and domain for the base URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: ApiHeadersValue`}),` — default request headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requestDefault?: ApiDefaultValue`}),` — default request data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — entry hook.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — exit hook.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeout?: number`}),` — global timeout in milliseconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`devMode?: boolean`}),` — enable developer mode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — wrapper function for request execution.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`proxy-architecture`,children:`Proxy Architecture`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`Api`}),` class operates as a `,c.jsx(n.strong,{children:`Static Proxy`}),`. All method calls are redirected to an internal `,c.jsx(n.code,{children:`ApiInstance`}),`.`]}),`
`,c.jsx(n.h3,{id:`instance-management`,children:`Instance Management`}),`
`,c.jsxs(n.p,{children:[`The internal manager is stored in `,c.jsx(n.code,{children:`ServerStorage`}),` using a unique key (`,c.jsx(n.code,{children:`__ui:api-instance__`}),`). This architecture solves two major problems:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thread Safety in SSR`}),`: During server-side rendering, `,c.jsx(n.code,{children:`ServerStorage`}),` ensures that each incoming request has its own isolated API configuration and state, preventing data leaks between users.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Singleton Simplicity on Client`}),`: On the client side, it behaves as a true singleton, allowing you to configure the API in your entry point and use it anywhere without passing instances.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`delegation`,children:`Delegation`}),`
`,c.jsxs(n.p,{children:[`While `,c.jsx(n.code,{children:`Api`}),` is the preferred interface for standard application logic, the core logic (retries, hydration logic, jitter) resides within `,c.jsx(n.code,{children:`ApiInstance`}),`. For advanced scenarios involving multiple base URLs or different header sets simultaneously, you may instantiate `,c.jsx(n.code,{children:`ApiInstance`}),` directly.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};