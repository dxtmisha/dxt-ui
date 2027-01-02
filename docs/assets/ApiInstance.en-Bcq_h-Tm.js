import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiInstance - Request Management`}),`
`,c.jsx(t.h1,{id:`apiinstance-class`,children:`ApiInstance Class`}),`
`,c.jsx(t.p,{children:`A class operating over the Fetch API for efficient network request operations. Provides advanced configuration capabilities, global status handling, response emulation, preparation hooks setup, and automatic data parsing.`}),`
`,c.jsxs(t.p,{children:[`It includes tight integration with dependency classes: `,c.jsx(t.code,{children:`ApiStatus`}),`, `,c.jsx(t.code,{children:`ApiResponse`}),`, `,c.jsx(t.code,{children:`ApiPreparation`}),`, `,c.jsx(t.code,{children:`ApiDefault`}),`, and `,c.jsx(t.code,{children:`ApiHeaders`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CRUD Methods`}),` — convenient aliases `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, `,c.jsx(t.code,{children:`patch`}),`, `,c.jsx(t.code,{children:`delete`}),` for handling HTTP requests`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Configuration`}),` — setting base URL, default headers, and parameters for all requests`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lifecycle Hooks`}),` — ability to set custom callback functions executed before (`,c.jsx(t.code,{children:`setPreparation`}),`) and after (`,c.jsx(t.code,{children:`setEnd`}),`) each request`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Status Tracking`}),` — access to the status and errors of the last request via `,c.jsx(t.code,{children:`ApiStatus`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hydration`}),` — transferring data from server to client (SSR) for instant rendering`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Caching`}),` — saving responses in internal or external storage via `,c.jsx(t.code,{children:`ApiCache`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Response Emulation`}),` — flexible management of mock data via `,c.jsx(t.code,{children:`ApiResponse`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Parsing`}),` — converting the request body into JSON/FormData and automatically extracting data from JSON responses`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Geolocation`}),` — automatic substitution of `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),`, `,c.jsx(t.code,{children:`{language}`}),` placeholders into request paths`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ApiInstance`}),` can be configured during initialization with custom dependency classes or specific instances.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string`}),` — base path for all requests (default: `,c.jsx(t.code,{children:`'/api/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiInstanceOptions`}),` — configuration object for dependency injection.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apiinstanceoptions`,children:c.jsx(t.code,{children:`ApiInstanceOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headersClass?: typeof ApiHeaders`}),` — class for managing headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requestDefaultClass?: typeof ApiDefault`}),` — class for global request parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusClass?: typeof ApiStatus`}),` — class for tracking request status.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseClass?: typeof ApiResponse`}),` — class for response emulation and caching.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparationClass?: typeof ApiPreparation`}),` — class for lifecycle hook management.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadingClass?: LoadingInstance`}),` — instance of the loading indicator manager (defaults to `,c.jsx(t.code,{children:`Loading.getItem()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenterClass?: ErrorCenterInstance`}),` — instance of the error center for triggering events (defaults to `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydrationClass?: typeof ApiHydration`}),` — class for SSR hydration management.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — wrapper function for request execution.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.h4,{id:`request`,children:c.jsx(t.code,{children:`request`})}),`
`,c.jsxs(t.p,{children:[`Core executor sequence method managing pure physical network fetch pipelines. Should a solitary string serve as param context, default `,c.jsx(t.code,{children:`GET`}),` assumptions trigger automatically.
In case of network failures (e.g., 500 status), the method explicitly throws an exception (`,c.jsx(t.code,{children:`throw e`}),`), allowing errors to be natively intercepted in `,c.jsx(t.code,{children:`try/catch`}),`. If the server returns a JSON object, the system automatically injects a `,c.jsx(t.code,{children:`statusObject`}),` field (instance of request status) to the returned payload.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathRequest: string | ApiFetch`}),` — destination path matching format or root configuration structure object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<ApiData<T>>`}),` — decoded endpoint structural response formatted interface (including `,c.jsx(t.code,{children:`data`}),`, `,c.jsx(t.code,{children:`statusObject`}),`, etc., when returning an object payload).`]}),`
`,c.jsx(t.h3,{id:`shorthand`,children:`Shorthand`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(request: ApiFetch): Promise<T>`}),` — Dispatches a basic query through HTTP `,c.jsx(t.code,{children:`GET`}),` methodologies natively optimizing inputs payload onto string search parameters formats automatically.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post(request: ApiFetch): Promise<T>`}),` — Transfers query packets across standard REST/GraphQL pipelines formatted onto the HTTP `,c.jsx(t.code,{children:`POST`}),` specification.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`put(request: ApiFetch): Promise<T>`}),` — Directs object modifications over target remote points using typical system environment HTTP `,c.jsx(t.code,{children:`PUT`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`patch(request: ApiFetch): Promise<T>`}),` — Initiates partial resource updates using the standard HTTP `,c.jsx(t.code,{children:`PATCH`}),` method.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delete(request: ApiFetch): Promise<T>`}),` — Forwards structural clearance/purge request using classic URL targeted HTTP `,c.jsx(t.code,{children:`DELETE`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLocalhost(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if the code is running on a local development server.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): ApiStatus`}),` — Returns the `,c.jsx(t.code,{children:`ApiStatus`}),` manager for tracking the state, errors, and complete response object of the last network request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(): ApiResponse`}),` — Returns the responses/emulation manager `,c.jsx(t.code,{children:`ApiResponse`}),` for controlling mock-responses.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.p,{children:[`Methods to configure the API (support chaining, returning the `,c.jsx(t.code,{children:`ApiInstance`}),` object):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnd(callback: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Sets the hook triggered exactly `,c.jsx(t.em,{children:`after`}),` network response returns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHeaders(headers: ApiHeadersValue): this`}),` — Applies universal headers injected automatically toward outbound fetch activities.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrigin(origin: string): this`}),` — Sets the origin (protocol and domain) for the base URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPreparation(callback: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Connects a custom hook function actively running just `,c.jsx(t.em,{children:`before`}),` execution trigger occurs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRequestDefault(request: ApiDefaultValue): this`}),` — Forces parameters recursively sent to network traffic streams.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeout(timeout: number): this`}),` — Changes the request timeout in milliseconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): this`}),` — Overwrites generic target URL configurations prefix points.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setWrapper(wrapper: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>): this`}),` — Sets the wrapper function for requests.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(path: string, api?: boolean): string`}),` — Generates the full target URL referencing the script, handling `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),`, `,c.jsx(t.code,{children:`{language}`}),` placeholder substitution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrigin(): string`}),` — Returns the base origin URL combined with the API path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBody(request?: ApiFetch['request'], method?: string): string | FormData | undefined`}),` — Creates data to be passed into the request physical body.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBodyForGet(request: ApiFetch['request'], path?: string, method?: string): string`}),` — Forms query parameters specifically for HTTP arguments assigned into the URL directly used when sending `,c.jsx(t.code,{children:`GET`}),` queries.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydration(): ApiHydration`}),` — Returns the hydration manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydrationScript(): string`}),` — Returns a string representation of the hydration data for the client.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`apifetch-object`,children:`ApiFetch Object`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiFetch`}),` is the main configuration object passed to all request methods (`,c.jsx(t.code,{children:`request`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, `,c.jsx(t.code,{children:`patch`}),`, `,c.jsx(t.code,{children:`delete`}),`). All fields are optional:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — endpoint path relative to the base URL (e.g. `,c.jsx(t.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathFull?: string`}),` — full request URL. If provided, overrides `,c.jsx(t.code,{children:`api`}),` and `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: boolean`}),` — whether to prepend the base URL before `,c.jsx(t.code,{children:`path`}),`. Default: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: ApiMethod`}),` — HTTP method (`,c.jsx(t.code,{children:`'GET'`}),`, `,c.jsx(t.code,{children:`'POST'`}),`, `,c.jsx(t.code,{children:`'PUT'`}),`, `,c.jsx(t.code,{children:`'PATCH'`}),`, `,c.jsx(t.code,{children:`'DELETE'`}),`). Default: `,c.jsx(t.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: FormData | Record<string, any> | string`}),` — request body (for POST/PUT/PATCH) or query parameters (for GET). Serialized as JSON or `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string> | null`}),` — additional request headers. Pass `,c.jsx(t.code,{children:`null`}),` to disable all headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — `,c.jsx(t.code,{children:`Content-Type`}),` header value. Default: `,c.jsx(t.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`auth?: boolean`}),` — include authentication headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — if `,c.jsx(t.code,{children:`true`}),`, automatically unwraps `,c.jsx(t.code,{children:`data`}),` from a `,c.jsx(t.code,{children:`{ data: ... }`}),` wrapper. Default: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`global?: boolean`}),` — use global response cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`devMode?: boolean`}),` — enable development logging.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hideError?: boolean`}),` — suppresses `,c.jsx(t.code,{children:`console.error`}),` output on failure. Default: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalPreparation?: boolean`}),` — whether to run the global `,c.jsx(t.code,{children:`setPreparation`}),` hook before this request. Default: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalEnd?: boolean`}),` — whether to run the global `,c.jsx(t.code,{children:`setEnd`}),` hook after the response. Default: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — custom response processor instead of the default JSON reader.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init?: RequestInit`}),` — additional options passed directly to native `,c.jsx(t.code,{children:`fetch()`}),` (CORS, cache mode, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout?: number`}),` — request timeout in milliseconds. Default: `,c.jsx(t.code,{children:`16000`}),`ms (only used if `,c.jsx(t.code,{children:`controller`}),` is not provided).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller?: AbortController`}),` — controller for canceling the request. If provided, timeout is ignored.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`retry?: number`}),` — number of retries after an HTTP response with status `,c.jsx(t.code,{children:`400`}),` or higher.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`retryDelay?: number`}),` — base delay between retries in milliseconds. Default: `,c.jsx(t.code,{children:`64`}),`ms. Jitter is used to prevent thundering herd problems.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`endResetLimit?: number`}),` — limit for recursive retries via `,c.jsx(t.code,{children:`setEnd`}),` with `,c.jsx(t.code,{children:`reset: true`}),`. Default: `,c.jsx(t.code,{children:`8`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — local wrapper function for executing this specific request.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`response-data-structure`,children:`Response Data Structure`}),`
`,c.jsxs(t.p,{children:[`Requests return a `,c.jsx(t.code,{children:`Promise<ApiData<T>>`}),`.`]}),`
`,c.jsx(t.h3,{id:`apidatat`,children:c.jsx(t.code,{children:`ApiData<T>`})}),`
`,c.jsx(t.p,{children:`The structure of the returned data depends on the type of response:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Array`}),`: If the response is an array, `,c.jsx(t.code,{children:`ApiData<T>`}),` acts as `,c.jsx(t.code,{children:`T[]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Object`}),`: If the response is an object, `,c.jsx(t.code,{children:`ApiData<T>`}),` includes fields from `,c.jsx(t.code,{children:`T`}),` and the standard wrapper `,c.jsx(t.code,{children:`ApiDataItem<T>`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apidataitemt`,children:c.jsx(t.code,{children:`ApiDataItem<T>`})}),`
`,c.jsx(t.p,{children:`The object response contains the following fields:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T`}),` — primary payload if the response was wrapped.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`success?: boolean`}),` — success flag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: ApiStatusType`}),` — status type (`,c.jsx(t.code,{children:`'success'`}),`, `,c.jsx(t.code,{children:`'error'`}),`, `,c.jsx(t.code,{children:`'warning'`}),`, `,c.jsx(t.code,{children:`'info'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — response message or error description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusObject?: ApiStatusItem`}),` — technical information about the request:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: number`}),` — HTTP status code (e.g., 200, 404).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusText?: string`}),` — HTTP status text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: string`}),` — internal error message if the request failed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastResponse?: any`}),` — data from the last response before parsing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastStatus?: ApiStatusType`}),` — status of the last request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastMessage?: string`}),` — message from the last request.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`request-cancellation-abortcontroller`,children:`Request Cancellation (AbortController)`}),`
`,c.jsxs(t.p,{children:[`The API supports out-of-the-box request cancellation. Pass an instance of `,c.jsx(t.code,{children:`AbortController`}),` into the `,c.jsx(t.code,{children:`controller`}),` field of the `,c.jsx(t.code,{children:`ApiFetch`}),` configuration.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const controller = new AbortController()

