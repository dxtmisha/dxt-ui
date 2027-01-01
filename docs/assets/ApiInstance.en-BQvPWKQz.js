import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiInstance - Request Management`}),`
`,c.jsx(n.h1,{id:`apiinstance-class`,children:`ApiInstance Class`}),`
`,c.jsx(n.p,{children:`A class operating over the Fetch API for efficient network request operations. Provides advanced configuration capabilities, global status handling, response emulation, preparation hooks setup, and automatic data parsing.`}),`
`,c.jsxs(n.p,{children:[`It includes tight integration with dependency classes: `,c.jsx(n.code,{children:`ApiStatus`}),`, `,c.jsx(n.code,{children:`ApiResponse`}),`, `,c.jsx(n.code,{children:`ApiPreparation`}),`, `,c.jsx(n.code,{children:`ApiDefault`}),`, and `,c.jsx(n.code,{children:`ApiHeaders`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CRUD Methods`}),` — convenient aliases `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`post`}),`, `,c.jsx(n.code,{children:`put`}),`, `,c.jsx(n.code,{children:`patch`}),`, `,c.jsx(n.code,{children:`delete`}),` for handling HTTP requests`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Configuration`}),` — setting base URL, default headers, and parameters for all requests`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lifecycle Hooks`}),` — ability to set custom callback functions executed before (`,c.jsx(n.code,{children:`setPreparation`}),`) and after (`,c.jsx(n.code,{children:`setEnd`}),`) each request`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Status Tracking`}),` — access to the status and errors of the last request via `,c.jsx(n.code,{children:`ApiStatus`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hydration`}),` — transferring data from server to client (SSR) for instant rendering`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Caching`}),` — saving responses in internal or external storage via `,c.jsx(n.code,{children:`ApiCache`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Response Emulation`}),` — flexible management of mock data via `,c.jsx(n.code,{children:`ApiResponse`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Parsing`}),` — converting the request body into JSON/FormData and automatically extracting data from JSON responses`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Geolocation`}),` — automatic substitution of `,c.jsx(n.code,{children:`{locale}`}),`, `,c.jsx(n.code,{children:`{country}`}),`, `,c.jsx(n.code,{children:`{language}`}),` placeholders into request paths`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ApiInstance`}),` can be configured during initialization with custom dependency classes or specific instances.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string`}),` — base path for all requests (default: `,c.jsx(n.code,{children:`'/api/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiInstanceOptions`}),` — configuration object for dependency injection.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apiinstanceoptions`,children:c.jsx(n.code,{children:`ApiInstanceOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headersClass?: typeof ApiHeaders`}),` — class for managing headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requestDefaultClass?: typeof ApiDefault`}),` — class for global request parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`statusClass?: typeof ApiStatus`}),` — class for tracking request status.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseClass?: typeof ApiResponse`}),` — class for response emulation and caching.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`preparationClass?: typeof ApiPreparation`}),` — class for lifecycle hook management.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadingClass?: LoadingInstance`}),` — instance of the loading indicator manager (defaults to `,c.jsx(n.code,{children:`Loading.getItem()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenterClass?: ErrorCenterInstance`}),` — instance of the error center for triggering events (defaults to `,c.jsx(n.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hydrationClass?: typeof ApiHydration`}),` — class for SSR hydration management.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — wrapper function for request execution.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`request`,children:c.jsx(n.code,{children:`request`})}),`
`,c.jsxs(n.p,{children:[`Core executor sequence method managing pure physical network fetch pipelines. Should a solitary string serve as param context, default `,c.jsx(n.code,{children:`GET`}),` assumptions trigger automatically.
In case of network failures (e.g., 500 status), the method explicitly throws an exception (`,c.jsx(n.code,{children:`throw e`}),`), allowing errors to be natively intercepted in `,c.jsx(n.code,{children:`try/catch`}),`. If the server returns a JSON object, the system automatically injects a `,c.jsx(n.code,{children:`statusObject`}),` field (instance of request status) to the returned payload.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathRequest: string | ApiFetch`}),` — destination path matching format or root configuration structure object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<ApiData<T>>`}),` — decoded endpoint structural response formatted interface (including `,c.jsx(n.code,{children:`data`}),`, `,c.jsx(n.code,{children:`statusObject`}),`, etc., when returning an object payload).`]}),`
`,c.jsx(n.h3,{id:`shorthand`,children:`Shorthand`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(request: ApiFetch): Promise<T>`}),` — Dispatches a basic query through HTTP `,c.jsx(n.code,{children:`GET`}),` methodologies natively optimizing inputs payload onto string search parameters formats automatically.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`post(request: ApiFetch): Promise<T>`}),` — Transfers query packets across standard REST/GraphQL pipelines formatted onto the HTTP `,c.jsx(n.code,{children:`POST`}),` specification.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`put(request: ApiFetch): Promise<T>`}),` — Directs object modifications over target remote points using typical system environment HTTP `,c.jsx(n.code,{children:`PUT`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`patch(request: ApiFetch): Promise<T>`}),` — Initiates partial resource updates using the standard HTTP `,c.jsx(n.code,{children:`PATCH`}),` method.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delete(request: ApiFetch): Promise<T>`}),` — Forwards structural clearance/purge request using classic URL targeted HTTP `,c.jsx(n.code,{children:`DELETE`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLocalhost(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if the code is running on a local development server.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): ApiStatus`}),` — Returns the `,c.jsx(n.code,{children:`ApiStatus`}),` manager for tracking the state, errors, and complete response object of the last network request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse(): ApiResponse`}),` — Returns the responses/emulation manager `,c.jsx(n.code,{children:`ApiResponse`}),` for controlling mock-responses.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.p,{children:[`Methods to configure the API (support chaining, returning the `,c.jsx(n.code,{children:`ApiInstance`}),` object):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnd(callback: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Sets the hook triggered exactly `,c.jsx(n.em,{children:`after`}),` network response returns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHeaders(headers: ApiHeadersValue): this`}),` — Applies universal headers injected automatically toward outbound fetch activities.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOrigin(origin: string): this`}),` — Sets the origin (protocol and domain) for the base URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPreparation(callback: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Connects a custom hook function actively running just `,c.jsx(n.em,{children:`before`}),` execution trigger occurs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRequestDefault(request: ApiDefaultValue): this`}),` — Forces parameters recursively sent to network traffic streams.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeout(timeout: number): this`}),` — Changes the request timeout in milliseconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): this`}),` — Overwrites generic target URL configurations prefix points.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setWrapper(wrapper: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>): this`}),` — Sets the wrapper function for requests.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(path: string, api?: boolean): string`}),` — Generates the full target URL referencing the script, handling `,c.jsx(n.code,{children:`{locale}`}),`, `,c.jsx(n.code,{children:`{country}`}),`, `,c.jsx(n.code,{children:`{language}`}),` placeholder substitution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOrigin(): string`}),` — Returns the base origin URL combined with the API path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBody(request?: ApiFetch['request'], method?: string): string | FormData | undefined`}),` — Creates data to be passed into the request physical body.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBodyForGet(request: ApiFetch['request'], path?: string, method?: string): string`}),` — Forms query parameters specifically for HTTP arguments assigned into the URL directly used when sending `,c.jsx(n.code,{children:`GET`}),` queries.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHydration(): ApiHydration`}),` — Returns the hydration manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHydrationScript(): string`}),` — Returns a string representation of the hydration data for the client.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`apifetch-object`,children:`ApiFetch Object`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiFetch`}),` is the main configuration object passed to all request methods (`,c.jsx(n.code,{children:`request`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`post`}),`, `,c.jsx(n.code,{children:`put`}),`, `,c.jsx(n.code,{children:`patch`}),`, `,c.jsx(n.code,{children:`delete`}),`). All fields are optional:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — endpoint path relative to the base URL (e.g. `,c.jsx(n.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathFull?: string`}),` — full request URL. If provided, overrides `,c.jsx(n.code,{children:`api`}),` and `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: boolean`}),` — whether to prepend the base URL before `,c.jsx(n.code,{children:`path`}),`. Default: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: ApiMethod`}),` — HTTP method (`,c.jsx(n.code,{children:`'GET'`}),`, `,c.jsx(n.code,{children:`'POST'`}),`, `,c.jsx(n.code,{children:`'PUT'`}),`, `,c.jsx(n.code,{children:`'PATCH'`}),`, `,c.jsx(n.code,{children:`'DELETE'`}),`). Default: `,c.jsx(n.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: FormData | Record<string, any> | string`}),` — request body (for POST/PUT/PATCH) or query parameters (for GET). Serialized as JSON or `,c.jsx(n.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string> | null`}),` — additional request headers. Pass `,c.jsx(n.code,{children:`null`}),` to disable all headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — `,c.jsx(n.code,{children:`Content-Type`}),` header value. Default: `,c.jsx(n.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`auth?: boolean`}),` — include authentication headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — if `,c.jsx(n.code,{children:`true`}),`, automatically unwraps `,c.jsx(n.code,{children:`data`}),` from a `,c.jsx(n.code,{children:`{ data: ... }`}),` wrapper. Default: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`global?: boolean`}),` — use global response cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`devMode?: boolean`}),` — enable development logging.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hideError?: boolean`}),` — suppresses `,c.jsx(n.code,{children:`console.error`}),` output on failure. Default: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalPreparation?: boolean`}),` — whether to run the global `,c.jsx(n.code,{children:`setPreparation`}),` hook before this request. Default: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalEnd?: boolean`}),` — whether to run the global `,c.jsx(n.code,{children:`setEnd`}),` hook after the response. Default: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — custom response processor instead of the default JSON reader.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init?: RequestInit`}),` — additional options passed directly to native `,c.jsx(n.code,{children:`fetch()`}),` (CORS, cache mode, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeout?: number`}),` — request timeout in milliseconds. Default: `,c.jsx(n.code,{children:`16000`}),`ms (only used if `,c.jsx(n.code,{children:`controller`}),` is not provided).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller?: AbortController`}),` — controller for canceling the request. If provided, timeout is ignored.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`retry?: number`}),` — number of retries after an HTTP response with status `,c.jsx(n.code,{children:`400`}),` or higher.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`retryDelay?: number`}),` — base delay between retries in milliseconds. Default: `,c.jsx(n.code,{children:`64`}),`ms. Jitter is used to prevent thundering herd problems.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`endResetLimit?: number`}),` — limit for recursive retries via `,c.jsx(n.code,{children:`setEnd`}),` with `,c.jsx(n.code,{children:`reset: true`}),`. Default: `,c.jsx(n.code,{children:`8`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — local wrapper function for executing this specific request.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`response-data-structure`,children:`Response Data Structure`}),`
`,c.jsxs(n.p,{children:[`Requests return a `,c.jsx(n.code,{children:`Promise<ApiData<T>>`}),`.`]}),`
`,c.jsx(n.h3,{id:`apidatat`,children:c.jsx(n.code,{children:`ApiData<T>`})}),`
`,c.jsx(n.p,{children:`The structure of the returned data depends on the type of response:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Array`}),`: If the response is an array, `,c.jsx(n.code,{children:`ApiData<T>`}),` acts as `,c.jsx(n.code,{children:`T[]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Object`}),`: If the response is an object, `,c.jsx(n.code,{children:`ApiData<T>`}),` includes fields from `,c.jsx(n.code,{children:`T`}),` and the standard wrapper `,c.jsx(n.code,{children:`ApiDataItem<T>`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apidataitemt`,children:c.jsx(n.code,{children:`ApiDataItem<T>`})}),`
`,c.jsx(n.p,{children:`The object response contains the following fields:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T`}),` — primary payload if the response was wrapped.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`success?: boolean`}),` — success flag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: ApiStatusType`}),` — status type (`,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error'`}),`, `,c.jsx(n.code,{children:`'warning'`}),`, `,c.jsx(n.code,{children:`'info'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — response message or error description.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`statusObject?: ApiStatusItem`}),` — technical information about the request:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: number`}),` — HTTP status code (e.g., 200, 404).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`statusText?: string`}),` — HTTP status text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: string`}),` — internal error message if the request failed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastResponse?: any`}),` — data from the last response before parsing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastStatus?: ApiStatusType`}),` — status of the last request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastMessage?: string`}),` — message from the last request.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`request-cancellation-abortcontroller`,children:`Request Cancellation (AbortController)`}),`
`,c.jsxs(n.p,{children:[`The API supports out-of-the-box request cancellation. Pass an instance of `,c.jsx(n.code,{children:`AbortController`}),` into the `,c.jsx(n.code,{children:`controller`}),` field of the `,c.jsx(n.code,{children:`ApiFetch`}),` configuration.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const controller = new AbortController()

