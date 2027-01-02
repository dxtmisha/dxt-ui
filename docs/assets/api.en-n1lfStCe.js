import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/1. Api`}),`
`,c.jsx(t.h1,{id:`api`,children:`Api`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Api`}),` class is a central utility for making HTTP requests. It provides a simple interface for common methods and manages global settings like base URL, default headers, and lifecycle hooks.`]}),`
`,c.jsx(t.h3,{id:`key-capabilities`,children:`Key Capabilities`}),`
`,c.jsx(t.p,{children:`The class provides a comprehensive set of tools for managing network communication:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CRUD Methods`}),` — execution of `,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`POST`}),`, `,c.jsx(t.code,{children:`PUT`}),`, `,c.jsx(t.code,{children:`PATCH`}),`, `,c.jsx(t.code,{children:`DELETE`}),` requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Configuration`}),` — setting up base URLs, origins, headers, and parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lifecycle Hooks`}),` — handling events before and after the request (e.g., for Refresh Token).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hydration (SSR)`}),` — transferring data from server to client to prevent duplicate requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Caching`}),` — saving responses in memory or external storage (LocalStorage).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Response Emulation`}),` — creating mock data for development and testing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Localization`}),` — replacement of `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),`, and `,c.jsx(t.code,{children:`{language}`}),` markers in request paths.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Loading and Error Management`}),` — integration with global indicator components and error centers.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsxs(t.p,{children:[`The simplest way to make a request is by using the static methods `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, or `,c.jsx(t.code,{children:`delete`}),`. All methods support response typing via Generics.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Api } from '@dxtmisha/functional-basic'

// Simple GET request with typing
const data = await Api.get<User[]>({ path: 'users' })

// POST request with data in the body
const newUser = await Api.post<User>({
  path: 'users',
  request: { name: 'John Doe', job: 'Developer' }
})
`})}),`
`,c.jsx(t.h2,{id:`global-configuration`,children:`Global Configuration`}),`
`,c.jsx(t.p,{children:`You can configure the API behavior globally, for example, during application initialization. This removes the need to specify full paths and common headers in every call.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Set the base URL for all relative paths
Api.setUrl('/api/')

// Set the origin (protocol and domain) for the base URL
// If urlRoot starts with '/', the origin will be prepended to it
Api.setOrigin('https://api.example.com')

// Add common headers (e.g., an authorization token)
Api.setHeaders({
  'Authorization': 'Bearer YOUR_TOKEN'
})

// Set common parameters to be added to every request
Api.setRequestDefault({
  app_version: '1.0.0'
})

// Set the wrapper function for requests
Api.setWrapper(async (callback, apiFetch) => {
  // Execute custom logic around the request
  return await callback()
})

// Check if the server is running on localhost
if (Api.isLocalhost()) {
  console.log('Running locally')
}
`})}),`
`,c.jsx(t.h3,{id:`setconfig-method`,children:`setConfig Method`}),`
`,c.jsx(t.p,{children:`Allows you to set all main settings with a single object.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.setConfig({
  urlRoot: '/api/',
  origin: 'https://api.example.com',
  headers: { 'Authorization': 'Bearer ...' },
  timeout: 5000,
  devMode: true,
  wrapper: async (callback) => await callback()
})
`})}),`
`,c.jsx(t.h2,{id:`url-handling`,children:`URL Handling`}),`
`,c.jsxs(t.p,{children:[`When forming the final URL, the class automatically replaces special markers with current values from the localization settings (`,c.jsx(t.code,{children:`Geo`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{locale}`}),` — current locale (e.g., `,c.jsx(t.code,{children:`en-US`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{country}`}),` — current country (e.g., `,c.jsx(t.code,{children:`us`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{language}`}),` — current language (e.g., `,c.jsx(t.code,{children:`en`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// If the current locale is 'en-US', the final path will be '/api/en-US/users'
const data = await Api.get({ path: '{locale}/users' })
`})}),`
`,c.jsx(t.h2,{id:`status-and-meta-information`,children:`Status and Meta-information`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Api`}),` class automatically extracts metadata from the server response (e.g., `,c.jsx(t.code,{children:`success`}),`, `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`code`}),`) and merges it with your data object. This allows you to receive both the payload and the execution result in a single object.`]}),`
`,c.jsxs(t.p,{children:[`You can access the full status of the last request via the `,c.jsx(t.code,{children:`getStatus()`}),` method, which returns an instance of `,c.jsx(t.code,{children:`ApiStatus`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const data = await Api.get({ path: 'users' })
const status = Api.getStatus()

console.log(status.getStatus())     // 200 (HTTP Status)
console.log(status.getStatusType()) // 'success' | 'error' | 'warning' | 'info'
console.log(status.getMessage())    // Server-provided message or status text
console.log(status.getResponse())   // Raw parsed response body
`})}),`
`,c.jsx(t.h2,{id:`error-identification`,children:`Error Identification`}),`
`,c.jsxs(t.p,{children:[`The library provides a sophisticated error management system via `,c.jsx(t.code,{children:`ApiError`}),`. You can pre-register known API error patterns, and the system will automatically identify them based on status, codes, or custom validation functions.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiError, ApiMethodItem } from '@dxtmisha/functional-basic'

// Registering a specific error pattern
ApiError.add({
  url: 'users/login',
  method: ApiMethodItem.post,
  code: 'INVALID_CREDENTIALS',
  message: 'Please check your username and password.'
})

// Processing the request
const status = Api.getStatus()
const errorItem = status.get()?.errorObject // ApiErrorItem instance

if (errorItem && errorItem.getCode() === 'INVALID_CREDENTIALS') {
  // Handle specific error case
}
`})}),`
`,c.jsx(t.h2,{id:`lifecycle-hooks`,children:`Lifecycle Hooks`}),`
`,c.jsx(t.p,{children:`The library allows you to inject global logic that will trigger for every request. This is useful for dynamically adding tokens, logging, or centralized server error handling.`}),`
`,c.jsx(t.h3,{id:`preparation-hook-setpreparation`,children:`Preparation Hook (setPreparation)`}),`
`,c.jsx(t.p,{children:`Executed immediately before a request is sent to the server.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Parameters`}),`: Receives the `,c.jsx(t.code,{children:`apiFetch`}),` object, which contains all parameters of the current request (path, method, data, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Usage`}),`: Checking access rights, adding dynamic parameters to `,c.jsx(t.code,{children:`apiFetch.request`}),`, or simply logging the start of an operation.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.setPreparation(async (apiFetch) => {
  // You can modify apiFetch before sending
  console.log(\`Starting request to: \${apiFetch.path}\`)
})
`})}),`
`,c.jsx(t.h3,{id:`end-hook-setend`,children:`End Hook (setEnd)`}),`
`,c.jsx(t.p,{children:`Executed after the server returns a response, but before the data reaches your code.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Parameters`}),`: Receives the native `,c.jsx(t.code,{children:`Response`}),` object and the `,c.jsx(t.code,{children:`apiFetch`}),` settings object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Returns`}),`: A Promise with an object `,c.jsx(t.code,{children:`{ reset?: boolean, data?: any }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reset Flag`}),`: If `,c.jsx(t.code,{children:`true`}),` is returned, the library will abort the current chain and execute the request again. This is useful for automatically handling an expired token (Refresh Token).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Field`}),`: Allows you to replace or supplement the data returned by the `,c.jsx(t.code,{children:`Api.request`}),` method.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.setEnd(async (response, apiFetch) => {
  // For example, handling a 401 Unauthorized error
  if (response.status === 401) {
    const isRefreshed = await myAuthService.refreshToken()
    
    if (isRefreshed) {
      return { reset: true } // Retry the request with the new token
    }
  }
  
  return {} // Continue with standard processing
})
`})}),`
`,c.jsx(t.h2,{id:`request-wrapper`,children:`Request Wrapper`}),`
`,c.jsxs(t.p,{children:[`The request wrapper (`,c.jsx(t.code,{children:`wrapper`}),`) allows you to intercept and wrap the execution of a physical network request with a custom function. This is particularly useful for integrating with Application Performance Monitoring (APM) tools like Sentry or OpenTelemetry to profile and trace request execution times.`]}),`
`,c.jsxs(t.p,{children:[`The wrapper can be configured globally for the entire instance (via `,c.jsx(t.code,{children:`Api.setWrapper`}),` or in the `,c.jsx(t.code,{children:`Api.setConfig`}),` method) or locally for a single request inside the `,c.jsx(t.code,{children:`ApiFetch`}),` object.`]}),`
`,c.jsx(t.h3,{id:`example-usage-with-sentry`,children:`Example usage with Sentry:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import * as Sentry from '@sentry/vue'

// Configure globally for all requests
Api.setWrapper(async (callback, apiFetch) => {
  const name = \`\${apiFetch.method || 'GET'} \${apiFetch.path || ''}\`
  return Sentry.startSpan({ name, op: 'http.client' }, callback)
})

// Configure for a specific request (overrides the global wrapper)
const data = await Api.get({
  path: 'critical-action',
  wrapper: async (callback) => {
    return Sentry.startSpan({ name: 'CRITICAL_ACTION' }, callback)
  }
})
`})}),`
`,c.jsx(t.h2,{id:`hydration`,children:`Hydration`}),`
`,c.jsx(t.p,{children:`Hydration allows transferring data obtained during server-side rendering (SSR) to the client side. This prevents the same requests from being executed again immediately after the page loads.`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`On the Server`}),`: Perform the necessary requests and get the script via `,c.jsx(t.code,{children:`Api.getHydrationScript()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`In the Template`}),`: Insert the resulting string into the HTML.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`On the Client`}),`: Upon `,c.jsx(t.code,{children:`Api`}),` initialization, the data will be automatically loaded into the response manager.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// SSR Example
await Api.get({ path: 'settings' });
const hydrationScript = Api.getHydrationScript(); // <script>...<\/script>
`})}),`
`,c.jsx(t.h2,{id:`caching`,children:`Caching`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Api`}),` class supports automatic response caching. You can use either the built-in in-memory storage or connect external storage (e.g., `,c.jsx(t.code,{children:`LocalStorage`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiCache, DataStorage } from '@dxtmisha/functional-basic';

// Connecting external storage (optional)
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

// Usage in a request
const data = await Api.get({
  path: 'catalog/list',
  cache: 3600 // Cache for 1 hour (in seconds)
});
`})}),`
`,c.jsx(t.h2,{id:`response-emulation`,children:`Response Emulation`}),`
`,c.jsxs(t.p,{children:[`The built-in `,c.jsx(t.code,{children:`ApiResponse`}),` manager (accessible via `,c.jsx(t.code,{children:`Api.getResponse()`}),`) allows you to intercept requests and return mock data. This is extremely useful for UI development when the backend is not ready, or for writing tests.`]}),`
`,c.jsx(t.h3,{id:`registering-mocks`,children:`Registering Mocks`}),`
`,c.jsx(t.p,{children:`You can add both static responses and dynamic functions.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const responseManager = Api.getResponse()

// 1. Static response for a GET request
responseManager.add({
  path: 'profile',
  method: 'GET',
  response: { id: 1, name: 'Admin' },
  lag: true // Simulate network delay (0-2 sec)
})

// 2. Dynamic response based on request parameters
responseManager.add({
  path: 'users/search',
  method: 'GET',
  response: (request) => {
    return {
      results: [\`Result for: \${request.query}\`],
      count: 1
    }
  }
})

// 3. Intercept a POST request with any body
responseManager.add({
  path: 'users/update',
  method: 'POST',
  request: '*any', // Ignore request body validation
  response: { success: true }
})
`})}),`
`,c.jsx(t.h3,{id:`developer-mode`,children:`Developer Mode`}),`
`,c.jsx(t.p,{children:`For easier debugging, you can enable emulation logging in the console. In this mode, the manager will warn in the console about every intercepted request.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.getResponse().setDevMode(true)
`})}),`
`,c.jsxs(t.p,{children:[`The emulator triggers `,c.jsx(t.strong,{children:`before`}),` the real `,c.jsx(t.code,{children:`fetch`}),` is executed. If no matching mock is found, `,c.jsx(t.code,{children:`Api`}),` will perform a regular network request.`]}),`
`,c.jsx(t.h2,{id:`advanced-apiinstance`,children:`Advanced: ApiInstance`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Api`}),` class is a `,c.jsx(t.strong,{children:`static proxy`}),` for a global instance of `,c.jsx(t.code,{children:`ApiInstance`}),`. This instance is stored in `,c.jsx(t.code,{children:`ServerStorage`}),`, ensuring isolation between requests during SSR and singleton behavior on the client.`]}),`
`,c.jsxs(t.p,{children:[`For advanced scenarios—such as connecting to multiple independent APIs simultaneously or creating temporary isolated environments—you can instantiate `,c.jsx(t.code,{children:`ApiInstance`}),` directly.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiInstance } from '@dxtmisha/functional-basic'

const secondaryApi = new ApiInstance()
secondaryApi.setUrl('https://another-api.com/')
secondaryApi.setHeaders({ 'X-Client-Id': '...' })

const data = await secondaryApi.get({ path: 'resource' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};