// Dispatch the request
api.get({ path: 'users', controller }).catch(e => {
  if (e.name === 'AbortError') {
    console.log('Request was cancelled by the user')
  }
})

// Cancel the request later (e.g., when the component unmounts)
controller.abort()
`})}),`
`,c.jsx(t.h2,{id:`lifecycle-hooks`,children:`Lifecycle Hooks`}),`
`,c.jsx(t.p,{children:`Hooks allow you to inject global logic that will automatically execute for every network request. This is a powerful tool for tasks such as:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Dynamically adding authorization tokens.`}),`
`,c.jsx(t.li,{children:`Centralized logging of network activity.`}),`
`,c.jsx(t.li,{children:`Automatically refreshing expired tokens (Refresh Token).`}),`
`,c.jsx(t.li,{children:`Global user notification of errors.`}),`
`]}),`
`,c.jsxs(t.h3,{id:`request-preparation-setpreparation`,children:[`Request Preparation (`,c.jsx(t.code,{children:`setPreparation`}),`)`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`setPreparation`}),` method sets a callback function that is called immediately before a request is sent to the server (before the native `,c.jsx(t.code,{children:`fetch`}),` is executed).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Key Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Execution Order`}),`: If multiple requests are started simultaneously, the class ensures that the preparation hook is executed `,c.jsx(t.strong,{children:`sequentially`}),`. All subsequent requests will wait for the current hook to finish in wait mode (with a 16ms polling interval). This prevents conflicts, such as when multiple concurrent requests attempt to refresh a token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Parameters`}),`: Receives the `,c.jsx(t.code,{children:`apiFetch`}),` object, which contains all current request settings. You can modify this object (e.g., adding headers or modifying the request body).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Returns`}),`: `,c.jsx(t.code,{children:`Promise<void>`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`api.setPreparation(async (apiFetch) => {
  // Example: adding a dynamic header
  if (apiFetch.auth) {
    const token = await authStore.getToken()
    apiFetch.headers = {
      ...apiFetch.headers,
      'Authorization': \`Bearer \${token}\`
    }
  }
  
  console.log(\`[API] Preparing request: \${apiFetch.method} \${apiFetch.path}\`)
})
`})}),`
`,c.jsxs(t.h3,{id:`request-completion-setend`,children:[`Request Completion (`,c.jsx(t.code,{children:`setEnd`}),`)`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`setEnd`}),` method sets a callback function that is called after receiving a response from the server, but before the data is passed to the calling code.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query: Response`}),` — the native Fetch API response object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — the parameters object with which the request was performed.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<ApiPreparationEnd>`}),`. The result object can contain the following fields:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset?: boolean`}),` — if set to `,c.jsx(t.code,{children:`true`}),`, the library will abort the current chain and `,c.jsx(t.strong,{children:`execute the request again`}),` (recursively) after a jittered delay (see `,c.jsx(t.code,{children:`retryDelay`}),`). The entire process of preparation and execution will be restarted. This is used for automatic handling of refreshed access rights. This recursion is limited by `,c.jsx(t.code,{children:`endResetLimit`}),` (default: 8).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: any`}),` — allows you to override the data returned by the API method. If this field is specified, the standard response reading mechanism (JSON/text) will be ignored.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`api.setEnd(async (response, apiFetch) => {
  // Example: automatic Refresh Token update
  if (response.status === 401) {
    const isSuccess = await authStore.refresh()
    
    if (isSuccess) {
      // Retry the request with the new token
      return { reset: true }
    }
  }

  // Example: global error notification
  if (response.status >= 500) {
    notification.error('Service is temporarily unavailable')
  }

  return {}
})
`})}),`
`,c.jsx(t.h3,{id:`disabling-hooks-for-a-specific-request`,children:`Disabling Hooks for a Specific Request`}),`
`,c.jsxs(t.p,{children:[`You can selectively disable global hooks in the `,c.jsx(t.code,{children:`ApiFetch`}),` object:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalPreparation: false`}),` — skip the `,c.jsx(t.code,{children:`setPreparation`}),` hook execution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalEnd: false`}),` — skip the `,c.jsx(t.code,{children:`setEnd`}),` hook execution.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`request-wrapper`,children:`Request Wrapper`}),`
`,c.jsxs(t.p,{children:[`The request wrapper (`,c.jsx(t.code,{children:`wrapper`}),`) allows you to intercept and wrap the execution of a physical network request with a custom function. This is particularly useful for integrating with Application Performance Monitoring (APM) tools like Sentry or OpenTelemetry to profile and trace request execution times.`]}),`
`,c.jsxs(t.p,{children:[`The wrapper can be configured globally for the entire instance (via `,c.jsx(t.code,{children:`options.wrapper`}),` or the `,c.jsx(t.code,{children:`setWrapper`}),` method) or locally for a single request inside the `,c.jsx(t.code,{children:`ApiFetch`}),` object.`]}),`
`,c.jsx(t.h3,{id:`example-usage-with-sentry`,children:`Example usage with Sentry:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import * as Sentry from '@sentry/vue'

// Configure globally for all requests
api.setWrapper(async (callback, apiFetch) => {
  const name = \`\${apiFetch.method || 'GET'} \${apiFetch.path || ''}\`
  return Sentry.startSpan({ name, op: 'http.client' }, callback)
})

// Configure for a specific request (overrides the global wrapper)
const data = await api.get({
  path: 'critical-action',
  wrapper: async (callback) => {
    return Sentry.startSpan({ name: 'CRITICAL_ACTION' }, callback)
  }
})
`})}),`
`,c.jsx(t.h2,{id:`hydration`,children:`Hydration`}),`
`,c.jsx(t.p,{children:`Hydration is a mechanism for transferring data obtained during Server-Side Rendering (SSR) to the client side. This avoids re-executing the same network requests immediately after the page loads in the browser, which significantly speeds up rendering and reduces server load.`}),`
`,c.jsx(t.h3,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Server-side (SSR):`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`All executed requests (usually `,c.jsx(t.code,{children:`GET`}),` methods with `,c.jsx(t.code,{children:`global: true`}),`) are automatically saved in the hydration list.`]}),`
`,c.jsxs(t.li,{children:[`After the page is formed, you need to call `,c.jsx(t.code,{children:`api.getHydrationScript()`}),` and insert the resulting string into the HTML template (usually at the end of the `,c.jsx(t.code,{children:`<body>`}),` tag).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Client-side (Browser):`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`When an `,c.jsx(t.code,{children:`ApiInstance`}),` is created, it automatically looks for the hydration script on the page.`]}),`
`,c.jsx(t.li,{children:`Found data is loaded into the system and substituted for the first call of similar requests.`}),`
`,c.jsx(t.li,{children:`Thus, the client code receives data instantly without waiting for a network response.`}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`usage-example-ssr`,children:`Usage Example (SSR)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// On the server
const api = new ApiInstance();
await api.get({ path: 'settings' });

// In the page template (e.g., at the end of body)
// The method returns a string: <script id="__ui:api:hydration:id__" type="application/json">[...]<\/script>
const hydrationScript = api.getHydrationScript();
`})}),`
`,c.jsx(t.h2,{id:`caching`,children:`Caching`}),`
`,c.jsxs(t.p,{children:[`The library provides a built-in mechanism for caching responses, allowing you to save request results in memory or in external storage (e.g., `,c.jsx(t.code,{children:`LocalStorage`}),`).`]}),`
`,c.jsx(t.h3,{id:`key-features-1`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Time to Live (TTL)`}),` — for each request, you can specify the cache validity time in seconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`External Storage`}),` — ability to integrate with any asynchronous data storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Cleanup`}),` — old data is removed from memory when limits are exceeded.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`setting-up-external-storage`,children:`Setting up External Storage`}),`
`,c.jsxs(t.p,{children:[`By default, the cache works only in RAM and is reset when the page is reloaded. To save data long-term, you need to initialize `,c.jsx(t.code,{children:`ApiCache`}),` with your own listeners (for example, using `,c.jsx(t.code,{children:`LocalStorage`}),` or `,c.jsx(t.code,{children:`IndexedDB`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiCache, DataStorage } from '@dxtmisha/functional-basic';

// Example of initialization using LocalStorage via DataStorage wrapper
ApiCache.init(
  async (key) => new DataStorage(key).get(),
  async (key, value) => {
    new DataStorage(key).set(value);
    return true;
  },
  async (key) => {
    new DataStorage(key).remove();
    return true;
  }
);
`})}),`
`,c.jsx(t.h3,{id:`usage-in-requests`,children:`Usage in Requests`}),`
`,c.jsxs(t.p,{children:[`To enable caching, just pass the time in seconds in the `,c.jsx(t.code,{children:`cache`}),` field of the `,c.jsx(t.code,{children:`ApiFetch`}),` object:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Cache response for 1 hour (3600 seconds)
const data = await api.get({
  path: 'catalog/list',
  cache: 3600
});
`})}),`
`,c.jsx(t.p,{children:`If the data is in the cache and its lifetime has not expired, the library will return it instantly without performing a real request to the server.`}),`
`,c.jsx(t.h2,{id:`response-emulation`,children:`Response Emulation`}),`
`,c.jsxs(t.p,{children:[`The emulator manager `,c.jsx(t.code,{children:`ApiResponse`}),` (accessible via `,c.jsx(t.code,{children:`api.getResponse()`}),`) allows configuring mock responses for specified paths. This is incredibly useful during frontend UI development without a completely ready backend API or for writing test fixtures.`]}),`
`,c.jsx(t.h3,{id:`registering-mock-responses`,children:`Registering Mock Responses`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`add`}),` method accepts an `,c.jsx(t.code,{children:`ApiResponseItem`}),` object or an array of such objects.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Key `,c.jsx(t.code,{children:`ApiResponseItem`}),` fields:`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path`}),` — String (exact match) or Regular Expression (`,c.jsx(t.code,{children:`RegExp`}),`) to intercept the request URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method`}),` — HTTP method (`,c.jsx(t.code,{children:`ApiMethodItem.get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, `,c.jsx(t.code,{children:`patch`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request`}),` — (Optional) Request body filter. You can use the special marker `,c.jsx(t.code,{children:`'*any'`}),` to bypass payload validation and capture all requests to this path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response`}),` — Static data object `,c.jsx(t.em,{children:`or`}),` a dynamic factory function `,c.jsx(t.code,{children:`(request) => any`}),` that generates a response based on the incoming request payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disable`}),` — (Optional) Disable this mock (boolean or callback).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isForGlobal`}),` — (Optional) Mark as global mock.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lag`}),` — (Optional) Simulates network lag (`,c.jsx(t.code,{children:`boolean`}),`), adding a random `,c.jsx(t.code,{children:`setTimeout`}),` from 0 to 2000ms.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const responseManager = api.getResponse()

// Enable developer mode (prints mock request logs and intercepted requests into the console)
responseManager.setDevMode(true)

// Example 1: Static response for a GET request
responseManager.add({
  path: 'users/profile', // can be a string or RegExp
  method: 'GET',
  response: { id: 1, name: 'Admin', role: 'superuser' },
  lag: true // Add artificial lag to simulate real network ping
})

// Example 2: Dynamic response with a factory curve (useful for pagination or search simulation)
responseManager.add({
  path: /users\\/search/, // intercepting using RegExp
  method: 'GET',
  // The function receives the original payload object passed via request
  response: (request) => {
    return [
        { id: 1, name: \`Results for: \${request.query}\` }
    ]
  }
})

// Example 3: Intercept POST request regardless of body payload
responseManager.add({
  path: 'users/create',
  method: 'POST',
  request: '*any', // the *any marker bypasses request payload checking altogether
  response: { success: true, message: 'User created successfully (MOCK)' }
})

// Usage in code (no real network stream is opened, mock resolves instantly or after simulated lag)
const profile = await api.get({ path: 'users/profile' })
`})}),`
`,c.jsx(t.h3,{id:`mock-prioritization-and-fallback`,children:`Mock Prioritization and Fallback`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`The emulator intercepts requests `,c.jsx(t.strong,{children:`before`}),` the actual `,c.jsx(t.code,{children:`fetch`}),` call is made.`]}),`
`,c.jsxs(t.li,{children:[`If the emulator finds no matching registered mock (due to `,c.jsx(t.code,{children:`path`}),`, `,c.jsx(t.code,{children:`method`}),`, or `,c.jsx(t.code,{children:`request`}),` mismatch), the class automatically falls back to executing a real physical network request to the remote server.`]}),`
`,c.jsxs(t.li,{children:[`You can conditionally disable a specific mock by providing a callback to the `,c.jsx(t.code,{children:`disable: () => true`}),` field. The `,c.jsx(t.code,{children:`add`}),` engine will ignore it.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiInstance } from '@dxtmisha/functional-basic'

const api = new ApiInstance()

// API Configuration
api.setUrl('https://api.example.com/v1/')
   .setHeaders({ 'Authorization': 'Bearer token123' })
   .setRequestDefault({ source: 'webapp' })

// Preparation interceptor hook
api.setPreparation(async (apiFetch) => {
    console.log('Initializing request to:', apiFetch.path)
})

// Standard GET fetch behavior with error handling
try {
  const data = await api.get({ path: 'users' })
  // Extracting inline status payload gracefully:
  // console.log(data.statusObject.getStatus())
} catch (e) {
  console.error('Network transport error while pulling users:', e)
}

// Extended POST behavior capable of abort termination
const abortCtrl = new AbortController()
try {
  const newUser = await api.post({
    path: 'users/create',
    request: { name: 'John Doe', age: 30 },
    controller: abortCtrl
  })
} catch (e) {
  if (e.name === 'AbortError') console.log('Request safely aborted!')
}

// Abort when needed
// abortCtrl.abort()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};