// Dispatch the request
api.get({ path: 'users', controller }).catch(e => {
  if (e.name === 'AbortError') {
    console.log('Request was cancelled by the user')
  }
})

// Cancel the request later (e.g., when the component unmounts)
controller.abort()
`})}),`
`,c.jsx(n.h2,{id:`lifecycle-hooks`,children:`Lifecycle Hooks`}),`
`,c.jsx(n.p,{children:`Hooks allow you to inject global logic that will automatically execute for every network request. This is a powerful tool for tasks such as:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Dynamically adding authorization tokens.`}),`
`,c.jsx(n.li,{children:`Centralized logging of network activity.`}),`
`,c.jsx(n.li,{children:`Automatically refreshing expired tokens (Refresh Token).`}),`
`,c.jsx(n.li,{children:`Global user notification of errors.`}),`
`]}),`
`,c.jsxs(n.h3,{id:`request-preparation-setpreparation`,children:[`Request Preparation (`,c.jsx(n.code,{children:`setPreparation`}),`)`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`setPreparation`}),` method sets a callback function that is called immediately before a request is sent to the server (before the native `,c.jsx(n.code,{children:`fetch`}),` is executed).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Key Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Execution Order`}),`: If multiple requests are started simultaneously, the class ensures that the preparation hook is executed `,c.jsx(n.strong,{children:`sequentially`}),`. All subsequent requests will wait for the current hook to finish in wait mode (with a 16ms polling interval). This prevents conflicts, such as when multiple concurrent requests attempt to refresh a token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Parameters`}),`: Receives the `,c.jsx(n.code,{children:`apiFetch`}),` object, which contains all current request settings. You can modify this object (e.g., adding headers or modifying the request body).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Returns`}),`: `,c.jsx(n.code,{children:`Promise<void>`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`api.setPreparation(async (apiFetch) => {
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
`,c.jsxs(n.h3,{id:`request-completion-setend`,children:[`Request Completion (`,c.jsx(n.code,{children:`setEnd`}),`)`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`setEnd`}),` method sets a callback function that is called after receiving a response from the server, but before the data is passed to the calling code.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query: Response`}),` — the native Fetch API response object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — the parameters object with which the request was performed.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<ApiPreparationEnd>`}),`. The result object can contain the following fields:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset?: boolean`}),` — if set to `,c.jsx(n.code,{children:`true`}),`, the library will abort the current chain and `,c.jsx(n.strong,{children:`execute the request again`}),` (recursively) after a jittered delay (see `,c.jsx(n.code,{children:`retryDelay`}),`). The entire process of preparation and execution will be restarted. This is used for automatic handling of refreshed access rights. This recursion is limited by `,c.jsx(n.code,{children:`endResetLimit`}),` (default: 8).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: any`}),` — allows you to override the data returned by the API method. If this field is specified, the standard response reading mechanism (JSON/text) will be ignored.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`api.setEnd(async (response, apiFetch) => {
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
`,c.jsx(n.h3,{id:`disabling-hooks-for-a-specific-request`,children:`Disabling Hooks for a Specific Request`}),`
`,c.jsxs(n.p,{children:[`You can selectively disable global hooks in the `,c.jsx(n.code,{children:`ApiFetch`}),` object:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalPreparation: false`}),` — skip the `,c.jsx(n.code,{children:`setPreparation`}),` hook execution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalEnd: false`}),` — skip the `,c.jsx(n.code,{children:`setEnd`}),` hook execution.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`request-wrapper`,children:`Request Wrapper`}),`
`,c.jsxs(n.p,{children:[`The request wrapper (`,c.jsx(n.code,{children:`wrapper`}),`) allows you to intercept and wrap the execution of a physical network request with a custom function. This is particularly useful for integrating with Application Performance Monitoring (APM) tools like Sentry or OpenTelemetry to profile and trace request execution times.`]}),`
`,c.jsxs(n.p,{children:[`The wrapper can be configured globally for the entire instance (via `,c.jsx(n.code,{children:`options.wrapper`}),` or the `,c.jsx(n.code,{children:`setWrapper`}),` method) or locally for a single request inside the `,c.jsx(n.code,{children:`ApiFetch`}),` object.`]}),`
`,c.jsx(n.h3,{id:`example-usage-with-sentry`,children:`Example usage with Sentry:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import * as Sentry from '@sentry/vue'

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
`,c.jsx(n.h2,{id:`hydration`,children:`Hydration`}),`
`,c.jsx(n.p,{children:`Hydration is a mechanism for transferring data obtained during Server-Side Rendering (SSR) to the client side. This avoids re-executing the same network requests immediately after the page loads in the browser, which significantly speeds up rendering and reduces server load.`}),`
`,c.jsx(n.h3,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Server-side (SSR):`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`All executed requests (usually `,c.jsx(n.code,{children:`GET`}),` methods with `,c.jsx(n.code,{children:`global: true`}),`) are automatically saved in the hydration list.`]}),`
`,c.jsxs(n.li,{children:[`After the page is formed, you need to call `,c.jsx(n.code,{children:`api.getHydrationScript()`}),` and insert the resulting string into the HTML template (usually at the end of the `,c.jsx(n.code,{children:`<body>`}),` tag).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Client-side (Browser):`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`When an `,c.jsx(n.code,{children:`ApiInstance`}),` is created, it automatically looks for the hydration script on the page.`]}),`
`,c.jsx(n.li,{children:`Found data is loaded into the system and substituted for the first call of similar requests.`}),`
`,c.jsx(n.li,{children:`Thus, the client code receives data instantly without waiting for a network response.`}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`usage-example-ssr`,children:`Usage Example (SSR)`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// On the server
const api = new ApiInstance();
await api.get({ path: 'settings' });

// In the page template (e.g., at the end of body)
// The method returns a string: <script id="__ui:api:hydration:id__" type="application/json">[...]<\/script>
const hydrationScript = api.getHydrationScript();
`})}),`
`,c.jsx(n.h2,{id:`caching`,children:`Caching`}),`
`,c.jsxs(n.p,{children:[`The library provides a built-in mechanism for caching responses, allowing you to save request results in memory or in external storage (e.g., `,c.jsx(n.code,{children:`LocalStorage`}),`).`]}),`
`,c.jsx(n.h3,{id:`key-features-1`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Time to Live (TTL)`}),` — for each request, you can specify the cache validity time in seconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`External Storage`}),` — ability to integrate with any asynchronous data storage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Cleanup`}),` — old data is removed from memory when limits are exceeded.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`setting-up-external-storage`,children:`Setting up External Storage`}),`
`,c.jsxs(n.p,{children:[`By default, the cache works only in RAM and is reset when the page is reloaded. To save data long-term, you need to initialize `,c.jsx(n.code,{children:`ApiCache`}),` with your own listeners (for example, using `,c.jsx(n.code,{children:`LocalStorage`}),` or `,c.jsx(n.code,{children:`IndexedDB`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ApiCache, DataStorage } from '@dxtmisha/functional-basic';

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
`,c.jsx(n.h3,{id:`usage-in-requests`,children:`Usage in Requests`}),`
`,c.jsxs(n.p,{children:[`To enable caching, just pass the time in seconds in the `,c.jsx(n.code,{children:`cache`}),` field of the `,c.jsx(n.code,{children:`ApiFetch`}),` object:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Cache response for 1 hour (3600 seconds)
const data = await api.get({
  path: 'catalog/list',
  cache: 3600
});
`})}),`
`,c.jsx(n.p,{children:`If the data is in the cache and its lifetime has not expired, the library will return it instantly without performing a real request to the server.`}),`
`,c.jsx(n.h2,{id:`response-emulation`,children:`Response Emulation`}),`
`,c.jsxs(n.p,{children:[`The emulator manager `,c.jsx(n.code,{children:`ApiResponse`}),` (accessible via `,c.jsx(n.code,{children:`api.getResponse()`}),`) allows configuring mock responses for specified paths. This is incredibly useful during frontend UI development without a completely ready backend API or for writing test fixtures.`]}),`
`,c.jsx(n.h3,{id:`registering-mock-responses`,children:`Registering Mock Responses`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`add`}),` method accepts an `,c.jsx(n.code,{children:`ApiResponseItem`}),` object or an array of such objects.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Key `,c.jsx(n.code,{children:`ApiResponseItem`}),` fields:`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path`}),` — String (exact match) or Regular Expression (`,c.jsx(n.code,{children:`RegExp`}),`) to intercept the request URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method`}),` — HTTP method (`,c.jsx(n.code,{children:`ApiMethodItem.get`}),`, `,c.jsx(n.code,{children:`post`}),`, `,c.jsx(n.code,{children:`put`}),`, `,c.jsx(n.code,{children:`patch`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request`}),` — (Optional) Request body filter. You can use the special marker `,c.jsx(n.code,{children:`'*any'`}),` to bypass payload validation and capture all requests to this path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response`}),` — Static data object `,c.jsx(n.em,{children:`or`}),` a dynamic factory function `,c.jsx(n.code,{children:`(request) => any`}),` that generates a response based on the incoming request payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disable`}),` — (Optional) Disable this mock (boolean or callback).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isForGlobal`}),` — (Optional) Mark as global mock.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lag`}),` — (Optional) Simulates network lag (`,c.jsx(n.code,{children:`boolean`}),`), adding a random `,c.jsx(n.code,{children:`setTimeout`}),` from 0 to 2000ms.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const responseManager = api.getResponse()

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
`,c.jsx(n.h3,{id:`mock-prioritization-and-fallback`,children:`Mock Prioritization and Fallback`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`The emulator intercepts requests `,c.jsx(n.strong,{children:`before`}),` the actual `,c.jsx(n.code,{children:`fetch`}),` call is made.`]}),`
`,c.jsxs(n.li,{children:[`If the emulator finds no matching registered mock (due to `,c.jsx(n.code,{children:`path`}),`, `,c.jsx(n.code,{children:`method`}),`, or `,c.jsx(n.code,{children:`request`}),` mismatch), the class automatically falls back to executing a real physical network request to the remote server.`]}),`
`,c.jsxs(n.li,{children:[`You can conditionally disable a specific mock by providing a callback to the `,c.jsx(n.code,{children:`disable: () => true`}),` field. The `,c.jsx(n.code,{children:`add`}),` engine will ignore it.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ApiInstance } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};